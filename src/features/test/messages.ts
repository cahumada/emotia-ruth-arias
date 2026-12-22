export type TestOfferParagraph =
  | { readonly text: string }
  | { readonly lead: string; readonly highlight: string; readonly rest: string };

export const testChrome = {
  siteHref: "/#test",
  brandLabel: "Ir al sitio de Ruth Arias",
  brandAlt: "Lic. Ruth Arias",
  brandCaption: "PSICÓLOGA CLÍNICA",
  back: "← Volver al sitio",
  coverEyebrow: "Test interactivo gratuito · Vínculos",
  title: "¿Qué hacés cuando una discusión empieza a repetirse?",
  lead: "Descubrí cómo solés reaccionar cuando una conversación con alguien importante termina en reclamos, silencios o distancia.",
  start: "Empezar el test",
  meta: "6 preguntas · 2–3 minutos",
  heroAlt: "Una pareja sentada en silencio después de una conversación difícil",
  pull: "A veces discutimos por temas diferentes, pero terminamos sintiéndonos de una manera muy parecida.",
  paragraphs: [
    "Quizás intentás explicar lo que te pasa y sentís que no te escuchan. Tal vez insistís para encontrar una respuesta, preferís alejarte o terminás dejando de lado lo que necesitabas expresar.",
    "Este breve cuestionario te invita a observar qué solés hacer cuando aparece tensión en un vínculo importante.",
    "No hay respuestas correctas o incorrectas. Elegí la opción que más se acerque a tu experiencia habitual.",
  ],
  quizLabel: "Cuestionario",
  progressLabel: "Avance del cuestionario",
  questionCounter: (position: number, total: number) => `Pregunta ${position} de ${total}`,
  percent: (value: number) => `${value} %`,
  sidebarEyebrow: "Colección Vínculos",
  sidebarTitle: "Cuando una discusión se repite.",
  sidebarAlt: "",
  sidebarParagraphs: [
    "No hay respuestas correctas o incorrectas.",
    "Elegí la opción que más se acerque a tu experiencia habitual.",
  ],
  instruction: "Elegí una opción para continuar.",
  previous: "← Anterior",
  next: "Siguiente →",
  finish: "Ver mi devolución →",
  localNote: "Tus respuestas se procesan solo en este navegador y no se envían a un servidor.",
  resultLabel: "Tu devolución orientativa",
  reflectionLead: "Una pregunta para seguir explorando",
  offerEyebrow: "Para seguir profundizando",
  offerTitle: "Reconocer tu reacción es un comienzo. ¿Pero qué pasa después?",
  offerParagraphs: [
    {
      text: "En una discusión no solamente importa lo que hacemos individualmente. También influye cómo interpreta y responde la otra persona, y qué sucede cuando esas reacciones empiezan a enlazarse.",
    },
    {
      text: "Por eso, a veces cambiamos de tema, intentamos explicarnos mejor o prometemos no volver a discutir, pero terminamos encontrándonos con una secuencia muy parecida.",
    },
    {
      lead: "En la clase ",
      highlight: "La misma pelea, otra vez",
      rest: ", te propongo mirar una discusión concreta desde otra perspectiva.",
    },
    {
      text: "A través de una explicación psicoeducativa y un ejercicio guiado, vas a poder explorar qué desencadena el intercambio, qué emociones aparecen y cómo algunas respuestas pueden contribuir a que una situación se repita.",
    },
  ] as const satisfies readonly TestOfferParagraph[],
  deeperAlt: "Una pareja tras un desacuerdo",
  classCta: "Conocé la clase →",
  restart: "Volver a comenzar",
  copy: "Copiar mi devolución",
  copied: "Devolución copiada.",
  copyFailed:
    "Tu navegador no permite copiar automáticamente. Podés seleccionar el texto de arriba.",
  asideLead: "Sobre este recurso.",
  asideBody:
    "Es una herramienta psicoeducativa de autorreflexión, no un test psicológico validado. No determina estilos de apego, diagnósticos ni la calidad o seguridad de una relación. En situaciones de violencia, coerción, intimidación o control, la prioridad es tu protección y seguridad; no corresponde interpretarlas como un ciclo de responsabilidad compartida.",
  footer: "Lic. Ruth Arias · Psicóloga Clínica · Emotia® | Colección Vínculos",
} as const;
