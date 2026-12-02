"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/Icons";

const EMAIL = "hello@mignonia.com";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  const copy = useCallback(async () => {
    let didCopy = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      try {
        const field = document.createElement("textarea");
        field.value = EMAIL;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.top = "-9999px";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        didCopy = document.execCommand("copy");
        document.body.removeChild(field);
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy) return;

    setCopied(true);
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopied(false), 2200);
  }, []);

  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <button
        type="button"
        className={`copy-button ${copied ? "is-copied" : ""}`}
        onClick={copy}
        aria-label={
          copied
            ? "Email address copied to clipboard"
            : `Copy email address ${EMAIL}`
        }
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
        <span aria-hidden="true">{copied ? "Copied" : "Copy email"}</span>
      </button>
      <span className="visually-hidden" role="status" aria-live="polite">
        {copied ? "Email address copied to clipboard." : ""}
      </span>
    </span>
  );
}
