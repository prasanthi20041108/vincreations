import Link from "next/link";
import { DemoForm } from "@/components/pages/PageBlocks";

export default function RegisterPage() {
  return (
    <main className="account-page account-register">
      <section className="login-experience register-experience">
        <div className="login-welcome register-welcome">
          <span className="eyebrow">Join VIN · registration preview</span>
          <h1>
            Your story <em>starts here.</em>
          </h1>
          <p>
            Choose the account type that best describes you. Tailored
            registration is previewed here until member accounts are connected.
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

        <div className="account-card login-panel register-panel">
          <span className="section-kicker">Create an account</span>
          <h2>Choose your path into VIN.</h2>
          <DemoForm variant="register" />
          <p className="account-footnote">
            Celebrity, Business, Talent and Partner onboarding options are
            previews. No account is created or information stored.
          </p>
          <div className="account-links">
            <span>
              Already registered? <Link href="/login">Sign in</Link>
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
