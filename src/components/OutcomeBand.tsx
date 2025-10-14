import Reveal from "@/components/Reveal";
import deloitteLogo from "@/assets/deloitte-logo.png";
import fiservLogo from "@/assets/fiserv-logo.png";
import juliusLogo from "@/assets/julius-logo.png";
import nyuLogo from "@/assets/nyu-logo.png";

export default function OutcomeBand() {
  const logos = [deloitteLogo, fiservLogo, juliusLogo, nyuLogo];
  return (
    <section className="py-12">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 items-center gap-8 sm:gap-12">
          {logos.map((src, i) => (
            <Reveal key={i} delay={i * 100} once={false}>
              <div className="flex justify-center">
                <img
                  src={src}
                  alt="logo"
                  className="h-10 sm:h-12 object-contain grayscale opacity-60 hover:opacity-90 transition-opacity duration-300 dark:opacity-50 dark:hover:opacity-80 dark:invert"
                  loading="lazy"
                />
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={400} once={false}>
          <p className="text-center text-sm text-foreground/60 mt-6">
            Shipped internal tools to 250+ users · Reduced sales cycle ~20%
          </p>
        </Reveal>
      </div>
    </section>
  );
}


