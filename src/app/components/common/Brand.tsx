import { Link } from "react-router-dom";

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="OceanStay home">
      <img src="/images/logo.png" alt="OceanStay" width="656" height="112" />
    </Link>
  );
}
