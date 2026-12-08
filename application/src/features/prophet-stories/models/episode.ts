import type { Step } from "./step";

export type Episode = {
  title: string;
  hook: string;
  steps: Step[];
};
