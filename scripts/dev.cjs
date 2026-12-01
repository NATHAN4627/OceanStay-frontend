const { spawn } = require('node:child_process');
const { delimiter, join, resolve } = require('node:path');
const { setTimeout: sleep } = require('node:timers/promises');
const { proxy } = require('../package.json');

const frontend = resolve(__dirname, '..');
const backend = resolve(frontend, '..', 'OceanStay-backend');
const readinessUrl = new URL('/room/all?order=createdAt&page=1&limit=1', proxy);
const children = [];
let stopping = false;
let backendFailure = '';

function stop(code) {
  if (stopping) return;
  stopping = true;
  process.exitCode = code;
  for (const child of children) {
    if (child.exitCode === null && child.signalCode === null) child.kill();
  }
}

function launch(cwd, script, args, env = process.env) {
  const entry = require.resolve(script, { paths: [cwd] });
  const child = spawn(process.execPath, [entry, ...args], { cwd, env, stdio: 'inherit' });
  children.push(child);
  return child;
}

async function checkBackend() {
  try {
    const response = await fetch(readinessUrl, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(2000),
    });
    const rooms = await response.json().catch(() => null);
    return response.ok && Array.isArray(rooms) ? 'ready' : 'waiting';
  } catch (error) {
    return error.cause?.code === 'ECONNREFUSED' ? 'offline' : 'waiting';
  }
}

function launchBackend() {
  const env = { ...process.env };
  delete env.PORT;
  env.PATH = [join(backend, 'node_modules', '.bin'), env.PATH].filter(Boolean).join(delimiter);

  const child = launch(backend, 'nodemon/bin/nodemon.js', ['--exec', 'ts-node', 'src/server.ts'], env);
  child.once('error', (error) => { backendFailure = error.message; });
  child.once('exit', (code, signal) => { backendFailure = `Backend exited (${signal ?? code}).`; });
}

async function start() {
  let state = await checkBackend();
  if (stopping) return;
  if (state === 'offline') {
    console.log('Starting the OceanStay backend…');
    launchBackend();
  }

  if (state !== 'ready') console.log(`Waiting for the API at ${readinessUrl.origin}…`);
  const deadline = Date.now() + 60000;
  while (!stopping && state !== 'ready' && !backendFailure && Date.now() < deadline) {
    await sleep(500);
    if (!stopping) state = await checkBackend();
  }
  if (stopping) return;

  if (state !== 'ready') {
    throw new Error(backendFailure || `OceanStay API at ${readinessUrl.origin} did not become ready. Check the backend and MongoDB logs.`);
  }

  console.log('OceanStay API is ready. Starting the frontend…');
  const child = launch(frontend, 'react-scripts/scripts/start.js', []);
  child.once('error', (error) => {
    console.error(error.message);
    stop(1);
  });
  child.once('exit', (code) => stop(code ?? 1));
}

process.on('SIGINT', () => stop(130));
process.on('SIGTERM', () => stop(143));
start().catch((error) => {
  console.error(error.code === 'MODULE_NOT_FOUND'
    ? 'Run npm ci in OceanStay-frontend and OceanStay-backend before using npm run dev.'
    : error.message);
  stop(1);
});
