import { NorthEastIcon } from "../../components/icons";

const contactMethods = [
  { label: "Telegram", href: "https://t.me/o_nodirjon" },
  { label: "Instagram", href: "https://www.instagram.com/okilovv.27/" },
  { label: "Email", href: "mailto:nodiroqilov86@gmail.com" },
];

export function ContactSection() {
  return (
    <section className="about-contact" aria-labelledby="about-contact-title">
      <h2 id="about-contact-title">Contact the OceanStay admin.</h2>
      <p>Get in touch with questions about rooms or your stay.</p>
      <ul className="about-contact-links">
        {contactMethods.map(({ label, href }) => (
          <li key={label}>
            <a className="about-contact-method" href={href}>
              {label}
              <NorthEastIcon style={{ fontSize: 18 }} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
