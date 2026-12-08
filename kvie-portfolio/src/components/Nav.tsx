const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#twenties", label: "My 20s" },
  { href: "#side-projects", label: "Side projects" },
  { href: "#photos", label: "Photos" },
];

export const Nav = () => (
  <nav className="site-nav" aria-label="Main">
    {links.map((l) => (
      <a key={l.href} href={l.href}>{l.label}</a>
    ))}
  </nav>
);
