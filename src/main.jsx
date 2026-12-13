import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import emailjs from "@emailjs/browser";
import "./styles.css";

// EMAILJS CONFIGURATION
const EMAILJS_SERVICE_ID = "service_qv1cgw5";
const EMAILJS_TEMPLATE_ID = "template_q7ojr4w";
const EMAILJS_PUBLIC_KEY = "5mag1Z6bwbguSCXq2";

const YOUR_EMAIL = "kelvinopoku981@gmail.com";

function App() {
  const [opened, setOpened] = useState(false);
  const [selectedMood, setSelectedMood] = useState("");
  const [customNote, setCustomNote] = useState("");
  const [sending, setSending] = useState(false);
  const [emailStatus, setEmailStatus] = useState("");

  const openLetter = () => {
    setOpened(true);
    setTimeout(() => {
      document.getElementById("letter")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 200);
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!selectedMood && !customNote.trim()) return;

    setSending(true);
    setEmailStatus("");

    const message = `❤️ Jennifer just replied to your letter!\n\nHer vibe right now: ${
      selectedMood || "Custom Note"
    }\nHer message: "${customNote || "No extra note, just the mood."}"`;

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: YOUR_EMAIL,
          subject: "Jennifer sent you a whisper ❤️‍🔥",
          message: message,
          answer: selectedMood || "Custom Note",
        },
        EMAILJS_PUBLIC_KEY
      );

      setEmailStatus("Sent straight to my heart. Can't wait to see you. ❤️‍🔥");
      setCustomNote("");
    } catch (error) {
      console.error("Email sending failed:", error);
      setEmailStatus("Saved right here between us, though the email glitched.");
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="velvet-page">
      <div className="glow glow-crimson" />
      <div className="glow glow-gold" />

      {/* MINIMAL EDITORIAL NAV */}
      <nav className="topbar">
        <a className="brand" href="#home">
          <span className="monogram">J &amp; K</span>
          <span className="divider">/</span>
          <span>PRIVATE EDITION</span>
        </a>
        <span className="nav-pill">BABY GIRL</span>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-grid">
          <div className="hero-text">
            <div className="eyebrow">FOR MY FAVOURITE PERSON</div>

            <h1>
              Jennifer<span>.</span>
              <br />
              <em>Still crazy about you—</em>
              <br />
              only deeper now.
            </h1>

            <p className="hero-copy">
              Having you in my life only made me want you more, baby girl. I
              made this space just for you—no filters, no holding back, just how
              crazy I am about you.
            </p>

            <div className="hero-actions">
              <button className="velvet-btn" onClick={openLetter}>
                Read what’s on my mind <span>↓</span>
              </button>
              <a href="#whisper" className="ghost-link">
                Leave me a whisper →
              </a>
            </div>
          </div>

          <div className="hero-card-visual">
            <div className="card-frame">
              <span className="card-tag">CHAPTER II — US</span>
              <div className="card-heart">♥</div>
              <p className="card-quote">
                “Having you with me, baby girl, is easily the best part of my
                days—and my nights.”
              </p>
              <div className="card-meta">
                <span>ALWAYS YOURS</span>
                <span>•</span>
                <span>NO HOLDING BACK</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTIMATE LOVE LETTER */}
      <section className="letter-section" id="letter">
        <div className="section-header">
          <span className="step-num">01</span>
          <h2>Unfiltered &amp; Yours</h2>
        </div>

        <div className={`letter-envelope ${opened ? "is-open" : ""}`}>
          {!opened ? (
            <button
              className="seal-trigger"
              onClick={openLetter}
              aria-label="Break the seal to read"
            >
              <div className="wax-seal">♥</div>
              <h3>Tap to break the seal</h3>
              <p>Written late at night, thinking about you.</p>
            </button>
          ) : (
            <article className="letter-paper">
              <div className="paper-top">
                <span>TO MY BABY GIRL</span>
                <span>PRIVATE</span>
              </div>

              <p className="salutation">Baby girl,</p>

              <p>
                I was sitting here thinking about you—which honestly happens way
                more than I admit—and I realised I don’t tell you enough just
                how deeply I’m falling for you. Nothing about how I feel has
                settled down; if anything, I love you even more with every
                moment we spend together.
              </p>

              <p>
                Everything about you pulls me in. The way you look at me, the
                sound of your voice when it gets soft, the way your body feels
                close to mine—you drive me crazy in the best way possible. I’m
                obsessed with your beauty, your energy, and the effortless way
                you turn me on without even trying.
              </p>

              <p>
                Being with you feels easy, real, and intoxicating all at once. I
                love it when you smile, I love taking care of you, and I love
                knowing that at the end of the day, I get to call you baby girl.
                I want every version of you—your soft mornings, your busy days,
                and your late nights when it’s just the two of us.
              </p>

              <p>
                Never doubt how much I want you, Jennifer. Every day with you
                just makes me love you harder.
              </p>

              <div className="letter-footer">
                <p className="signoff">All yours, always,</p>
                <p className="signature">Kelvin ♥</p>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* THREE THINGS */}
      <section className="desire-section">
        <div className="section-header">
          <span className="step-num">02</span>
          <h2>What Keeps Me Hooked</h2>
        </div>

        <div className="desire-grid">
          <div className="desire-card">
            <span className="num">I</span>
            <h3>Your Touch &amp; Chemistry</h3>
            <p>
              The pull between us is undeniable. One look or touch from you and
              my whole focus shifts straight to you.
            </p>
          </div>

          <div className="desire-card">
            <span className="num">II</span>
            <h3>Your Beauty</h3>
            <p>
              Effortless, magnetic, and completely distracting. You still give
              me that rush every single time I see you.
            </p>
          </div>

          <div className="desire-card">
            <span className="num">III</span>
            <h3>Having You Close</h3>
            <p>
              Knowing I get to love you, hold you, and build with you makes me
              the luckiest man around.
            </p>
          </div>
        </div>
      </section>

      {/* INTERACTIVE WHISPER BACK */}
      <section className="whisper-section" id="whisper">
        <div className="whisper-box">
          <span className="eyebrow">03 / YOUR TURN</span>
          <h2>Send a whisper back to me</h2>
          <p className="whisper-sub">
            Pick a mood or leave me a note—it goes straight to my phone.
          </p>

          <div className="mood-pills">
            {[
              "I miss you right now 🥺",
              "Come over soon... 🔥",
              "I love you more ❤️",
              "You just made me smile 😊",
            ].map((mood) => (
              <button
                key={mood}
                type="button"
                className={`mood-pill ${selectedMood === mood ? "active" : ""}`}
                onClick={() => setSelectedMood(mood)}
              >
                {mood}
              </button>
            ))}
          </div>

          <form onSubmit={handleSendReply} className="whisper-form">
            <textarea
              rows="3"
              placeholder="Tell me what you're thinking or what you want next time I see you..."
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
            />
            <button
              type="submit"
              className="velvet-btn full-width"
              disabled={sending || (!selectedMood && !customNote.trim())}
            >
              {sending ? "Sending to Kelvin..." : "Send straight to me ♥"}
            </button>
          </form>

          {emailStatus && <p className="status-msg">{emailStatus}</p>}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-monogram">J ♥ K</div>
        <p>Made exclusively for my baby girl, Jennifer.</p>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);