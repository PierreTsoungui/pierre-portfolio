import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { useEffect, useRef, useState } from "react";

function Contact() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState<"success" | "error" | "">("");
  const [isSending, setIsSending] = useState(false);
 useEffect(() => {
    if (!statusMessage) return;

    const timer = setTimeout(() => {
      setStatusMessage("");
      setStatusType("");
    }, 4000);

    return () => clearTimeout(timer);
  }, [statusMessage]);
  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formRef.current) return;

    setIsSending(true);
    setStatusMessage("");
    setStatusType("");

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        
        formRef.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      )
      .then(() => {
        setStatusMessage("Nachricht erfolgreich gesendet.");
        setStatusType("success");
        formRef.current?.reset();
      })
      .catch((error) => {
        console.error(error);
        setStatusMessage("Beim Senden ist ein Fehler aufgetreten.");
        setStatusType("error");
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <div className="contact-left">
          <h2>Kontakt</h2>
          <p>
            Schreib mir gerne eine Nachricht. Ich melde mich so schnell wie
            möglich zurück.
          </p>

          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">
                <FaEnvelope />
              </div>
              <span className="contact-text">juniorts24@gmail.com</span>
            </div>
          </div>

          <div className="contact-socials">
            <a
              href="https://www.linkedin.com/in/pierre-tsoungui-76b326299"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://github.com/PierreTsoungui"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
          </div>
        </div>

        <div className="contact-right">
          <form ref={formRef} onSubmit={sendEmail} className="contact-form">
            <div className="message-area">
              {statusMessage && (
                <p className={`form-message ${statusType}`}>
                  {statusMessage}
                </p>
              )}
            </div>

            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" required />

            <label htmlFor="email">E-Mail</label>
            <input id="email" name="email" type="email" required />

            <label htmlFor="message">Nachricht</label>
            <textarea id="message" name="message" rows={6} required></textarea>

            <button type="submit" disabled={isSending}>
              {isSending ? "Wird gesendet..." : "Nachricht senden"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;