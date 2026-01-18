import { contact } from "../data/portfolio.config";

export default function Contact() {
  return (
    <section className="contact">
      <div className="contact-inner">
        <div className="contact-left">
          <h2>
            Let’s <span>Connect</span>
          </h2>
          <p>
            Have a project in mind or just want to say hi?
          </p>
        </div>

        <div className="contact-right">
          <a href={`mailto:${contact.email}`} className="contact-mail">
            {contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}
