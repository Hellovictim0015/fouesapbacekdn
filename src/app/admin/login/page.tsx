import { LoginForm } from "./LoginForm";

export const metadata = { title: "FocusX admin · Sign in" };

export default function LoginPage() {
  return (
    <main className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <span className="brand-logo">
            <svg width="22" height="22" viewBox="0 0 120 120" aria-hidden="true">
              <rect x="37" y="18" width="46" height="84" rx="13" fill="#0a1a12" stroke="#effff4" strokeWidth="7" />
              <path d="M49 47l22 22M71 47L49 69" stroke="#c8f560" strokeWidth="10" strokeLinecap="round" />
              <circle cx="60" cy="90" r="4" fill="#effff4" />
            </svg>
          </span>
          <div>
            <h1>Focus<span style={{ color: "var(--lime)" }}>X</span> admin</h1>
            <span className="muted" style={{ fontSize: 13 }}>Sign in to manage users, plans and payments</span>
          </div>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
