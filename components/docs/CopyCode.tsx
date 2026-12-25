"use client";

import { useEffect, useState } from "react";

/** Makes the server-rendered "Copy" buttons on code blocks work. */
export default function CopyCode() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function onClick(e: MouseEvent) {
      const button = (e.target as HTMLElement).closest<HTMLButtonElement>(".code > .copy");
      const code = button?.parentElement?.querySelector("code")?.textContent;
      if (!button || !code) return;
      let label = "Copied";
      try {
        await navigator.clipboard.writeText(code.replace(/\n$/, ""));
      } catch {
        label = "Failed";
      }
      button.textContent = label;
      setMessage(label);
      setTimeout(() => {
        button.textContent = "Copy";
        setMessage("");
      }, 2000);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return <span className="sr-only" role="status">{message}</span>;
}
