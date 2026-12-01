import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";

export function RequestMessage({
  error,
  onRetry,
}: {
  error?: string | null;
  onRetry?: () => void;
}) {
  if (!error)
    return (
      <p className="muted" role="status">
        Loading…
      </p>
    );

  return (
    <Alert
      severity="error"
      action={
        onRetry && (
          <Button color="inherit" onClick={onRetry}>
            Retry
          </Button>
        )
      }
    >
      {error}
    </Alert>
  );
}
