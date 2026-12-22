import { CookiePreferencesButton } from "@/features/analytics/CookiePreferencesButton";
import { externalLinks } from "@/lib/external-links";
import { DesignImage } from "@/features/home/DesignImage";
import { homeImages } from "@/features/home/home-images";
import { homeIds } from "@/features/home/home-ids";
import { homeChrome, homeFooter } from "@/features/home/messages";
import { NewsletterDialog } from "@/features/newsletter";

const socialLinks = [
  { href: externalLinks.instagram, name: homeFooter.instagram },
  { href: externalLinks.linkedin, name: homeFooter.linkedin },
  { href: externalLinks.tiktok, name: homeFooter.tiktok },
  { href: externalLinks.youtube, name: homeFooter.youtube },
] as const;

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <a className="wordmark" href={`#${homeIds.inicio}`}>
            <DesignImage
              alt={homeChrome.brandAlt}
              className="brand-signature"
              height={homeImages.brandSignature.height}
              src={homeImages.brandSignature.src}
              width={homeImages.brandSignature.width}
            />
            <span>{homeFooter.roleLine}</span>
          </a>
          <div className="social">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {link.name}
              </a>
            ))}
            <NewsletterDialog triggerLabel={homeFooter.news} />
            <CookiePreferencesButton />
          </div>
        </div>
        <div className="footer-bottom">
          <span>{homeFooter.copyright}</span>
          <span>{homeFooter.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
