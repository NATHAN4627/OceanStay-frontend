import { useState, type FormEvent } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import TextField from '@mui/material/TextField';
import { X } from 'lucide-react';

export function AuthDialog({ open, onClose, onSignIn, notice }: { open: boolean; onClose: () => void; onSignIn: (nickname?: string) => string | undefined; notice?: string }) {
  const [signup, setSignup] = useState(false);
  const [error, setError] = useState<string>();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const nickname = String(fields.get('memberNick') ?? '').trim();
    if (signup && !nickname) {
      setError('Enter a nickname to continue.');
      return;
    }
    setError(onSignIn(signup ? nickname : undefined));
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs" aria-labelledby="auth-title">
      <DialogTitle id="auth-title" className="dialog-title">
        {signup ? 'Create an account' : 'Welcome back'}
        <IconButton onClick={onClose} aria-label="Close sign-in"><X size={20} /></IconButton>
      </DialogTitle>
      <DialogContent>
        <form className="form-stack" key={String(signup)} onSubmit={submit} autoComplete="off">
          <Alert severity="info">{notice || 'Demo form. Use sample details to try the interface.'}</Alert>
          {signup && <TextField required name="memberNick" label="Nickname" slotProps={{ htmlInput: { maxLength: 40 } }} />}
          <TextField required type="tel" name="memberPhone" label="Phone number" placeholder="01000000000" />
          <TextField required type="password" name="memberPassword" label="Password" autoComplete="new-password" />
          {error && <Alert severity="error">{error}</Alert>}
          <Button type="submit" variant="contained">{signup ? 'Create demo account' : 'Sign in'}</Button>
          <Button variant="outlined" onClick={() => setError(onSignIn())}>Use demo account</Button>
          <Button onClick={() => { setError(undefined); setSignup(!signup); }}>{signup ? 'Already have an account? Sign in' : 'New here? Create an account'}</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
