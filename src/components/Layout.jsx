import { NavLink, Outlet } from "react-router-dom"
import { wedding } from "../data/wedding.js"

const links = [
  { to: "/", label: "Reveal", end: true },
  { to: "/invitation", label: "Invitation" },
]

export default function Layout() {
  return (
    <div className="site">
      <header className="site-header">
        <p className="monogram">
          {wedding.partnerOne[0]} & {wedding.partnerTwo[0]}
        </p>
        <nav aria-label="Site">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>
          {wedding.partnerOne} & {wedding.partnerTwo}
        </p>
        <p>{wedding.date}</p>
      </footer>
    </div>
  )
}
