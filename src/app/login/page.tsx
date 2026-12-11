import Link from "next/link";
import { DemoForm } from "@/components/pages/PageBlocks";

export default function LoginPage() {
  return (
    <main className="account-page account-login">
      <section className="login-experience">
        <div className="login-welcome">
          <span className="eyebrow">Member access · preview</span>
          <h1>
            Welcome <em>back.</em>
          </h1>
          <p>
            Member sign-in is not connected yet. This preview shows the planned
            VIN account experience.
          </p>
          <div className="login-brand">
            <span className="login-brand-mark" aria-hidden="true">
              VIN
            </span>
            <span className="login-brand-copy">
              <strong>VIN CREATIONS</strong>
              <span>Where every dream gets a stage</span>
            </span>
          </div>
        </div>

        <div className="account-card login-panel">
          <span className="section-kicker">Sign in</span>
          <h2>Your VIN Account</h2>
          <DemoForm variant="login" />
          <div className="account-links">
            <Link href="/forgot-password">Forgot password?</Link>
            <span>
              New to VIN? <Link href="/register">Create an account</Link>
            </span>
          </div>
        </div>

        <span className="login-experience-mark" aria-hidden="true">
          VIN
        </span>
      </section>
    </main>
  );
}
