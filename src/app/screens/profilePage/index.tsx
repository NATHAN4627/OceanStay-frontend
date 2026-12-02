import { useState } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import { LogoutIcon } from "../../components/icons";
import { useHistory } from "react-router-dom";
import { AccountNav } from "../../components/account/AccountNav";
import { SignInRequired } from "../../components/auth/SignInRequired";
import { RequestMessage } from "../../components/common/RequestMessage";
import { useGlobals } from "../../hooks/useGlobals";
import { errorMessage } from "../../services/api";
import { ProfileForm } from "./ProfileForm";

export function ProfilePage() {
  const { authMember, checkingSession, signOut, updateProfile } = useGlobals();
  const history = useHistory();
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");

  async function handleSignOut() {
    setSigningOut(true);
    setError("");
    try {
      await signOut();
      history.push("/");
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className="container page-section">
      <h1>Your account.</h1>
      <p className="page-intro">Manage your profile and view your stays.</p>
      {checkingSession ? (
        <RequestMessage />
      ) : authMember ? (
        <>
          <AccountNav />
          <ProfileForm
            key={authMember._id}
            member={authMember}
            onSave={updateProfile}
          />
          <div className="account-actions">
            {error && <Alert severity="error">{error}</Alert>}
            <Button
              onClick={handleSignOut}
              disabled={signingOut}
              startIcon={<LogoutIcon style={{ fontSize: 17 }} />}
            >
              Sign out
            </Button>
          </div>
        </>
      ) : (
        <SignInRequired />
      )}
    </div>
  );
}
