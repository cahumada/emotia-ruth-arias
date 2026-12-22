import Link from "next/link";
import { externalLinks } from "@/lib/external-links";
import { DesignImage } from "@/features/home/DesignImage";
import { HomeButton } from "@/features/home/HomeButton";
import { homeImages } from "@/features/home/home-images";
import { homeIds } from "@/features/home/home-ids";
import { homeApproach, homeHero, homeTestPromo, homeTherapy } from "@/features/home/messages";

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
      <section className="therapy" id={homeIds.terapia}>
        <div className="wrap">
          <div className="therapy-head">
            <div>
              <div className="eyebrow">{homeTherapy.eyebrow}</div>
              <h2>{homeTherapy.title}</h2>
            </div>
            <p>{homeTherapy.intro}</p>
          </div>
          <div className="therapy-grid">
            <div className="therapy-process">
              <p className="therapy-lead">{homeTherapy.lead}</p>
              {homeTherapy.steps.map((step) => (
                <article className="process-step" key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
            <div className="therapy-practical">
              <figure className="therapy-photo">
                <DesignImage
                  alt={homeTherapy.imageAlt}
                  height={homeImages.therapyRoom.height}
                  src={homeImages.therapyRoom.src}
                  width={homeImages.therapyRoom.width}
                />
              </figure>
              <aside className="session">
                <h3>{homeTherapy.sessionTitle}</h3>
                <dl>
                  {homeTherapy.sessionDetails.map((detail) => (
                    <div key={detail.term}>
                      <dt>{detail.term}</dt>
                      <dd>{detail.detail}</dd>
                    </div>
                  ))}
                </dl>
                <p>{homeTherapy.sessionNote}</p>
              </aside>
            </div>
          </div>
          <div className="agenda-panel" id={homeIds.agenda}>
            <div>
              <h3>{homeTherapy.agendaTitle}</h3>
              <p>{homeTherapy.agendaBody}</p>
            </div>
            <HomeButton href={externalLinks.booking} opensInNewTab>
              {homeTherapy.book}
            </HomeButton>
          </div>
        </div>
      </section>
      <section className="approach" id={homeIds.enfoque}>
        <div className="wrap approach-grid">
          <div className="approach-intro">
            <div className="eyebrow">{homeApproach.eyebrow}</div>
            <h2>{homeApproach.title}</h2>
            <p>{homeApproach.intro}</p>
          </div>
          <div className="approach-list">
            {homeApproach.pillars.map((pillar) => (
              <article key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </article>
            ))}
          </div>
          <div className="approach-note">{homeApproach.note}</div>
        </div>
      </section>
      <section className="free-test" id={homeIds.test}>
        <div className="wrap test-grid">
          <div>
            <div className="eyebrow">{homeTestPromo.eyebrow}</div>
            <h2>{homeTestPromo.title}</h2>
            <p>{homeTestPromo.body}</p>
            <Link className="btn" href="/test">
              {homeTestPromo.cta}
            </Link>
          </div>
          <div className="test-prompt">
            <strong>{homeTestPromo.number}</strong>
            <h3>{homeTestPromo.prompt}</h3>
            <p>{homeTestPromo.note}</p>
          </div>
        </div>
      </section>
    </>
  );
}
