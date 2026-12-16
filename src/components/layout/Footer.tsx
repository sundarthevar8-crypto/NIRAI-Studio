import { brand, contact, navLinks } from '../../data/site';
import { Mark } from '../brand/Monogram';

export function Footer() {
  return (
    <footer className="relative bg-ink pt-16 text-peach">
      <div className="wrap meta grid grid-cols-2 gap-8 border-t border-peach/15 pt-8 md:grid-cols-12">
        <div className="col-span-2 md:col-span-4">
          <Mark className="size-8" />
          <p className="mt-4 max-w-xs text-peach/60">{brand.tagline}</p>
        </div>
        <ul className="space-y-1.5 md:col-span-2 md:col-start-6">
          {navLinks.map((l) => <li key={l.id}><a href={`#${l.id}`} className="hover:text-peach/60">{l.label}</a></li>)}
        </ul>
        <ul className="space-y-1.5 md:col-span-2">
          {contact.socials.map((s) => (
            <li key={s.label}>
              {s.href ? (
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-peach/60">{s.label}</a>
              ) : (
                <span aria-disabled="true" className="cursor-not-allowed text-peach/35" title="Link not configured yet">{s.label} — soon</span>
              )}
            </li>
          ))}
        </ul>
        <div className="col-span-2 space-y-1.5 md:col-span-3 md:col-start-10">
          <p>{brand.city}</p>
          {contact.email && <p><a href={`mailto:${contact.email}`} className="hover:text-peach/60">{contact.email}</a></p>}
          {contact.phone && contact.phoneHref && <p><a href={contact.phoneHref} className="hover:text-peach/60">{contact.phone}</a></p>}
          <p><a href="#contact" className="hover:text-peach/60">Send an enquiry →</a></p>
        </div>
      </div>
      <p className="giant mt-10 px-2 text-center text-[30.5vw] text-char select-none" aria-hidden>NIRAI</p>
      <div className="wrap meta flex justify-between border-t border-peach/10 py-5 text-peach/45">
        <span>© {new Date().getFullYear()} NIRAI Studio</span>
        <a href="#top" className="hover:text-peach">Back to top ↑</a>
      </div>
    </footer>
  );
}
