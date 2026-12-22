import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ErrorPage from "@/app/error";
import GlobalError from "@/app/global-error";
import { errorBoundaryMessages } from "@/lib/error-messages";

describe("error boundary copy", () => {
  it("renders the shared message module from both error boundaries", () => {
    const errorMarkup = renderToStaticMarkup(
      createElement(ErrorPage, { error: new Error("failed"), retry: () => undefined }),
    );
    const globalErrorMarkup = renderToStaticMarkup(
      createElement(GlobalError, { error: new Error("failed"), retry: () => undefined }),
    );

    for (const markup of [errorMarkup, globalErrorMarkup]) {
      expect(markup).toContain(`<h1>${errorBoundaryMessages.title}</h1>`);
      expect(markup).toContain(`<p>${errorBoundaryMessages.description}</p>`);
      expect(markup).toContain(errorBoundaryMessages.retry);
    }
  });
});
