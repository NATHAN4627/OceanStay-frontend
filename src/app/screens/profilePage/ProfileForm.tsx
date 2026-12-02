import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { FileUploadOutlinedIcon } from "../../components/icons";
import { assetUrl, imageAllowed } from "../../../lib/images";
import type { Member, ProfileInput } from "../../../lib/types";
import { errorMessage } from "../../services/api";

export function ProfileForm({
  member,
  onSave,
}: {
  member: Member;
  onSave: (input: ProfileInput) => Promise<void>;
}) {
  const [file, setFile] = useState<File>();
  const [preview, setPreview] = useState<string>();
  const [changingPassword, setChangingPassword] = useState(false);
  const [status, setStatus] = useState<{
    severity: "error" | "success";
    message: string;
  } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!file) {
      setPreview(undefined);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function chooseImage(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    event.target.value = "";
    if (!selected) return;
    if (!imageAllowed(selected)) {
      setStatus({
        severity: "error",
        message: "Choose a JPEG or PNG up to 2 MB.",
      });
      return;
    }
    setFile(selected);
    setStatus(null);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const form = new FormData(event.currentTarget);
    const memberNick = String(form.get("memberNick") ?? "").trim();
    if (!memberNick) {
      setStatus({
        severity: "error",
        message: "Enter a nickname to continue.",
      });
      return;
    }

    const input: ProfileInput = {
      memberNick,
      memberAddress: String(form.get("memberAddress") ?? "").trim(),
      memberImage: file,
    };
    if (changingPassword) {
      input.currentPassword = String(form.get("currentPassword") ?? "");
      input.newPassword = String(form.get("newPassword") ?? "");
    }

    setStatus(null);
    setSaving(true);
    try {
      await onSave(input);
      setFile(undefined);
      setChangingPassword(false);
      setStatus({ severity: "success", message: "Profile updated." });
    } catch (error) {
      setStatus({ severity: "error", message: errorMessage(error) });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="form-stack profile-form" onSubmit={submit}>
      <div className="profile-photo">
        <Avatar
          src={preview ?? assetUrl(member.memberImage)}
          alt={member.memberNick}
          sx={{ width: 66, height: 66 }}
        >
          {member.memberNick.charAt(0)}
        </Avatar>
        <Button
          component="label"
          variant="outlined"
          disabled={saving}
          startIcon={<FileUploadOutlinedIcon style={{ fontSize: 17 }} />}
        >
          Choose photo
          <input
            className="visually-hidden"
            type="file"
            aria-label="Choose profile photo"
            disabled={saving}
            accept="image/jpeg,image/png"
            onChange={chooseImage}
          />
        </Button>
      </div>
      <TextField
        required
        name="memberNick"
        label="Nickname"
        defaultValue={member.memberNick}
        disabled={saving}
      />
      <TextField
        label="Phone number"
        value={member.memberPhone}
        slotProps={{ input: { readOnly: true } }}
      />
      <TextField
        name="memberAddress"
        label="Address"
        defaultValue={member.memberAddress}
        disabled={saving}
      />
      <Button
        className="profile-password"
        disabled={saving}
        onClick={() => setChangingPassword(!changingPassword)}
      >
        {changingPassword ? "Cancel password change" : "Change password"}
      </Button>
      {changingPassword && (
        <>
          <TextField
            required
            name="currentPassword"
            type="password"
            label="Current password"
            autoComplete="current-password"
            disabled={saving}
          />
          <TextField
            required
            name="newPassword"
            type="password"
            label="New password"
            autoComplete="new-password"
            disabled={saving}
          />
        </>
      )}
      {status && <Alert severity={status.severity}>{status.message}</Alert>}
      <Button variant="contained" type="submit" disabled={saving}>
        {saving ? "Saving…" : "Save profile"}
      </Button>
    </form>
  );
}
