import { useState, type FormEvent } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import { CloseIcon } from "../icons";
import { useGlobals } from "../../hooks/useGlobals";
import { errorMessage } from "../../services/api";

export function AuthDialog() {
  const { closeAuth, signIn, signUp } = useGlobals();
  const [signup, setSignup] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const memberNick = String(fields.get("memberNick") ?? "").trim();
    const memberPhone = String(fields.get("memberPhone") ?? "").trim();
    const memberPassword = String(fields.get("memberPassword") ?? "");
    if (!memberPhone || (signup && !memberNick)) {
      setError(
        signup
          ? "Enter a nickname and phone number."
          : "Enter your phone number.",
      );
      return;
    }
    setError(undefined);
    setBusy(true);
    try {
      if (signup) await signUp({ memberNick, memberPhone, memberPassword });
      else await signIn({ memberPhone, memberPassword });
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog
      open
      onClose={busy ? undefined : closeAuth}
      fullWidth
      maxWidth="xs"
      aria-labelledby="auth-title"
    >
      <DialogTitle id="auth-title" className="dialog-title">
        {signup ? "Create an account" : "Welcome back"}
        <IconButton
          onClick={closeAuth}
          disabled={busy}
          aria-label="Close sign-in"
        >
          <CloseIcon style={{ fontSize: 20 }} />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <form className="form-stack" key={String(signup)} onSubmit={submit}>
          {signup && (
            <TextField
              required
              name="memberNick"
              label="Nickname"
              autoComplete="nickname"
            />
          )}
          <TextField
            required
            type="tel"
            name="memberPhone"
            label="Phone number"
            autoComplete="tel"
          />
          <TextField
            required
            type="password"
            name="memberPassword"
            label="Password"
            autoComplete={signup ? "new-password" : "current-password"}
          />
          {error && <Alert severity="error">{error}</Alert>}
          <Button type="submit" variant="contained" disabled={busy}>
            {signup ? "Create account" : "Sign in"}
          </Button>
          <Button
            disabled={busy}
            onClick={() => {
              setError(undefined);
              setSignup(!signup);
            }}
          >
            {signup
              ? "Already have an account? Sign in"
              : "New here? Create an account"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
