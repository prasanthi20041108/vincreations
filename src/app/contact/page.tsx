import { DemoForm, PageHero } from "@/components/pages/PageBlocks";

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact VIN CREATIONS"
        title="Let’s start"
        accent="a conversation."
        description="Questions, partnership ideas or a note about your work — we would be glad to hear from you."
        variant="contact"
      />
      <section className="page-section page-section-paper">
        <div className="page-shell contact-layout">
          <aside className="contact-details">
            <span className="section-kicker">Get in touch</span>
            <h2>We’re listening.</h2>
            <p>For general questions, business enquiries and collaboration ideas, use the form. It is currently a demo and does not deliver messages.</p>
            <div><span>Platform</span><strong>VIN CREATIONS</strong></div>
            <div><span>Based in</span><strong>India</strong></div>
            <p className="contact-pending">Email and phone support details will be published when official channels are available.</p>
          </aside>
          <div className="contact-form-panel">
            <h2>Send an enquiry</h2>
            <DemoForm variant="contact" />
          </div>
        </div>
      </section>
    </main>
  );
}
