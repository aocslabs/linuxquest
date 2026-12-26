"use client";

import { useRef, useState } from "react";

// Code block wrapper with a Copy button. Used as the MDX `pre` override.
export function Pre(props: React.ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  function copy() {
    const text = ref.current?.innerText ?? "";
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    });
  }

  return (
    <div className="relative my-3">
      <button
        onClick={copy}
        className="absolute right-2 top-2 rounded border-2 border-black bg-secondary px-2 py-0.5 text-xs font-bold shadow-[2px_2px_0_0_#000]"
      >
        {copied ? "Tersalin" : "Copy"}
      </button>
      <pre
        ref={ref}
        className="overflow-x-auto rounded border-2 border-black bg-[#0d1117] p-4 text-sm text-white"
        {...props}
      />
    </div>
  );
}
