import { Link } from "react-router-dom";
import { useState } from "react";

const COLORS = { bg: "#FBF9F1", text: "#0800ff", border: "rgba(8,0,255,0.2)" };

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");
    const href = `mailto:Claire.roberts1433@gmail.com?subject=Contact from ${name}&body=From: ${name} (${email})%0D%0A%0D%0AMessage:%0D%0A${message}`;
    window.location.href = href;
    setSent(true);
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: COLORS.bg, color: COLORS.text }}>
      <header
        style={{
          padding: "1.5rem 3rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          borderBottom: `1px solid ${COLORS.border}`,
        }}
      >
        <Link
          to="/"
          style={{ fontFamily: "var(--font-brand)", fontSize: "1.25rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "-0.03em", opacity: 0.6 }}
        >
          ← Back
        </Link>
        <p style={{ fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 700 }}>Contact</p>
      </header>

      <main style={{ padding: "4rem 3rem", maxWidth: "600px" }}>
        <h1
          style={{
            fontFamily: "var(--font-brand)",
            fontSize: "clamp(2.5rem, 7vw, 6rem)",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "-0.04em",
            lineHeight: 1,
            marginBottom: "3rem",
          }}
        >
          Say
          <br />
          Hello
        </h1>

        {sent ? (
          <div>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.75, opacity: 0.8, marginBottom: "1.5rem" }}>
              ✓ Your email client should have opened. If not, write directly to{" "}
              <a href="mailto:Claire.roberts1433@gmail.com" style={{ fontWeight: 700 }}>
                Claire.roberts1433@gmail.com
              </a>
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {[
              { name: "name", label: "Name", type: "text" },
              { name: "email", label: "Email", type: "email" },
            ].map((field) => (
              <div key={field.name}>
                <label
                  htmlFor={field.name}
                  style={{ display: "block", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.2em", opacity: 0.5, marginBottom: "0.5rem" }}
                >
                  {field.label}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  required
                  style={{
                    width: "100%",
                    padding: "0.75rem 0",
                    background: "transparent",
                    border: "none",
                    borderBottom: `1px solid ${COLORS.border}`,
                    color: COLORS.text,
                    fontSize: "0.9rem",
                    outline: "none",
                    fontFamily: "inherit",
                  }}
                />
              </div>
            ))}

            <div>
              <label
                htmlFor="message"
                style={{ display: "block", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.2em", opacity: 0.5, marginBottom: "0.5rem" }}
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                style={{
                  width: "100%",
                  padding: "0.75rem 0",
                  background: "transparent",
                  border: "none",
                  borderBottom: `1px solid ${COLORS.border}`,
                  color: COLORS.text,
                  fontSize: "0.9rem",
                  outline: "none",
                  fontFamily: "inherit",
                  resize: "none",
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                alignSelf: "flex-start",
                padding: "0.75rem 2rem",
                border: `1px solid ${COLORS.text}`,
                background: "transparent",
                color: COLORS.text,
                fontSize: "0.7rem",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                fontWeight: 700,
                fontFamily: "inherit",
                transition: "background 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = COLORS.text; e.currentTarget.style.color = "#FBF9F1"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = COLORS.text; }}
            >
              Send →
            </button>
          </form>
        )}

        <div style={{ marginTop: "4rem", borderTop: `1px solid ${COLORS.border}`, paddingTop: "2rem" }}>
          <p style={{ fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.3em", opacity: 0.4, marginBottom: "1rem" }}>
            Direct contact
          </p>
          <a
            href="mailto:Claire.roberts1433@gmail.com"
            style={{ fontSize: "0.85rem", fontWeight: 700 }}
          >
            Claire.roberts1433@gmail.com
          </a>
        </div>
      </main>
    </div>
  );
}
