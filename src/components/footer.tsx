import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Logo } from "./logo";
import { NewsletterSignupForm } from "./newsletter-signup-form";

export function Footer() {
  return (
    <footer id="footer" className="border-t border-[rgba(26,27,65,.08)] bg-[#F4F5F6] px-7 pb-8 pt-[52px] text-[#1A1B41]">
      <div className="sb-container">
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.5fr]">
          <div>
            <Link href="/" className="inline-flex text-inherit no-underline" aria-label="SearchForge Media home">
              <Logo />
            </Link>
            <p className="mt-4 max-w-[280px] text-[13px] leading-[1.7] text-[#5b5d77]">
              SearchForge Media runs search growth, AI visibility, automation, and conversion-focused websites as one system, with evidence attached to every claim.
            </p>
            <div className="mt-5 grid gap-2 text-[13.5px]">
              <a className="font-semibold text-[#1A1B41] no-underline" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
              <a className="font-semibold text-[#1A1B41] no-underline" href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>
                {siteConfig.phone}
              </a>
              <a className="font-semibold text-[#1A1B41] no-underline" href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <FooterColumn title="Services" links={siteConfig.footer.services} />
          <FooterColumn title="Company" links={siteConfig.footer.company} />
          <FooterColumn title="Resources" links={siteConfig.footer.resources} />

          <div>
            <h3 className="font-display mb-3 text-[14px] font-bold">Stay Ahead of the Curve</h3>
            <p className="mb-4 text-[12.5px] leading-[1.6] text-[#5b5d77]">Get growth insights, AI search tips, and conversion strategies.</p>
            <NewsletterSignupForm />
            <div className="mt-4 flex gap-[10px]">
              <a aria-label="LinkedIn" className="footer-social flex h-10 w-10 items-center justify-center rounded-[10px] border border-[rgba(26,27,65,.14)] bg-white text-[#1A1B41] no-underline" href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
                in
              </a>
              <a aria-label="Facebook" className="footer-social flex h-10 w-10 items-center justify-center rounded-[10px] border border-[rgba(26,27,65,.14)] bg-white text-[#1A1B41] no-underline" href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer">
                f
              </a>
            </div>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(26,27,65,.08)] pt-5">
          <p className="m-0 text-[13px] text-[#5b5d77]">© 2026 SearchForge Media. All rights reserved.</p>
          <div className="flex gap-5">
            <Link className="text-[13px] text-[#5b5d77] no-underline" href="/legal/privacy">
              Privacy Policy
            </Link>
            <Link className="text-[13px] text-[#5b5d77] no-underline" href="/legal/terms">
              Terms of Service
            </Link>
            <Link className="text-[13px] text-[#5b5d77] no-underline" href="/legal/cookies">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="font-display mb-3 text-[14px] font-bold">{title}</h3>
      <div className="grid gap-[10px]">
        {links.map((link) => (
          <Link key={link.label} className="text-[13px] text-[#5b5d77] no-underline" href={link.href}>
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
