import { describe, expect, it } from "vitest";
import { testChrome } from "@/features/test/messages";

describe("testChrome", () => {
  it("holds the class offer paragraph as structured segments with the class name highlighted", () => {
    expect(testChrome.offerParagraphs[2]).toEqual({
      lead: "En la clase ",
      highlight: "La misma pelea, otra vez",
      rest: ", te propongo mirar una discusión concreta desde otra perspectiva.",
    });
  });
});
