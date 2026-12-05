import { Link } from "react-router-dom"
import { wedding } from "../data/wedding.js"

export default function Reveal() {
  return (
    <section className="page reveal">
      <p className="eyebrow">You are invited to a wedding</p>
      <h1>
        {wedding.partnerOne}
        <span>and</span>
        {wedding.partnerTwo}
      </h1>
      <p className="lede">{wedding.date}</p>
      <Link className="button" to="/invitation">
        Open the invitation
      </Link>
    </section>
  )
}
