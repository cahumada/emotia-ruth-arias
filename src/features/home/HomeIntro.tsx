import { externalLinks } from "@/lib/external-links";
import { DesignImage } from "@/features/home/DesignImage";
import { HomeButton } from "@/features/home/HomeButton";
import { homeImages } from "@/features/home/home-images";
import { homeIds } from "@/features/home/home-ids";
import { homeApproach, homeHero, homeTherapy } from "@/features/home/messages";

export function HomeIntro() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">{homeHero.eyebrow}</div>
              <h1>
                <span>{homeHero.titleLead}</span> <em>{homeHero.titleEmphasis}</em>
              </h1>
              <p className="position">{homeHero.position}</p>
              <p>{homeHero.body}</p>
              <div className="hero-actions">
                <HomeButton href={externalLinks.booking} opensInNewTab>
                  {homeHero.book}
                </HomeButton>
                <a className="textlink" href={`#${homeIds.terapia}`}>
                  {homeHero.therapyLink}
                </a>
              </div>
              <p className="hero-meta">{homeHero.meta}</p>
            </div>
            <figure className="hero-photo">
              <DesignImage
                alt={homeHero.heroAlt}
                height={homeImages.heroPortrait.height}
                priority
                src={homeImages.heroPortrait.src}
                width={homeImages.heroPortrait.width}
              />
            </figure>
          </div>
          <div className="credential-band">
            {homeHero.credentials.map((credential) => (
              <div className="credential" key={credential.value}>
                <strong>{credential.value}</strong>
                <span>{credential.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section approach" id={homeIds.enfoque}>
        <div className="container approach-grid">
          <div>
            <p className="eyebrow">{homeApproach.eyebrow}</p>
            <h2>{homeApproach.title}</h2>
            <p className="approach-lead">{homeApproach.lead}</p>
            <p>{homeApproach.history}</p>
          </div>
          <div className="approach-panel">
            {homeApproach.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="section therapy" id={homeIds.terapia}>
        <div className="container">
          <div className="therapy-grid">
            <div>
              <p className="eyebrow">{homeTherapy.eyebrow}</p>
              <h2>{homeTherapy.title}</h2>
              {homeTherapy.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <h3>{homeTherapy.howTitle}</h3>
              {homeTherapy.howParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="clinical-note">
                <strong>{homeTherapy.noteLead}</strong>
                {homeTherapy.noteBody}
              </p>
              <div className="actions">
                <HomeButton href={externalLinks.booking} opensInNewTab>
                  {homeTherapy.book}
                </HomeButton>
                <a className="subtle-link" href={`#${homeIds.preguntas}`}>
                  {homeTherapy.frame}
                </a>
              </div>
            </div>
            <figure className="therapy-image">
              <DesignImage
                alt={homeTherapy.imageAlt}
                height={homeImages.therapy.height}
                src={homeImages.therapy.src}
                width={homeImages.therapy.width}
              />
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
