/// <reference types="vite/client" />

declare module "*?raw" {
  const content: string;
  export default content;
}

declare module "*.md" {
  const attributes: Record<string, unknown>;
  const html: string;
  export { attributes, html };
}
