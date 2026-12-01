import { SearchIcon } from "../../components/icons";
import { EmptyState } from "../../components/common/EmptyState";
import { BrowseRoomsButton } from "../../components/rooms";

export function NotFoundPage() {
  return (
    <div className="container page-section">
      <EmptyState
        icon={<SearchIcon style={{ fontSize: 28 }} />}
        title="Page not found"
        text="This page may have moved."
        action={<BrowseRoomsButton />}
      />
    </div>
  );
}
