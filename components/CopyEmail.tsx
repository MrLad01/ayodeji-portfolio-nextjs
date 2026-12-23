"use client";

import { useRef, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLElement>(null);

  function selectText() {
    if (!ref.current) return;
    const range = document.createRange();
    range.selectNodeContents(ref.current);
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      selectText();
    }
  }

  return (
    <div className="mail">
      <code ref={ref}>{email}</code>
      <button className="btn primary mag" type="button" aria-live="polite" onClick={copy}>
        {copied ? "Copied" : "Copy email"}
      </button>
    </div>
  );
}
