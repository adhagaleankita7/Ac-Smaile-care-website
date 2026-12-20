"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { CSSProperties, FormEvent, ReactNode } from "react";

const images = {
  room: "https://www.acsmiles.in/_next/image?url=%2Fimages%2Ftreatment-room.jpg&w=1080&q=75",
  doctor: "https://www.acsmiles.in/_next/image?url=%2Fimages%2Fdoctor-portrait.jpg&w=1080&q=75",
  doctorRoom: "https://www.acsmiles.in/_next/image?url=%2Fimages%2Fdoctor-treatment-room.jpg&w=1080&q=75",
  consult: "https://www.acsmiles.in/_next/image?url=%2Fimages%2Fconsultation-desk.jpg&w=1080&q=75",
};

const treatments = [
  { number: "01", name: "Orthodontics & Braces", note: "Thoughtful planning for crowding, gaps and bite concerns.", symbol: "↗" },
  { number: "02", name: "Invisalign Clear Aligners", note: "Clear aligner options, with suitability decided after assessment.", symbol: "◌" },
  { number: "03", name: "Dental Implants", note: "Discuss options for replacing a missing tooth, one step at a time.", symbol: "✳" },
  { number: "04", name: "Cosmetic Dentistry", note: "Careful conversations about the changes you would like to make.", symbol: "✧" },
  { number: "05", name: "Root Canal Treatment", note: "An approach to treating the inside of a tooth when it is inflamed or infected.", symbol: "⌁" },
  { number: "06", name: "Pediatric Dentistry", note: "Dental care for children, with time for questions and reassurance.", symbol: "♡" },
  { number: "07", name: "Teeth Whitening", note: "Ask about whitening options and what may suit your teeth.", symbol: "✦" },
  { number: "08", name: "TMJ Treatment", note: "Assessment and guidance for jaw-related concerns.", symbol: "◎" },
];

const faqs = [
  { q: "What are the clinic hours?", a: "AC Smiles is open 10 AM–2 PM and 5–9 PM. Sunday visits are by prior appointment." },
  { q: "How do I arrange an appointment?", a: "Call the clinic or send an appointment request using WhatsApp. The clinic will confirm your appointment time." },
  { q: "Do you treat children?", a: "Yes. AC Smiles provides dental care for children and adults." },
  { q: "What should I bring to my first visit?", a: "Bring any earlier dental records and a list of your medicines and allergies." },
  { q: "How much will my treatment cost?", a: "Costs depend on the examination and treatment needed. Your options and an estimate are discussed before treatment begins." },
];

const whatsappBase = "https://wa.me/917020819788";
const appointmentMessage = "Hello AC Smiles, I would like to book an appointment.";
const whatsappHref = `${whatsappBase}?text=${encodeURIComponent(appointmentMessage)}`;

function Mark({ children }: { children: ReactNode }) {
  return <span className="eyebrow"><span className="eyebrow-mark" />{children}</span>;
}

function ImageFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`image-frame ${className}`}>
      <Image src={src} alt={alt} fill sizes="(max-width: 760px) 100vw, 55vw" unoptimized />
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [selectedTreatment, setSelectedTreatment] = useState("");
  const [minimumDate, setMinimumDate] = useState("");

  useEffect(() => {
    const today = new Date();
    setMinimumDate(`${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`);
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  function submitAppointment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      "Hello AC Smiles, I would like to request an appointment.",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Preferred date: ${data.get("date") || "Flexible"}`,
      `Treatment interest: ${data.get("treatment") || "Not sure yet"}`,
    ].join("\n");
    setFormStatus("Your WhatsApp message is ready. The clinic will confirm your appointment time.");
    window.open(`${whatsappBase}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="AC Smiles Dental Care home">
          <span className="brand-mark" aria-hidden="true"><span>AC</span><i /></span>
          <span className="brand-copy"><strong>AC SMILES</strong><small>DENTAL CARE · NAGPUR</small></span>
        </a>
        <button className={`menu-toggle ${menuOpen ? "active" : ""}`} type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
          {[ ["Home", "#home"], ["About us", "#about"], ["Treatments", "#treatments"], ["Our doctor", "#doctor"], ["Gallery", "#gallery"], ["Contact", "#contact"] ].map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-appointment" href="#appointment" onClick={() => setMenuOpen(false)}>Book appointment <span>↗</span></a>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero" id="home">
          <div className="hero-copy" data-reveal>
            <Mark>PERSONALISED DENTAL CARE IN NAGPUR</Mark>
            <h1>Your Smile Deserves <em>Exceptional Care.</em></h1>
            <p>Discover thoughtful dental care, modern treatments, and a comfortable experience designed around your smile.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#appointment">Book an appointment <span>↗</span></a>
              <a className="text-link" href="#treatments">Explore treatments <span>↓</span></a>
            </div>
            <div className="hero-caption"><span className="caption-line" />A considered approach to every visit</div>
          </div>
          <div className="hero-visual" data-reveal>
            <div className="hero-image-wrap"><Image src={images.doctorRoom} alt="Dr. Anuja Chanekar in the AC Smiles treatment room" fill priority sizes="(max-width: 760px) 100vw, 54vw" unoptimized /></div>
            <div className="hero-image-wash" />
            <div className="hero-note"><span className="note-star">✳</span><span>Care that begins<br />with listening.</span></div>
            <div className="hero-index">01 <i /> 04</div>
          </div>
          <div className="hero-bottomline"><span>MANISH NAGAR · SOMALWADA</span><span>NAGPUR, INDIA</span></div>
        </section>

        <section className="intro-strip" aria-label="Clinic information">
          <span>For children & adults</span><i />
          <span>Morning & evening appointments</span><i />
          <span>Thoughtful, personalised care</span>
        </section>

        <section className="section about-section" id="about">
          <div className="about-visual" data-reveal>
            <ImageFrame src={images.room} alt="Treatment area at AC Smiles Dental Care" className="about-photo" />
            <div className="photo-label"><span className="label-dot" />A welcoming space for your care</div>
            <div className="about-side-note">AC SMILES · NAGPUR</div>
          </div>
          <div className="about-copy" data-reveal>
            <Mark>A LITTLE ABOUT US</Mark>
            <h2>Care that feels<br /><em>considered.</em></h2>
            <p className="lead">At AC Smiles Dental Care, we believe a good visit starts with being heard.</p>
            <p>Based in Manish Nagar, Nagpur, our clinic welcomes children and adults. We take time to understand what brings you in, examine your oral health and explain the options before recommending a plan.</p>
            <p>Your questions matter. Treatment proceeds when you understand and agree—at a pace shaped around your needs.</p>
            <a className="under-link" href="#doctor">Meet your dentist <span>↗</span></a>
            <div className="about-signature"><span className="signature-rule" />A more thoughtful kind of dental visit</div>
          </div>
        </section>

        <section className="treatments-section section" id="treatments">
          <div className="section-heading" data-reveal>
            <div><Mark>CARE FOR EVERY SMILE</Mark><h2>How we can <em>help.</em></h2></div>
            <p>Explore the care available at AC Smiles. Your dentist will guide you after an examination.</p>
          </div>
          <div className="treatment-grid">
            {treatments.map((treatment, index) => (
              <a className="treatment-card" href="#appointment" data-reveal key={treatment.number} onClick={() => setSelectedTreatment(treatment.name)} style={{ "--delay": `${index * 55}ms` } as CSSProperties}>
                <div className="card-top"><span>{treatment.number}</span><span className="treatment-icon" aria-hidden="true">{treatment.symbol}</span></div>
                <div><h3>{treatment.name}</h3><p>{treatment.note}</p></div>
                <div className="card-bottom"><span>Explore treatment</span><span className="card-arrow">↗</span></div>
              </a>
            ))}
          </div>
          <p className="treatments-footnote">Also available: general dentistry, crowns & bridges, wisdom tooth removal, scaling and fillings.</p>
        </section>

        <section className="doctor-section section" id="doctor">
          <div className="doctor-copy" data-reveal>
            <Mark>MEET YOUR DENTIST</Mark>
            <h2>Care, with a<br /><em>human touch.</em></h2>
            <p className="lead">Dr. Anuja Chanekar</p>
            <p className="doctor-credential">BDS · Dental Surgeon</p>
            <p>Registered under No. A-50493, Dr. Anuja provides dental care for children and adults at AC Smiles, Nagpur.</p>
            <p>Every visit is an opportunity to listen carefully, explain clearly and find a way forward together.</p>
            <a className="button button-outline" href="#appointment">Request a visit <span>↗</span></a>
          </div>
          <div className="doctor-image-column" data-reveal>
            <ImageFrame src={images.doctor} alt="Dr. Anuja Chanekar beside the AC Smiles logo" className="doctor-photo" />
            <div className="doctor-image-caption"><span>Dr. Anuja Chanekar</span><span>BDS · Dental Surgeon</span></div>
            <div className="doctor-stamp" aria-hidden="true"><span>PERSONAL<br />CARE</span><b>✳</b></div>
          </div>
        </section>

        <section className="promise-section">
          <div className="promise-inner section" data-reveal>
            <div className="promise-heading"><Mark>WHY AC SMILES</Mark><h2>Clear answers.<br /><em>Planned care.</em></h2></div>
            <div className="promise-list">
              {[
                ["01", "We listen first", "Share your concerns and questions at your own pace."],
                ["02", "We explain your options", "Understand what is suggested and why before treatment."],
                ["03", "We plan around you", "Your care is based on your needs and oral health."],
              ].map(([num, title, copy]) => <div className="promise-item" key={num}><span className="promise-number">{num}</span><div><h3>{title}</h3><p>{copy}</p></div><span className="promise-check" aria-hidden="true">✓</span></div>)}
            </div>
          </div>
        </section>

        <section className="gallery-section section" id="gallery">
          <div className="section-heading gallery-heading" data-reveal>
            <div><Mark>A LOOK INSIDE</Mark><h2>A space for <em>wellbeing.</em></h2></div>
            <p>A glimpse of the AC Smiles clinic in Manish Nagar.</p>
          </div>
          <div className="gallery-grid">
            <figure className="gallery-item gallery-main" data-reveal><ImageFrame src={images.consult} alt="Consultation area at AC Smiles Dental Care" /><figcaption><span>01</span> A moment to talk things through</figcaption></figure>
            <figure className="gallery-item gallery-tall" data-reveal><ImageFrame src={images.room} alt="Dental treatment room at AC Smiles" /><figcaption><span>02</span> Your care, in a calm setting</figcaption></figure>
            <figure className="gallery-item gallery-small" data-reveal><ImageFrame src={images.doctorRoom} alt="Dr. Anuja Chanekar in the clinic" /><figcaption><span>03</span> Meet your dentist</figcaption></figure>
          </div>
          <p className="gallery-note">Photographs of the AC Smiles clinic and dentist.</p>
        </section>

        <section className="visit-section section" id="experience">
          <div className="visit-heading" data-reveal><Mark>YOUR VISIT</Mark><h2>Four steps to<br /><em>your care.</em></h2><p>No rush, no guesswork. We will talk you through every step.</p></div>
          <div className="visit-steps">
            {[
              ["01", "Consultation", "Tell us what’s bothering you. The doctor examines your teeth."],
              ["02", "Your plan", "We explain the options, expected visits and costs."],
              ["03", "Treatment", "Care proceeds once you understand and agree."],
              ["04", "Follow-up", "We check healing and share home-care advice."],
            ].map(([num, title, copy]) => <article className="visit-step" data-reveal key={num}><span>{num}</span><i /><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </section>

        <section className="faq-section section" id="faq">
          <div className="faq-intro" data-reveal><Mark>GOOD TO KNOW</Mark><h2>Common<br /><em>questions.</em></h2><p>Still have a question? Give us a call—we’re happy to help.</p><a className="under-link" href="tel:+917020819788">+91 70208 19788 <span>↗</span></a></div>
          <div className="faq-list" data-reveal>{faqs.map((item, index) => <details className="faq-item" key={item.q} open={index === 0}><summary>{item.q}<span aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}</div>
        </section>

        <section className="appointment-section" id="appointment">
          <div className="appointment-inner section">
            <div className="appointment-copy" data-reveal>
              <Mark>LET’S BEGIN WITH A CONVERSATION</Mark>
              <h2>Ready for your<br /><em>visit?</em></h2>
              <p>Tell us a little about what you need. We’ll help arrange a time that works for you.</p>
              <div className="appointment-direct"><a href="tel:+917020819788"><span className="direct-icon">↗</span><span><small>CALL THE CLINIC</small><strong>+91 70208 19788</strong></span></a><a href={whatsappHref} target="_blank" rel="noreferrer"><span className="direct-icon">↗</span><span><small>WHATSAPP</small><strong>Send us a message</strong></span></a></div>
            </div>
            <form className="appointment-form" onSubmit={submitAppointment} data-reveal>
              <div className="form-heading"><span>APPOINTMENT REQUEST</span><span>01 — 04</span></div>
              <label>Your name<input name="name" type="text" placeholder="Full name" autoComplete="name" required minLength={2} /></label>
              <label>Phone number<input name="phone" type="tel" placeholder="+91" autoComplete="tel" required pattern="[+0-9() -]{8,18}" title="Enter a valid phone number." /></label>
              <div className="form-row"><label>Preferred date<input name="date" type="date" min={minimumDate || undefined} /></label><label>Treatment interest<select name="treatment" value={selectedTreatment} onChange={(event) => setSelectedTreatment(event.target.value)}><option value="">Choose one</option>{treatments.map((item) => <option key={item.number}>{item.name}</option>)}<option>General dentistry</option><option>Not sure yet</option></select></label></div>
              <button className="button button-dark form-submit" type="submit">Send request on WhatsApp <span>↗</span></button>
              <p className="form-privacy">This opens WhatsApp with your request. The clinic confirms your appointment time. Please don’t include medical records.</p>
              <p className="form-status" aria-live="polite">{formStatus}</p>
            </form>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="contact-heading" data-reveal><Mark>FIND US</Mark><h2>We’re right here<br /><em>in Nagpur.</em></h2><p>We look forward to welcoming you.</p></div>
          <div className="contact-details" data-reveal>
            <div className="contact-block"><span className="contact-label">VISIT THE CLINIC</span><p>Plot No. 2 & 3, Swami Krupa Heights,<br />near T point, opposite AB&apos;s Gym,<br />Manish Nagar, Somalwada,<br />Nagpur 440015</p><a className="under-link" href="https://share.google/jZwa0F3IaWBoSt70a" target="_blank" rel="noreferrer">Get directions <span>↗</span></a></div>
            <div className="contact-block"><span className="contact-label">CALL OR WRITE</span><a href="tel:+917020819788">+91 70208 19788</a><a href="mailto:acsmiles31@gmail.com">acsmiles31@gmail.com</a></div>
            <div className="contact-block"><span className="contact-label">OPENING HOURS</span><p>10 AM–2 PM<br />5–9 PM<br /><br />Sunday by prior appointment</p></div>
          </div>
          <div className="map-frame"><iframe title="Map showing Manish Nagar, Somalwada, Nagpur" loading="lazy" src="https://maps.google.com/maps?q=AC%20Smiles%20Dental%20Care%20Manish%20Nagar%20Nagpur&t=&z=14&ie=UTF8&iwloc=&output=embed" /><a className="map-overlay" href="https://share.google/jZwa0F3IaWBoSt70a" target="_blank" rel="noreferrer"><span>AC</span><span>OPEN IN MAPS ↗</span></a></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main section">
          <a className="brand footer-brand" href="#home"><span className="brand-mark" aria-hidden="true"><span>AC</span><i /></span><span className="brand-copy"><strong>AC SMILES</strong><small>DENTAL CARE · NAGPUR</small></span></a>
          <p>Where every smile is<br /><em>personally cared for.</em></p>
          <div className="footer-links"><span className="contact-label">EXPLORE</span><a href="#about">About us</a><a href="#treatments">Treatments</a><a href="#doctor">Our doctor</a><a href="#gallery">Gallery</a></div>
          <div className="footer-links"><span className="contact-label">GET IN TOUCH</span><a href="tel:+917020819788">+91 70208 19788</a><a href="mailto:acsmiles31@gmail.com">Email the clinic</a><a href={whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a><a href="https://www.instagram.com/acsmiles_nagpur/" target="_blank" rel="noreferrer">Instagram ↗</a></div>
        </div>
        <div className="footer-bottom section"><span>© {new Date().getFullYear()} AC Smiles Dental Care</span><span>Thoughtful dental care · Nagpur, India</span><a href="#home">Back to top ↑</a></div>
      </footer>
      <a className="mobile-book" href="#appointment">Book an appointment <span>↗</span></a>
    </>
  );
}
