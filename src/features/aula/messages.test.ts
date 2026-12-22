import { describe, expect, it } from "vitest";
import { aulaChrome } from "@/features/aula/messages";

describe("aulaChrome", () => {
  it("holds the video text as structured segments with the notes tab highlighted", () => {
    expect(aulaChrome.videoText).toEqual({
      lead: "Las tres pausas reflexivas ya están integradas en tu video. Cuando llegue cada una, podés escribir en ",
      highlight: "Mis notas",
      rest: " o trabajar en el cuadernillo descargable.",
    });
  });
});
