import type { MDXComponents } from "mdx/types";
import { Pre } from "@/components/mdx";
import { AnimatedTerminal } from "@/components/terminal/AnimatedTerminal";

// Required by @next/mdx. `pre` gets a Copy button; `AnimatedTerminal` is usable in any .mdx.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...components, pre: Pre, AnimatedTerminal };
}
