import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";

export default function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("idle");
  // idle | sending | sent | error

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    // Extract values manually for more control
    const formData = new FormData(formRef.current);
    const templateParams = {
      from_name: formData.get("from_name"),
      from_email: formData.get("from_email"),
      message: formData.get("message"),
    };

    emailjs
      .send(
        "service_xgtl531",
        "template_lzs4shq",
        templateParams, // Pass the object directly
        "yABYDI74hgGKfGNMn"
      )
      .then(() => {
        setStatus("sent");
        formRef.current.reset();
        setTimeout(() => setStatus("idle"), 3000);
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        setStatus("error");
      });
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-wrapper">
          <div className="contact-card">

            <div className="section-header">
              <h2 className="section-title">Initialize Contact</h2>
            </div>

            <form ref={formRef} className="contact-form" onSubmit={sendEmail}>

              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="from_name"
                  className="form-input"
                  placeholder="Enter your designation"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="from_email"
                  className="form-input"
                  placeholder="your.id@gmail.com"
                  required
                />
              </div>

              <div className="form-group">
                <label>Transmission</label>
                <textarea
                  name="message"
                  className="form-textarea"
                  rows="5"
                  placeholder="Compose your message to the network..."
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-primary btn-submit"
                disabled={status === "sending"}
              >
                {status === "idle" && "Transmit Message"}
                {status === "sending" && "Sending…"}
                {status === "sent" && "Message Sent ✓"}
                {status === "error" && "Failed — Try Again"}
              </button>


              {status === "error" && (
                <p className="form-error">Transmission failed. Please retry.</p>
              )}

            </form>

          </div>
        </div>
      </div>
    </section>
  );
}
