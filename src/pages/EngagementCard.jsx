import { engagement as e } from "../data/engagement.js"
import Countdown from "../components/Countdown.jsx"
import FadeIn from "../components/FadeIn.jsx"
import Flowers from "../components/Flowers.jsx"
import { Divider, Rings, Sprig } from "../components/Ornaments.jsx"
import { GeoFrame, RoseCluster } from "../components/Watercolor.jsx"
import ScratchReveal from "../components/ScratchReveal.jsx"

function ChapterHead({ n, total, title, kicker }) {
  return (
    <header className="chapter-head">
      <p className="chapter-num">
        Chapter {["I", "II", "III", "IV", "V"][n - 1]} · {title}
        <span>
          0{n} / 0{total}
        </span>
      </p>
      <h2>{kicker}</h2>
      <Divider />
    </header>
  )
}

export default function EngagementCard({ revealed, onReveal }) {
  const where = `${e.venue.name}, ${e.venue.address}`
  const title = "Engagement Invitation"
  const mapsQuery = encodeURIComponent(e.venue.mapQuery || where)
  const directions = e.venue.mapUrl || `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`
  const hasContact = Boolean(e.contact.phone)
  const total = hasContact ? 5 : 4

  const share = async () => {
    const data = { title, text: "You're invited to our engagement", url: window.location.href }
    if (navigator.share) {
      try {
        await navigator.share(data)
      } catch {
        /* share sheet dismissed */
      }
    } else {
      await navigator.clipboard?.writeText(window.location.href)
      window.alert("Link copied")
    }
  }

  return (
    <article className="card">
      {/* ───────── Chapter I · Welcome ───────── */}
      <section className="hero" id="chapter-1">
        <span className="wash wash-tl" aria-hidden="true" />
        <span className="wash wash-br" aria-hidden="true" />
        <GeoFrame className="hero-geo" />
        <RoseCluster className="hero-roses hr-tr" />
        <RoseCluster className="hero-roses hr-bl" />

        <p className="chapter-num plain">Chapter I · Welcome</p>
        {e.invocation && (
          <p className="invocation" lang="ar" dir="rtl">
            {e.invocation}
          </p>
        )}

        <Sprig className="hero-sprig" />
        <h1 className="event-name">{e.eventName}</h1>
        <p className="muted small-caps">of</p>

        <p className="names hero-names">
          <span>{e.bride.first}</span>
          <span className="amp">&amp;</span>
          <span>{e.groom.first}</span>
        </p>

        <Sprig className="hero-sprig" flip />
        <a className="hero-date-teaser" href="#chapter-2">
          {revealed ? e.dateText : "A little surprise awaits — scratch to reveal our special date"}
        </a>
        <p className="hero-venue">{e.venue.name}</p>

        <a className="scroll-cue" href="#chapter-2" aria-label="Scroll to the next page">
          <span />
        </a>
      </section>

      {/* ───────── Chapter II · The day (date hidden under scratch card) ───────── */}
      <FadeIn as="section" className="section" id="chapter-2">
        <ChapterHead n={2} total={total} title="The day" kicker="Save the date" />

        <ScratchReveal revealed={revealed} onReveal={onReveal}>
          <div className="scratch-date">
            <p className="eyebrow">The celebration begins on</p>
            <p className="scratch-date-main">{e.dateText}</p>
            {e.timeText && <p className="scratch-date-time">{e.timeText}</p>}
          </div>
        </ScratchReveal>
        <p className={`scratch-caption${revealed ? " is-done" : ""}`} aria-live="polite">
          {revealed
            ? "Save the date — we can't wait to celebrate this special day with you"
            : "Scratch the card to reveal the date"}
        </p>

        {revealed && (
          <div className="after-reveal">
            <p className="eyebrow">Counting down</p>
            <Countdown to={e.start} />
          </div>
        )}

        <figure className="blessing">
          <p className="eyebrow">Blessings</p>
          {e.blessing.arabic && (
            <p className="blessing-arabic" lang="ar" dir="rtl">
              {e.blessing.arabic}
            </p>
          )}
          <blockquote>“{e.blessing.text}”</blockquote>
          <figcaption>— {e.blessing.source}</figcaption>
        </figure>
      </FadeIn>

      {/* ───────── Chapter III · The invitation ───────── */}
      <FadeIn as="section" className="section has-flowers" id="chapter-3">
        <Flowers />
        <ChapterHead n={3} total={total} title="The invitation" kicker="Cordial invitation" />
        <p className="lede">{e.invitation}</p>

        <div className="couple">
          <div className="person">
            <p className="eyebrow">The bride</p>
            <p className="person-name">{e.bride.full || e.bride.first}</p>
            {e.bride.parents && <p className="muted">{e.bride.parents}</p>}
          </div>
          <Rings className="couple-rings" />
          <div className="person">
            <p className="eyebrow">The groom</p>
            <p className="person-name">{e.groom.full || e.groom.first}</p>
            {e.groom.parents && <p className="muted">{e.groom.parents}</p>}
          </div>
        </div>
      </FadeIn>

      {/* ───────── Chapter IV · The venue ───────── */}
      <FadeIn as="section" className="section has-flowers" id="chapter-4">
        <Flowers />
        <ChapterHead n={4} total={total} title="The venue" kicker="Find us" />
        <p className="venue-name">{e.venue.name}</p>
        <p className="muted center">{e.venue.address}</p>

        <div className="map">
          <iframe
            title={`Map of ${e.venue.name}`}
            src={`https://maps.google.com/maps?q=${mapsQuery}&z=15&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <a
          className="btn btn-solid"
          href={directions}
          target="_blank"
          rel="noreferrer"
        >
          Get directions
        </a>

      </FadeIn>

      {/* ───────── Chapter V · With love ───────── */}
      {hasContact && (
      <FadeIn as="section" className="section" id="chapter-5">
        <ChapterHead n={5} total={total} title="With love" kicker="For any queries" />
        <div className="contact">
          {e.contact.name && <p className="person-name small">{e.contact.name}</p>}
          {e.contact.role && <p className="muted">{e.contact.role}</p>}
          <div className="btn-row">
            <a className="btn" href={`tel:${e.contact.phone}`}>
              Call
            </a>
            <a
              className="btn"
              href={`https://wa.me/${e.contact.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </FadeIn>
      )}

      <FadeIn as="footer" className="closing">
        <Sprig />
        <p className="closing-script">With duas and love</p>
        <p className="names small">
          {e.bride.first} <span className="amp">&amp;</span> {e.groom.first}
        </p>
        {e.hosts && <p className="muted">{e.hosts}</p>}
        <button type="button" className="btn" onClick={share}>
          Share invitation
        </button>
      </FadeIn>
    </article>
  )
}
