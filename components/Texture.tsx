/**
 * The design's pixel-dot texture, laid behind a panel's content.
 * Purely decorative: hidden from assistive tech and from the pointer.
 * The opacity is scaled down in the dark theme through --texture-opacity.
 */
export function Texture({
  src,
  opacity = 1,
  mobile = false,
  className = "",
}: {
  src: string;
  opacity?: number;
  /** Also show below the md breakpoint. Off by default: on narrow, tall
   *  panels the image is scaled up until its dots crowd the text. */
  mobile?: boolean;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`pointer-events-none absolute inset-0 size-full max-w-none select-none object-cover ${mobile ? "" : "hidden md:block"} ${className}`}
      style={{ opacity: `calc(var(--texture-opacity) * ${opacity})` }}
    />
  );
}

/** One texture per card, reused in order. */
export const cardTextures = [
  "/textures/card-1.png",
  "/textures/card-2.png",
  "/textures/card-3.png",
  "/textures/card-4.png",
  "/textures/card-5.png",
  "/textures/card-6.png",
];
