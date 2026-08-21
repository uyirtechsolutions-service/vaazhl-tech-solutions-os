'use client';

/**
 * Reusable Vaazhl Tech logo.
 *
 * The logo is two triangles:
 *   — Big  outer triangle  → always dark   (#191A23)
 *   — Small inner triangle → always green  (#B9FF66)
 *
 * Usage:
 *   <Logo size={40} />
 *   <Logo size={24} className="my-class" />
 *   <Logo size={40} onDark aria-hidden="true" />
 *   ...props are spread onto the <svg> element.
 */
export default function Logo({
  size = 40,
  className = '',
  onDark = false,
  ariaLabel = 'Vaazhl Tech',
  ...props
}) {
  // 40 × 28 is the canonical aspect ratio of the mark
  const width = size;
  const height = size * (28 / 40);

  if (onDark) {
    // Square canvas with a light rounded backdrop so the black+green
    // mark is always legible on dark surfaces.
    const canvas = size * 1.4; // extra padding around the mark
    return (
      <svg
        className={className}
        width={canvas}
        height={canvas}
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label={ariaLabel}
        {...props}
      >
        <rect x="4" y="4" width="48" height="48" rx="12" fill="#F3F3F3" />
        {/* Outer triangle — dark */}
        <polygon points="28,10 52,46 4,46" fill="#191A23" />
        {/* Inner triangle — green */}
        <polygon points="28,42 21,33 35,33" fill="#B9FF66" />
      </svg>
    );
  }

  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 40 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={ariaLabel}
      {...props}
    >
      {/* Big outer triangle — dark */}
      <polygon points="20,1 39,27 1,27" fill="#191A23" />
      {/* Small inner triangle — green */}
      <polygon points="20,24 13,15 27,15" fill="#B9FF66" />
    </svg>
  );
}
