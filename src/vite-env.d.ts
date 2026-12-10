/// <reference types="vite/client" />

declare module "gsap-trial/SplitText" {
  export class SplitText {
    chars: Element[];
    words: Element[];
    lines: Element[];
    constructor(
      target: string | string[] | Element | Element[] | NodeListOf<Element>,
      vars?: Record<string, unknown>
    );
    revert(): void;
  }
  export default SplitText;
}
