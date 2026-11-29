import Link from "next/link";

// "ibrahim gamal", linking home. Used in the header and the open mobile menu.
export function Signature() {
  return (
    <Link
      href="/"
      // Thin same-colour stroke (0.6px at 40px) thickens the script a touch:
      // browsers draw it lighter than Figma, and Sacramento has one weight.
      // 30px at 390px wide (Figma), down to 26px on the narrowest phones
      // so it never touches the Resume pill.
      className="font-signature text-[clamp(1.625rem,7.7vw,1.875rem)] leading-[44px] text-ink [-webkit-text-stroke:0.015em_currentColor] md:text-[40px] md:leading-[58px]"
    >
      ibrahim gamal
    </Link>
  );
}
