import { useEffect, useState } from "react";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { ShieldOutlinedIcon } from "../../components/icons";
import { SignInRequired } from "../../components/auth/SignInRequired";
import { EmptyState } from "../../components/common/EmptyState";
import { RequestMessage } from "../../components/common/RequestMessage";
import { useGlobals } from "../../hooks/useGlobals";
import AdminService, { type AdminOptions } from "../../services/AdminService";
import { errorMessage } from "../../services/api";
import { AdminMembers } from "./AdminMembers";
import { AdminRooms } from "./AdminRooms";

const adminService = new AdminService();

export function AdminPage() {
  const { authMember, checkingSession } = useGlobals();

  return (
    <div className="container page-section">
      <div className="eyebrow">
        <ShieldOutlinedIcon style={{ fontSize: 17 }} /> ADMIN
      </div>
      <h1>Resort management.</h1>
      <p className="page-intro">Manage the room catalog and member statuses.</p>
      {checkingSession ? (
        <RequestMessage />
      ) : !authMember ? (
        <SignInRequired />
      ) : authMember.memberType === "ADMIN" ? (
        <AdminPanel key={authMember._id} />
      ) : (
        <EmptyState
          icon={<ShieldOutlinedIcon style={{ fontSize: 29 }} />}
          title="Admin access required"
          text="Use an administrator account to manage the resort."
        />
      )}
    </div>
  );
}

function AdminPanel() {
  const [tab, setTab] = useState<"rooms" | "members">("rooms");
  const [roomPage, setRoomPage] = useState(1);
  const [memberPage, setMemberPage] = useState(1);
  const [options, setOptions] = useState<AdminOptions>();
  const [savingMember, setSavingMember] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (error) return;

    const request = new AbortController();
    adminService
      .getOptions(request.signal)
      .then(setOptions)
      .catch((error) => {
        if (!request.signal.aborted) setError(errorMessage(error));
      });

    return () => request.abort();
  }, [error]);

  if (!options) {
    return <RequestMessage error={error} onRetry={() => setError("")} />;
  }

  return (
    <>
      <Tabs
        value={tab}
        onChange={(_, value: "rooms" | "members") => setTab(value)}
        aria-label="Admin sections"
      >
        <Tab
          value="rooms"
          id="admin-tab-rooms"
          aria-controls="admin-panel-rooms"
          label="Rooms"
          disabled={savingMember}
        />
        <Tab
          value="members"
          id="admin-tab-members"
          aria-controls="admin-panel-members"
          label="Members"
        />
      </Tabs>
      <div
        className="admin-panel"
        role="tabpanel"
        id={`admin-panel-${tab}`}
        aria-labelledby={`admin-tab-${tab}`}
      >
        {tab === "rooms" ? (
          <AdminRooms
            page={roomPage}
            limit={options.pageSize}
            onPageChange={setRoomPage}
          />
        ) : (
          <AdminMembers
            page={memberPage}
            limit={options.pageSize}
            statuses={options.memberStatuses}
            onPageChange={setMemberPage}
            saving={savingMember}
            onSavingChange={setSavingMember}
          />
        )}
      </div>
    </>
  );
}
