// The package's "types" points at dist/index.d.ts which doesn't exist; the real types
// live in dist/lib/*. Bridge the bare specifier to them.
declare module "react-quiz-component" {
  import type { QuizProps } from "react-quiz-component/dist/lib/types";
  const Quiz: (props: QuizProps) => import("react").ReactElement | null;
  export default Quiz;
}
