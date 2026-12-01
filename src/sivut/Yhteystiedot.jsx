import "../App.css";
import { useEffect, useState } from "react";
import { fetchJson } from "../api.js";

function Yhteystiedot() {
  const [pageContent, setPageContent] = useState(null);

  useEffect(() => {
    fetchJson("/api/pages/")
      .then(setPageContent)
      .catch((error) => console.error("Sivutekstien lataus epäonnistui:", error));
  }, []);

  const contactContent = pageContent?.contact;
  const links = contactContent?.links ?? [];
  const reservationContact = links.find(
    (link) => link.destination_type === "whatsapp",
  );
  const instagramLink = links.find(
    (link) => link.label.toLowerCase() === "instagram",
  );
  const tiktokLink = links.find(
    (link) => link.label.toLowerCase() === "tiktok",
  );
  const otherLinks = links.filter(
    (link) =>
      link !== reservationContact &&
      link !== instagramLink &&
      link !== tiktokLink,
  );
  const phoneHref = reservationContact?.phone_number?.replace(/[^\d+]/g, "");

  return (
    <main className="page-shell contact-page">
      <h1>{contactContent?.heading ?? "Yhteystiedot"}</h1>
      {contactContent?.intro && <p>{contactContent.intro}</p>}
      {reservationContact?.phone_number && (
        <div className="contact-reservations">
          <p className="contact-reservations-label">
            Ajanvaraukset puhelimitse
          </p>
          <a
            className="contact-phone-link"
            href={`tel:${phoneHref}`}
          >
            {reservationContact.phone_number}
          </a>
        </div>
      )}
      {(instagramLink || tiktokLink) && (
        <div className="contact-social-links">
          {instagramLink && (
            <a
              className="contact-social-link"
              href={instagramLink.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    id="instagram-gradient"
                    x1="8"
                    y1="40"
                    x2="40"
                    y2="8"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#FFC107" />
                    <stop offset=".5" stopColor="#F44336" />
                    <stop offset="1" stopColor="#9C27B0" />
                  </linearGradient>
                </defs>
                <rect
                  x="5"
                  y="5"
                  width="38"
                  height="38"
                  rx="11"
                  stroke="url(#instagram-gradient)"
                  strokeWidth="3"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="9"
                  stroke="url(#instagram-gradient)"
                  strokeWidth="3"
                />
                <circle cx="36" cy="12" r="2.25" fill="#F44336" />
              </svg>
            </a>
          )}
          {tiktokLink && (
            <a
              className="contact-social-link contact-tiktok-link"
              href={tiktokLink.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              title="TikTok"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M31.7 7.2c.2 4.1 2.7 7.4 6.7 8.7v5.7c-2.3-.1-4.5-.7-6.5-1.8v10.1c0 5.5-3.8 10.3-9.2 11.5-5.8 1.3-11.7-2.3-13-8.1-1.3-5.8 2.3-11.7 8.1-13l1.2-.2v5.9l-1.1.2c-2.6.6-4.2 3.1-3.6 5.7.6 2.6 3.1 4.2 5.7 3.6 2.2-.5 3.8-2.5 3.8-4.8V7.2h7.9Z"
                  fill="#25F4EE"
                />
                <path
                  d="M29.2 7.2c.2 4.1 2.7 7.4 6.7 8.7v5.7c-2.3-.1-4.5-.7-6.5-1.8v10.1c0 5.5-3.8 10.3-9.2 11.5-5.8 1.3-11.7-2.3-13-8.1-1.3-5.8 2.3-11.7 8.1-13l1.2-.2v5.9l-1.1.2c-2.6.6-4.2 3.1-3.6 5.7.6 2.6 3.1 4.2 5.7 3.6 2.2-.5 3.8-2.5 3.8-4.8V7.2h7.9Z"
                  fill="#FE2C55"
                  transform="translate(2.5 1)"
                />
                <path
                  d="M30.5 7.2c.2 4.1 2.7 7.4 6.7 8.7v5.7c-2.3-.1-4.5-.7-6.5-1.8v10.1c0 5.5-3.8 10.3-9.2 11.5-5.8 1.3-11.7-2.3-13-8.1-1.3-5.8 2.3-11.7 8.1-13l1.2-.2v5.9l-1.1.2c-2.6.6-4.2 3.1-3.6 5.7.6 2.6 3.1 4.2 5.7 3.6 2.2-.5 3.8-2.5 3.8-4.8V7.2h7.9Z"
                  fill="#111111"
                />
              </svg>
            </a>
          )}
        </div>
      )}
      {otherLinks.map((link) => (
        <p key={link.id}>
          <a
            className="contact-link"
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
          </a>
        </p>
      ))}
    </main>
  );
}

export default Yhteystiedot;