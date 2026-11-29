import { logoutAction } from "@/server/admin/actions";
import { requireAdmin } from "@/server/admin/auth";
import { AdminNav } from "./AdminNav";

const AdminLogo = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
    <rect x="37" y="18" width="46" height="84" rx="13" fill="#0a1a12" stroke="#effff4" strokeWidth="7" />
    <path d="M49 47l22 22M71 47L49 69" stroke="#c8f560" strokeWidth="10" strokeLinecap="round" />
    <circle cx="60" cy="90" r="4" fill="#effff4" />
  </svg>
);

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <div className="panel">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-logo"><AdminLogo /></span>
          <div>
            <b>Focus<i>X</i></b>
            <small>Admin console</small>
          </div>
        </div>
        <div className="side-label">Manage</div>
        <AdminNav />
        <div className="side-foot">
          <div className="who">
            <span className="avatar">{admin.email.slice(0, 1).toUpperCase()}</span>
            <span title={admin.email}>{admin.email}</span>
          </div>
          <form action={logoutAction}>
            <button type="submit" className="ghost">Sign out</button>
          </form>
        </div>
      </aside>
      <div className="content">
        <main>{children}</main>
      </div>
    </div>
  );
}
