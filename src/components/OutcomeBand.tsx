import deloitteLogo from "@/assets/deloitte-logo.png";
import fiservLogo from "@/assets/fiserv-logo.png";
import juliusLogo from "@/assets/julius-logo.png";
import nyuLogo from "@/assets/nyu-logo.png";

const logos = [
  { src: deloitteLogo, alt: "Deloitte" },
  { src: fiservLogo, alt: "Fiserv" },
  { src: juliusLogo, alt: "Julius Education" },
  { src: nyuLogo, alt: "NYU Stern" },
];

export default function OutcomeBand() {
  // Duplicate logos for seamless loop
  const allLogos = [...logos, ...logos];
  return (
    <section className="py-8 overflow-hidden w-full" aria-label="Featured companies and institutions">
      <div
        className="flex gap-16 items-center w-max animate-marquee hover:[animation-play-state:paused]"
      >
        {allLogos.map((logo, i) => (
          <img
            key={i}
            src={logo.src}
            alt={i < logos.length ? logo.alt : ""}
            aria-hidden={i >= logos.length}
            className="h-12 sm:h-14 object-contain grayscale opacity-60 hover:opacity-90 transition-opacity duration-300 dark:opacity-50 dark:hover:opacity-80 dark:invert flex-shrink-0"
            loading="lazy"
          />
        ))}
      </div>
    </section>
  );
}


