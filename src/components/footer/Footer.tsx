import { navItems, siteConfig, socialLinks } from "@/config/site";
import { getCopyrightYear } from "@/lib/github";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { BackToTop } from "./BackToTop";

export async function Footer() {
  const year = await getCopyrightYear();
  return (
    <footer className="relative overflow-hidden border-t border-line/60 pt-24">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div className="container-x relative px-5 md:px-8">
        <p aria-hidden className="select-none text-center font-display text-[clamp(3.5rem,15vw,12rem)] font-black leading-none tracking-[0.04em] text-metal opacity-90">
          {siteConfig.brand}
        </p>
        <p className="mt-6 text-center font-head text-sm font-semibold uppercase tracking-[0.3em] text-cyan sm:text-base">{siteConfig.footer.tagline}</p>

        <div className="mt-16 flex flex-col items-center justify-between gap-8 border-t border-line/60 py-10 md:flex-row">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="font-mono text-xs uppercase tracking-widest text-muted hover:text-cyan">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex gap-3">
            {socialLinks.map((s) => (
              <li key={s.id}>
                <a href={s.href} aria-label={s.label} {...(s.id !== "email" ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="grid h-10 w-10 place-items-center border border-line text-muted transition-colors hover:border-cyan hover:text-cyan">
                  <SocialIcon id={s.id} size={16} />
                </a>
              </li>
            ))}
          </ul>
          <BackToTop />
        </div>
        <p className="pb-10 text-center font-mono text-[11px] text-faint">
          © {year} {siteConfig.owner} · {siteConfig.brand}. Built with Next.js, React Three Fiber & GSAP.
        </p>
      </div>
    </footer>
  );
}
