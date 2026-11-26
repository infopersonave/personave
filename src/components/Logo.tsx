import logo from "@/assets/personna-logo-selected.png.asset.json";
import icon from "@/assets/personna-icon-selected.png.asset.json";

export function Logo({ className = "", variant = "full" }: { className?: string; variant?: "full" | "icon" }) {
  if (variant === "icon") {
    return <img src={icon.url} alt="Personna" className={`h-10 w-10 object-contain ${className}`} />;
  }
  return (
    <a href="/" aria-label="Personna, inicio" className={`inline-flex shrink-0 items-center ${className}`}>
      <img src={logo.url} alt="Personna" width={695} height={199} className="h-auto w-24 sm:w-40 md:w-48 object-contain" />
    </a>
  );
}
