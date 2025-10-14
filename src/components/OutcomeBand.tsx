import Reveal from "@/components/Reveal";
import deloitteLogo from "@/assets/deloitte-logo.png";
import fiservLogo from "@/assets/fiserv-logo.png";
import juliusLogo from "@/assets/julius-logo.png";
import nyuLogo from "@/assets/nyu-logo.png";

export default function OutcomeBand() {
  const logos = [deloitteLogo, fiservLogo, juliusLogo, nyuLogo];
  return (
    <section className="py-10">
      <div className="max-w-5xl mx-auto px-4">
        <Reveal className="grid grid-cols-2 sm:grid-cols-4 items-center gap-6 opacity-80">
          {logos.map((src, i) => (
            <div key={i} className="flex justify-center">
              <img
                src={src}
                alt="logo"
                className="h-8 sm:h-10 object-contain grayscale opacity-70 hover:opacity-100 transition-opacity duration-300"
                loading="lazy"
              />
            </div>
          ))}
        </Reveal>
        <p className="text-center text-sm text-foreground/70 mt-4">
          Shipped internal tools to 250+ users · Reduced sales cycle ~20%
        </p>
      </div>
    </section>
  );
}


