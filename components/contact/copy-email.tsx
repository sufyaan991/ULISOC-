"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

// The address itself is the button: tap to copy, with a mailto fallback when the clipboard is blocked.
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <button type="button" className={copied ? "ce is-done" : "ce"} onClick={copy} aria-label={`Copy ${email}`}>
      <span className="ce-addr">{email}</span>
      <span className="ce-state" aria-live="polite">
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        {copied ? "Copied" : "Copy"}
      </span>
    </button>
  );
}
