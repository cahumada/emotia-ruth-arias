import { externalLinks } from "@/lib/external-links";
import { DesignImage } from "@/features/home/DesignImage";
import { HomeButton } from "@/features/home/HomeButton";
import { homeImages } from "@/features/home/home-images";
import { homeIds } from "@/features/home/home-ids";
import {
  homeAbout,
  homeFaq,
  homeProjects,
  homeReflections,
  homeResources,
} from "@/features/home/messages";

const resourceImages = [
  homeImages.ebookEntre,
  homeImages.guiaCuidar,
  homeImages.diarioHagoTerapia,
] as const;

const resourceLinks = [
  externalLinks.ebookEntre,
  externalLinks.guiaCuidar,
  externalLinks.hagoTerapia,
] as const;

export function HomeRest() {
  return (
    <>
      <section className="reflections" id={homeIds.reflexiones}>
        <div className="wrap">
          <div className="reflection-head">
            <div>
              <div className="eyebrow">{homeReflections.eyebrow}</div>
              <h2>{homeReflections.title}</h2>
            </div>
            <p>{homeReflections.intro}</p>
          </div>
          <div className="editorial-grid">
            <article className="editorial-feature">
              <div className="feature-image">
                <DesignImage
                  alt={homeReflections.classAlt}
                  height={homeImages.claseCouple.height}
                  src={homeImages.claseCouple.src}
                  width={homeImages.claseCouple.width}
                />
              </div>
              <div className="feature-copy">
                <div className="eyebrow">{homeReflections.classEyebrow}</div>
                <h3>{homeReflections.classTitle}</h3>
                <p>{homeReflections.classBody}</p>
                <HomeButton href={externalLinks.clase} opensInNewTab>
                  {homeReflections.classCta}
                </HomeButton>
              </div>
            </article>
            <div className="editorial-side">
              <article className="editorial-article">
                <div className="eyebrow">{homeReflections.articleEyebrow}</div>
                <h3>{homeReflections.articleTitle}</h3>
                <p>{homeReflections.articleBody}</p>
                <details>
                  <summary>{homeReflections.articleSummary}</summary>
                  <p>{homeReflections.articleDetail}</p>
                </details>
              </article>
            </div>
          </div>
        </div>
      </section>
      <section className="resources" id={homeIds.recursos}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">{homeResources.eyebrow}</div>
              <h2>{homeResources.title}</h2>
              <p>{homeResources.intro}</p>
            </div>
            <HomeButton
              className="secondary"
              href={externalLinks.ebook}
              opensInNewTab
            >
              {homeResources.editorialCta}
            </HomeButton>
          </div>
          <div className="resource-grid">
            {homeResources.items.map((item, index) => {
              const image = resourceImages[index];
              return (
                <article className="resource-item" key={item.title}>
                  <div className="resource-img">
                    <div className="book-cutout">
                      <DesignImage
                        alt={item.alt}
                        height={image.height}
                        src={image.src}
                        width={image.width}
                      />
                    </div>
                  </div>
                  <div className="resource-info">
                    <div className="eyebrow">{item.eyebrow}</div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                    <a
                      className="textlink"
                      href={resourceLinks[index]}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {item.cta}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section about" id={homeIds.sobreMi}>
        <div className="wrap about-grid">
          <figure className="about-photo">
            <DesignImage
              alt={homeAbout.imageAlt}
              height={homeImages.aboutRuth.height}
              src={homeImages.aboutRuth.src}
              width={homeImages.aboutRuth.width}
            />
          </figure>
          <div>
            <div className="eyebrow">{homeAbout.eyebrow}</div>
            <h2>
              {homeAbout.titleLead}
              <br />
              {homeAbout.titleRest}
            </h2>
            {homeAbout.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div aria-label={homeAbout.credentialsLabel} className="credentials">
              {homeAbout.credentials.map((credential) => (
                <div key={credential}>{credential}</div>
              ))}
            </div>
            <a
              className="textlink"
              href={externalLinks.linkedin}
              rel="noopener noreferrer"
              target="_blank"
            >
              {homeAbout.linkedin}
            </a>
          </div>
        </div>
      </section>
      <section className="projects" id={homeIds.proyectos}>
        <div className="wrap projects-grid">
          <div className="intro projects-intro">
            <div className="eyebrow">{homeProjects.eyebrow}</div>
            <h2>{homeProjects.title}</h2>
            <p>{homeProjects.intro}</p>
          </div>
          <div className="project-portfolio">
            <article className="project-feature">
              <div className="project-brand">
                <DesignImage
                  alt={homeProjects.appAlt}
                  height={homeImages.emotiaIsotipo.height}
                  src={homeImages.emotiaIsotipo.src}
                  width={homeImages.emotiaIsotipo.width}
                />
              </div>
              <div className="project-feature-content">
                <div className="eyebrow">{homeProjects.appEyebrow}</div>
                <h3>{homeProjects.appTitle}</h3>
                <p>{homeProjects.appBody}</p>
                <HomeButton
                  className="project-cta"
                  href={externalLinks.emotiaApp}
                  opensInNewTab
                >
                  {homeProjects.appCta} <span aria-hidden="true">→</span>
                </HomeButton>
              </div>
            </article>
            <div className="project-side">
              <article className="project-trama">
                <div className="eyebrow">{homeProjects.tramaEyebrow}</div>
                <h3>{homeProjects.tramaTitle}</h3>
                <p>{homeProjects.tramaBody}</p>
              </article>
              <article className="project-hago">
                <div className="eyebrow">{homeProjects.hagoEyebrow}</div>
                <h3>{homeProjects.hagoTitle}</h3>
                <p>{homeProjects.hagoBody}</p>
              </article>
            </div>
          </div>
        </div>
      </section>
      <section className="section faq" id={homeIds.preguntas}>
        <div className="wrap faq-grid">
          <div>
            <div className="eyebrow">{homeFaq.eyebrow}</div>
            <h2>{homeFaq.title}</h2>
            <p>{homeFaq.intro}</p>
          </div>
          <div>
            {homeFaq.items.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
