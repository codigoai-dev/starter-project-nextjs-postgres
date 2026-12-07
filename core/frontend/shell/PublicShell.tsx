import Link from 'next/link';
import type { ReactNode } from 'react';
import NavLinks, { type NavItem } from './NavLinks';

type Props = { name: string; links: NavItem[]; header?: ReactNode; footer?: ReactNode; children: ReactNode };

// Nav + footer for public pages. Rendered once by app/(public)/layout.tsx.
export default function PublicShell({ name, links, header, footer, children }: Props) {
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <header className="bar">
        <nav aria-label="Main">
          <Link className="brand" href="/">{name}</Link>
          <NavLinks links={links} />
          {header}
        </nav>
      </header>
      <main id="content" className="page">{children}</main>
      <footer className="bar foot">
        {footer}
        <p>© {new Date().getFullYear()} {name}</p>
      </footer>
    </>
  );
}
