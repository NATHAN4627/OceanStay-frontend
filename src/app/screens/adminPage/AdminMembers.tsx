import { useEffect, useState } from "react";
import Alert from "@mui/material/Alert";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import type { MemberStatus } from "../../../lib/types";
import { Pager } from "../../components/common/Pager";
import { RequestMessage } from "../../components/common/RequestMessage";
import { useAppDispatch, useAppSelector } from "../../hooks";
import AdminService from "../../services/AdminService";
import { errorMessage } from "../../services/api";
import { selectAdminMembers } from "./selector";
import { setAdminMembers } from "./slice";

const adminService = new AdminService();
const memberStatuses: MemberStatus[] = ["ACTIVE", "BLOCK", "DELETE"];

interface AdminMembersProps {
  page: number;
  limit: number;
  onPageChange: (page: number) => void;
  saving: boolean;
  onSavingChange: (saving: boolean) => void;
}

export function AdminMembers({
  page,
  limit,
  onPageChange,
  saving,
  onSavingChange,
}: AdminMembersProps) {
  const dispatch = useAppDispatch();
  const members = useAppSelector(selectAdminMembers);
  const [reload, setReload] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const request = new AbortController();
    const { signal } = request;
    setLoading(true);
    setLoadError("");

    adminService
      .getMembers({ page, limit }, signal)
      .then((data) => {
        if (!signal.aborted) dispatch(setAdminMembers(data));
      })
      .catch((error) => {
        if (!signal.aborted) setLoadError(errorMessage(error));
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false);
      });

    return () => request.abort();
  }, [dispatch, limit, page, reload]);

  function reloadMembers() {
    setReload((current) => current + 1);
  }

  async function changeStatus(id: string, status: MemberStatus) {
    if (saving) return;
    onSavingChange(true);
    setError("");

    try {
      await adminService.updateMemberStatus(id, status);
      reloadMembers();
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      onSavingChange(false);
    }
  }

  if (loading || loadError) {
    return <RequestMessage error={loadError} onRetry={reloadMembers} />;
  }

  return (
    <>
      {error && <Alert severity="error">{error}</Alert>}
      {members.length === 0 && (
        <p className="muted">No members on this page.</p>
      )}
      {members.map((member) => (
        <article className="admin-row" key={member._id}>
          <div>
            <strong>{member.memberNick}</strong>
            {member.memberPhone && <small>{member.memberPhone}</small>}
          </div>
          <TextField
            select
            size="small"
            label="Status"
            disabled={saving}
            value={member.memberStatus}
            onChange={(event) =>
              void changeStatus(member._id, event.target.value as MemberStatus)
            }
          >
            {memberStatuses.map((status) => (
              <MenuItem key={status} value={status}>
                {status}
              </MenuItem>
            ))}
          </TextField>
        </article>
      ))}
      <Pager
        page={page}
        hasNext={members.length === limit}
        onChange={onPageChange}
      />
    </>
  );
}
