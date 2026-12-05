import { wedding } from "../data/wedding.js"

export default function Invitation() {
  return (
    <article className="page invitation">
      <header className="invite-hero">
        <p className="eyebrow">Together with their families</p>
        <h1>
          {wedding.partnerOne} <span>&</span> {wedding.partnerTwo}
        </h1>
        <p className="lede">request the pleasure of your company</p>
      </header>

      <section aria-labelledby="when-where">
        <h2 id="when-where">When and where</h2>
        <p>{wedding.date}</p>
        <p>{wedding.time}</p>
        <p>
          {wedding.venue.name}
          <br />
          {wedding.venue.address}
        </p>
      </section>

      <section aria-labelledby="schedule">
        <h2 id="schedule">The day</h2>
        <ol className="schedule">
          {wedding.schedule.map((item) => (
            <li key={item.title}>
              <time>{item.time}</time>
              <span>{item.title}</span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="notes">
        <h2 id="notes">Notes</h2>
        <ul>
          {wedding.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>
    </article>
  )
}
