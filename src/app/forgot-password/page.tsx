import Link from "next/link";
import { DemoForm, PageHero } from "@/components/pages/PageBlocks";

export default function ForgotPasswordPage() {
  return (
    <main className="account-page">
      <PageHero eyebrow="Account recovery · preview" title="A fresh start" accent="is close." description="Password recovery will be available when VIN member accounts are connected." variant="account" />
      <section className="page-section page-section-paper">
        <div className="account-card">
          <span className="section-kicker">Password recovery</span>
          <h2>Find your account.</h2>
          <p className="account-description">Enter the email or mobile linked to your account. This demo will not send a recovery message.</p>
          <DemoForm variant="forgot" />
          <div className="account-links"><Link href="/login">← Back to login</Link><span>Need an account? <Link href="/register">Join VIN</Link></span></div>
        </div>
      </section>
    </main>
  );
}
