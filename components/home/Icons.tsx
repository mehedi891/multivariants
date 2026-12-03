import type { Tool } from "./data";

/** The icon sprite used across the homepage: `<Icon id="i-star" />` etc. */
export function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <symbol id="i-star" viewBox="0 0 24 24">
          <path fill="currentColor" d="m12 1.8 3.1 6.5 7.1 1-5.2 4.9 1.3 7L12 17.8l-6.3 3.4 1.3-7-5.2-4.9 7.1-1z" />
        </symbol>
        <symbol id="i-stars" viewBox="0 0 128 24">
          <use href="#i-star" width="24" height="24" />
          <use href="#i-star" x="26" width="24" height="24" />
          <use href="#i-star" x="52" width="24" height="24" />
          <use href="#i-star" x="78" width="24" height="24" />
          <use href="#i-star" x="104" width="24" height="24" />
        </symbol>
        <symbol id="i-check" viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" d="m5 12.5 4.5 4.5L19 7" />
        </symbol>
        <symbol id="i-x" viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" d="M7 7l10 10M17 7 7 17" />
        </symbol>
        <symbol id="i-lock" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </g>
        </symbol>
        <symbol id="i-ext" viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M9 7h8v8" />
        </symbol>
        <symbol id="i-up" viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" d="M12 16V4M7 9l5-5 5 5M5 20h14" />
        </symbol>
        <symbol id="i-rest" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" />
            <path d="m9 12 2 2 4-4" />
          </g>
        </symbol>
        <symbol id="i-disc" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12V4h8l10 10-8 8L3 12Z" />
            <circle cx="7.5" cy="8.5" r="1.3" />
          </g>
        </symbol>
        <symbol id="i-opt" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
            <circle cx="16" cy="7" r="2" />
            <circle cx="10" cy="17" r="2" />
          </g>
        </symbol>
        <symbol id="i-bulk" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </g>
        </symbol>
        <symbol id="i-shopify" viewBox="0 0 24 24">
          <path fill="#95BF47" d="M15.3 3.5c-.1 0-.2 0-.3.1l-.6.2C14 2.6 13.3 2 12.4 2 10.3 2 9.3 4.6 9 6l-1.8.6c-.6.2-.6.2-.7.7L5 19.2 16.2 21.3 22 20 19.7 4.4c0-.1-.1-.2-.3-.2l-2-.2-1.4-1.4c-.2-.1-.5 0-.7.9Zm-2.1.7-1.9.6c.4-1.4 1.1-2.1 1.6-2.3.2.4.3 1 .3 1.7Zm-1.1-1.5c.2 0 .3 0 .5.2-.8.4-1.6 1.3-2 3.2l-1.5.5c.4-1.4 1.4-3.9 3-3.9Z" />
          <path fill="#5E8E3E" d="M19.4 4.2 17.4 4 16 2.6l-.4 18.7L22 20 19.7 4.4c0-.1-.2-.2-.3-.2Z" />
          <path fill="#FFF" d="m12.8 8.4-.8 2.3s-.7-.4-1.5-.4c-1.2 0-1.3.8-1.3 1 0 1 2.7 1.5 2.7 3.9 0 1.9-1.2 3.1-2.8 3.1-1.9 0-2.9-1.2-2.9-1.2l.5-1.7s1 .9 1.9.9c.6 0 .8-.5.8-.8 0-1.3-2.2-1.4-2.2-3.6 0-1.8 1.3-3.6 4-3.6 1 0 1.6.1 1.6.1Z" />
        </symbol>
        <symbol id="i-bfs" viewBox="0 0 16 14">
          <path d="m13 0-1 5-4 9 8-9.5L13 0ZM3 0l1 5 4 9-8-9.5L3 0Z" fill="#1495CC" />
          <path d="m3 0 1 5 4 9 4-9 1-5H3Z" fill="#58B7DF" />
          <path d="M8 14 4 5l-4-.5L8 14ZM8 14l4-9 4-.5L8 14Z" fill="#035F86" />
          <path d="M8 5.5 4 5l4 9 4-9-4 .5Z" fill="#1495CC" />
          <path d="m4 5 4-5 4 5-4.001.5L4 5Z" fill="#A9DEF4" />
          <path d="M4 5 3 0h5L4 5ZM12 5l1-5H8l4 5Z" fill="#58B7DF" />
          <path d="M4 5 3 0 0 4.5 4 5ZM12 5l1-5 3 4.5-4 .5Z" fill="#1495CC" />
        </symbol>
      </defs>
    </svg>
  );
}

/** One icon from the sprite. Decorative unless `label` is given. */
export function Icon({
  id,
  className,
  label,
}: {
  id: string;
  className?: string;
  label?: string;
}) {
  return (
    <svg className={className} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      <use href={`#${id}`} />
    </svg>
  );
}

/** Five gold stars. */
export function Stars({ label }: { label: string }) {
  return <Icon id="i-stars" className="stars" label={label} />;
}

/** The "Built for Shopify" diamond. */
export function Bfs() {
  return <Icon id="i-bfs" className="bfs" />;
}

/** The icon for each of the four tools. */
export const TOOL_ICON: Record<Tool, string> = {
  rest: "i-rest",
  disc: "i-disc",
  opt: "i-opt",
  bulk: "i-bulk",
};
