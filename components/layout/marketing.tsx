import Link from "next/link";
import { Button } from "@/components/ui/button";

const NAV = [
  { href: "/projects", label: "Browse projects" },
  { href: "/contractors", label: "Contractors" },
  { href: "/suppliers", label: "Suppliers" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
];

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-pa-border/60 bg-pa-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-pa-accent text-pa-accent-fg font-bold text-sm">
            BP
          </div>
          <span className="font-semibold text-pa-text">BidProof</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-pa-text-sec hover:text-pa-text transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/login">Log in</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/register">Get started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="border-t border-pa-border bg-pa-surface-0">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <p className="font-semibold text-pa-text">BidProof</p>
          <p className="mt-2 text-sm text-pa-text-sec">
            The friendly front door for residential construction — find contractors, compare bids, source materials, and move into SiteProof.
          </p>
        </div>
        <div>
          <p className="text-sm font-medium text-pa-text">Marketplace</p>
          <ul className="mt-3 space-y-2 text-sm text-pa-text-sec">
            <li><Link href="/projects" className="hover:text-pa-text">Browse projects</Link></li>
            <li><Link href="/contractors" className="hover:text-pa-text">Contractors</Link></li>
            <li><Link href="/suppliers" className="hover:text-pa-text">Suppliers</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-pa-text">Product</p>
          <ul className="mt-3 space-y-2 text-sm text-pa-text-sec">
            <li><Link href="/how-it-works" className="hover:text-pa-text">How it works</Link></li>
            <li><Link href="/pricing" className="hover:text-pa-text">Pricing</Link></li>
            <li><Link href="/siteproof" className="hover:text-pa-text">SiteProof</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-pa-text">For you</p>
          <ul className="mt-3 space-y-2 text-sm text-pa-text-sec">
            <li><Link href="/for-homeowners" className="hover:text-pa-text">Homeowners</Link></li>
            <li><Link href="/for-contractors" className="hover:text-pa-text">Contractors</Link></li>
            <li><Link href="/for-suppliers" className="hover:text-pa-text">Suppliers</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-pa-text">Support</p>
          <ul className="mt-3 space-y-2 text-sm text-pa-text-sec">
            <li><Link href="/help" className="hover:text-pa-text">Help center</Link></li>
            <li><Link href="/contact" className="hover:text-pa-text">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-pa-border py-6 text-center text-xs text-pa-muted">
        © {new Date().getFullYear()} BidProof · Sister product to SiteProof
      </div>
    </footer>
  );
}
