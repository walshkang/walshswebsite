import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import { trackEvent } from "@/lib/analytics";
import { Link } from "react-router-dom";

export default function ContactCTA() {
  const email = "mailto:walsh.w.kang@gmail.com"; // update if needed
  return (
    <section className="w-full bg-gradient-to-br from-primary/5 via-background to-accent/5 py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <Reveal className="space-y-4" once={false}>
          <h2 className="text-5xl md:text-6xl font-medium">let's work together</h2>
          <p className="text-lg text-foreground/70">
            Open to PM / AI PM roles · NYC / Remote
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button asChild variant="outline" onClick={() => trackEvent("email_click")}> 
              <a href={email}>
                Email me
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link to="/resume">
                View résumé
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


