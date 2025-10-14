import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import { trackEvent } from "@/lib/analytics";

export default function ContactCTA() {
  const email = "mailto:hello@walshkang.com"; // update if needed
  const calendly = "https://calendly.com/"; // optional
  return (
    <section className="py-16">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <Reveal className="space-y-4" once={false}>
          <h2 className="text-4xl md:text-5xl font-medium">let's work together</h2>
          <p className="text-lg text-foreground/70">
            Open to PM / AI PM roles · NYC / Remote
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button asChild onClick={() => trackEvent("email_click")}> 
              <a href={email}>
                Email me
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="/Walsh-Kang-Resume.pdf" target="_blank" rel="noopener noreferrer">
                View résumé
              </a>
            </Button>
            <Button asChild variant="ghost">
              <a href={calendly} target="_blank" rel="noopener noreferrer">
                Book time
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


