"use client";

import { SiteFrame } from "../components";

const whatsappNumber = "918089840400";

export default function ContactPage() {
  function sendToWhatsApp(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      "Hi, I would like to know more.",
      `Name: ${form.get("name")}`,
      `Place: ${form.get("place")}`,
      `Phone: ${form.get("phone")}`,
    ].join("\n");
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return <SiteFrame><main className="contact-page"><section className="contact-hero"><span className="eyebrow red-kicker"><i/> CONTACT US ON WHATSAPP</span><h1>LET’S<br/><em>CONNECT.</em></h1><p>Share your details and we’ll open a WhatsApp chat with your message ready to send.</p></section><section className="contact-grid"><div className="contact-form-wrap"><div className="form-heading"><span className="eyebrow">QUICK ENQUIRY</span><h2>START A<br/><em>CHAT.</em></h2><p>Enter your name, place, and phone number.</p></div><form className="contact-form" onSubmit={sendToWhatsApp}><label>YOUR NAME<input name="name" required autoComplete="name" placeholder="Your name"/></label><label>YOUR PLACE<input name="place" required autoComplete="address-level2" placeholder="City or town"/></label><label>PHONE NUMBER<input name="phone" type="tel" required autoComplete="tel" placeholder="+91 98765 43210"/></label><button className="primary-button" type="submit">CONTINUE TO WHATSAPP <span>↗</span></button><small className="privacy-note">Your WhatsApp message will include the details you enter above.</small></form></div></section></main></SiteFrame>;
}
