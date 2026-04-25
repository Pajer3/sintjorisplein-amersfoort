import Link from "next/link";
import Logo from "./Logo";
import { PLEIN } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 pt-16 pb-10">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-cream/10">
          <div className="md:col-span-5">
            <div className="text-cream"><Logo /></div>
            <p className="mt-5 text-cream/55 max-w-md text-sm leading-relaxed">
              {PLEIN.about}
            </p>
          </div>
          <div className="md:col-span-3">
            <div className="caps-sm text-cream/40 mb-4">Pagina&apos;s</div>
            <div className="space-y-2">
              <Link href="/winkels" className="block hover:text-cream transition">Winkels</Link>
              <Link href="/agenda" className="block hover:text-cream transition">Agenda</Link>
              <Link href="/binnenstad" className="block hover:text-cream transition">Binnenstad</Link>
              <Link href="/info" className="block hover:text-cream transition">Info</Link>
            </div>
          </div>
          <div className="md:col-span-4">
            <div className="caps-sm text-cream/40 mb-4">Contact</div>
            <a href={`mailto:${PLEIN.email}`} className="block hover:text-cream transition">{PLEIN.email}</a>
            <a href={PLEIN.facebook} target="_blank" rel="noopener" className="block hover:text-cream transition mt-2">Facebook</a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between gap-4 pt-8 caps-sm text-cream/40">
          <div>© {new Date().getFullYear()} {PLEIN.name} {PLEIN.city}</div>
          <div>
            Site door{" "}
            <a href="https://syntarie.com" className="hover:text-cream transition underline-offset-2 hover:underline">
              Syntarie
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
