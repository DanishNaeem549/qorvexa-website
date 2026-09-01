const links = [
  'Home',
  'About',
  'Service',
  'Portfolio',
  'Team',
  'Pricing',
  'Blog',
  'Contact',
];

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto max-w-[1180px] px-4 md:px-8">
        <nav className="flex items-center justify-between py-6">
          <div className="text-[2rem] font-black tracking-[-0.04em] text-white">Qorvexa Technologies</div>

          <div className="hidden items-center gap-7 text-[13px] font-medium text-white/90 md:flex">
            {links.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="transition hover:text-[#46e3bb]">
                {link}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
