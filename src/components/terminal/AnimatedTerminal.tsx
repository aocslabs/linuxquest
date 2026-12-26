"use client";

import Terminal from "@nitric/react-animated-term";
import "@nitric/react-animated-term/css/styles.css";
import { Card, CardContent } from "@/components/ui/card";

// Auto-playing, non-interactive terminal demo. `lines` is a friendly command+output list;
// we map it to the lib's line array (one entry per command, one per output line).
export type TermStep = { cmd: string; output?: string | string[] };

type Props =
  | { lines: TermStep[]; command?: never; output?: never }
  // Some lessons use a singular command/output shape: normalize it here
  | { lines?: never; command: string; output?: string };

export function AnimatedTerminal(props: Props) {
  const lines: TermStep[] = props.lines ?? [{ cmd: props.command, output: props.output }];
  const termLines = lines.flatMap((s) => {
    const command = { text: s.cmd, cmd: true, color: "green" };
    const out =
      s.output == null || s.output === ""
        ? []
        : (Array.isArray(s.output) ? s.output : s.output.split("\n")).map((t) => ({
            text: t,
            cmd: false,
          }));
    return [command, ...out];
  });
  // Rough height from line count so long output (ls -la) isn't clipped; tune if needed.
  const height = Math.max(180, termLines.length * 22 + 40);

  return (
    <Card className="my-4 border-2 border-black bg-black shadow-[4px_4px_0_0_#000]">
      <CardContent className="p-0">
        <Terminal lines={termLines} interval={80} white height={height} replay />
      </CardContent>
    </Card>
  );
}
