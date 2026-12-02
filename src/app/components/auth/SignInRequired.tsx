import Button from "@mui/material/Button";
import { PersonOutlineIcon } from "../icons";
import { useGlobals } from "../../hooks/useGlobals";
import { EmptyState } from "../common/EmptyState";

export function SignInRequired() {
  const { openAuth } = useGlobals();

  return (
    <EmptyState
      icon={<PersonOutlineIcon style={{ fontSize: 29 }} />}
      title="Sign in to continue"
      text="Use your OceanStay account to view this page."
      action={
        <Button variant="contained" onClick={openAuth}>
          Sign in
        </Button>
      }
    />
  );
}
