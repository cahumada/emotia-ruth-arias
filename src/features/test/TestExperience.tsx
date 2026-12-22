"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CookiePreferencesButton } from "@/features/analytics/CookiePreferencesButton";
import { externalLinks } from "@/lib/external-links";
import { testChrome } from "@/features/test/messages";
import {
  answerLetters,
  buildResultCopy,
  scoreAnswers,
  type AnswerLetter,
} from "@/features/test/score-test";
import { testImages } from "@/features/test/test-images";
import { testQuestions, testResults } from "@/features/test/test-content";

type Phase = "intro" | "quiz" | "result";

export function TestExperience() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<Array<AnswerLetter | null>>(() =>
    testQuestions.map(() => null),
  );
  const [copyMessage, setCopyMessage] = useState("");
  const questionTitleRef = useRef<HTMLHeadingElement>(null);
  const resultTitleRef = useRef<HTMLHeadingElement>(null);
  const question = testQuestions[current];
  const outcome = phase === "result" ? scoreAnswers(selected) : null;
  const result = outcome ? testResults[outcome] : null;
  const progress = Math.round((current / testQuestions.length) * 100);

  useEffect(() => {
    if (phase === "intro") {
      return;
    }

    const title = phase === "quiz" ? questionTitleRef.current : resultTitleRef.current;
    title?.focus({ preventScroll: true });
    title?.closest("section")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [phase, current]);

  function choose(letter: AnswerLetter) {
    setSelected((currentAnswers) =>
      currentAnswers.map((answer, index) => (index === current ? letter : answer)),
    );
  }

  function showQuestion(index: number) {
    setCurrent(index);
    setPhase("quiz");
    setCopyMessage("");
  }

  function goNext() {
    if (!selected[current]) {
      return;
    }

    if (current === testQuestions.length - 1) {
      setPhase("result");
      return;
    }

    showQuestion(current + 1);
  }

  async function copyResult() {
    if (!result) {
      return;
    }

    try {
      await navigator.clipboard.writeText(buildResultCopy(result));
      setCopyMessage(testChrome.copied);
    } catch {
      setCopyMessage(testChrome.copyFailed);
    }
  }

  return (
    <>
      <header>
        <div className="wrap">
          <a href={testChrome.siteHref} aria-label={testChrome.brandLabel}>
            <Image
              className="brand"
              src={testImages.brand.src}
              alt={testChrome.brandAlt}
              width={testImages.brand.width}
              height={testImages.brand.height}
              sizes="184px"
            />
            <span className="brand-caption">{testChrome.brandCaption}</span>
          </a>
          <a className="back" href={testChrome.siteHref}>
            {testChrome.back}
          </a>
        </div>
      </header>
      <main>
        <section id="cover" className="screen" hidden={phase !== "intro"}>
          <div className="hero">
            <div className="wrap hero-grid">
              <div>
                <div className="eyebrow">{testChrome.coverEyebrow}</div>
                <h1>{testChrome.title}</h1>
                <p className="lead">{testChrome.lead}</p>
                <button className="btn" id="start" type="button" onClick={() => showQuestion(0)}>
                  {testChrome.start} <span aria-hidden="true">→</span>
                </button>
                <p className="meta">{testChrome.meta}</p>
              </div>
              <figure className="art">
                <Image
                  src={testImages.couple.src}
                  alt={testChrome.heroAlt}
                  width={testImages.couple.width}
                  height={testImages.couple.height}
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 640px) 100vw, 560px"
                />
              </figure>
            </div>
          </div>
          <div className="wrap intro">
            <p className="pull">{testChrome.pull}</p>
            <div className="copy">
              {testChrome.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
        <section
          id="quiz"
          className="screen"
          hidden={phase !== "quiz"}
          aria-label={testChrome.quizLabel}
        >
          <div className="quiz-bg">
            <div className="wrap quiz-grid">
              <aside className="sidebar">
                <div className="eyebrow">{testChrome.sidebarEyebrow}</div>
                <h3>{testChrome.sidebarTitle}</h3>
                <figure className="art">
                  <Image
                    src={testImages.couple.src}
                    alt={testChrome.sidebarAlt}
                    width={testImages.couple.width}
                    height={testImages.couple.height}
                    sizes="(max-width: 640px) 100vw, 240px"
                  />
                </figure>
                {testChrome.sidebarParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </aside>
              <div className="qpanel">
                <div className="progress-label">
                  <span id="counter">
                    {testChrome.questionCounter(current + 1, testQuestions.length)}
                  </span>
                  <span id="pct">{testChrome.percent(progress)}</span>
                </div>
                <div
                  className="steps"
                  id="steps"
                  role="progressbar"
                  aria-label={testChrome.progressLabel}
                  aria-valuemin={0}
                  aria-valuemax={testQuestions.length}
                  aria-valuenow={current}
                >
                  {testQuestions.map((item, index) => (
                    <span
                      key={item.title}
                      className={
                        index < current ? "completed" : index === current ? "current" : undefined
                      }
                    />
                  ))}
                </div>
                <h2 id="qtitle" tabIndex={-1} ref={questionTitleRef}>
                  {question?.title}
                </h2>
                <p className="instruction">{testChrome.instruction}</p>
                <fieldset className="options" id="options" aria-labelledby="qtitle">
                  {question?.options.map((option, index) => {
                    const letter = answerLetters[index];

                    if (!letter) {
                      return null;
                    }

                    return (
                      <label className="option" key={option}>
                        <input
                          type="radio"
                          name="choice"
                          value={letter}
                          checked={selected[current] === letter}
                          onChange={() => choose(letter)}
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </fieldset>
                <div className="quiz-actions">
                  <button
                    id="prev"
                    type="button"
                    className="btn secondary"
                    disabled={current === 0}
                    onClick={() => showQuestion(current - 1)}
                  >
                    {testChrome.previous}
                  </button>
                  <button
                    id="next"
                    type="button"
                    className="btn"
                    disabled={!selected[current]}
                    onClick={goNext}
                  >
                    {current === testQuestions.length - 1
                      ? testChrome.finish
                      : testChrome.next}
                  </button>
                </div>
                <p className="privacy">{testChrome.localNote}</p>
              </div>
            </div>
          </div>
        </section>
        <section
          id="result"
          className="screen"
          hidden={phase !== "result"}
          aria-live="polite"
        >
          <div className="result-head">
            <div className="wrap">
              <div className="eyebrow">{testChrome.resultLabel}</div>
              <h2 id="rtitle" tabIndex={-1} ref={resultTitleRef}>
                {result?.title}
              </h2>
              <p>{result?.paras[0]}</p>
            </div>
          </div>
          <div className="wrap">
            <div className="result-grid">
              <div className="result-body">
                {result?.paras.slice(1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <aside className="question-box">
                <div className="eyebrow">{testChrome.reflectionLead}</div>
                <h3 id="rquestion">{result?.question}</h3>
              </aside>
            </div>
            <div className="deeper">
              <div>
                <div className="eyebrow">{testChrome.offerEyebrow}</div>
                <h3>{testChrome.offerTitle}</h3>
                {testChrome.offerParagraphs.map((paragraph) =>
                  paragraph.startsWith("En la clase") ? (
                    <p key={paragraph}>
                      En la clase <strong>La misma pelea, otra vez</strong>, te propongo mirar una
                      discusión concreta desde otra perspectiva.
                    </p>
                  ) : (
                    <p key={paragraph}>{paragraph}</p>
                  ),
                )}
              </div>
              <div>
                <Image
                  src={testImages.couple.src}
                  alt={testChrome.deeperAlt}
                  width={testImages.couple.width}
                  height={testImages.couple.height}
                  sizes="(max-width: 640px) 100vw, 420px"
                />
                <a
                  className="btn"
                  href={externalLinks.clase}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {testChrome.classCta}
                </a>
              </div>
            </div>
            <div className="result-actions">
              <button
                id="restart"
                type="button"
                className="btn secondary"
                onClick={() => {
                  setSelected(testQuestions.map(() => null));
                  showQuestion(0);
                }}
              >
                {testChrome.restart}
              </button>
              <button
                id="copy"
                type="button"
                className="btn secondary"
                onClick={() => void copyResult()}
              >
                {testChrome.copy}
              </button>
            </div>
            <p className="fineprint" id="copymsg" role="status">
              {copyMessage}
            </p>
          </div>
        </section>
        <div className="wrap">
          <div className="notice">
            <strong>{testChrome.asideLead}</strong> {testChrome.asideBody}
          </div>
        </div>
      </main>
      <footer>
        {testChrome.footer} · <CookiePreferencesButton />
      </footer>
    </>
  );
}
