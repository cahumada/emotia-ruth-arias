"use client";

import { useRef, useState } from "react";
import { NewsletterForm } from "./NewsletterForm";
import { newsletterMessages } from "./messages";

type NewsletterDialogProps = {
  triggerLabel: string;
};

export function NewsletterDialog({ triggerLabel }: NewsletterDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [openCount, setOpenCount] = useState(0);

  function openDialog() {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      setOpenCount((count) => count + 1);
      dialog.showModal();
    }
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  function handleClose() {
    triggerRef.current?.focus();
  }

  return (
    <>
      <button ref={triggerRef} type="button" onClick={openDialog}>
        {triggerLabel}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby="newsletter-dialog-title"
        className="news-dialog"
        onClose={handleClose}
      >
        <div className="news-dialog-head">
          <div>
            <p className="eyebrow">{newsletterMessages.eyebrow}</p>
            <h2 id="newsletter-dialog-title">{newsletterMessages.title}</h2>
          </div>
          <button className="news-dialog-close" type="button" onClick={closeDialog}>
            {newsletterMessages.close}
          </button>
        </div>
        <p className="news-dialog-intro">{newsletterMessages.intro}</p>
        <NewsletterForm key={openCount} />
      </dialog>
    </>
  );
}
