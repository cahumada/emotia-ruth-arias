"use client";

import { useEffect } from "react";
import { errorBoundaryMessages } from "@/lib/error-messages";
import { reportUnexpectedError } from "@/lib/report-unexpected-error";
import { siteConfig } from "@/lib/site-config";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    const errorName = error instanceof Error ? error.name : "UnknownError";

    // A failed report must not replace the boundary that is already showing.
    void reportUnexpectedError(errorName).catch(() => undefined);
  }, [error]);

  return (
    <html lang={siteConfig.locale}>
      <body>
        <main>
          <h1>{errorBoundaryMessages.title}</h1>
          <p>{errorBoundaryMessages.description}</p>
          <button type="button" onClick={() => retry()}>
            {errorBoundaryMessages.retry}
          </button>
        </main>
      </body>
    </html>
  );
}
