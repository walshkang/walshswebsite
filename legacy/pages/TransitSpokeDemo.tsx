import PageLayout from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { useEffect, useRef, useState } from "react";
import { Maximize2, Minimize2 } from "lucide-react";

const TransitSpokeDemo = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [overlayFullscreen, setOverlayFullscreen] = useState(false);
  const [nativeFullscreen, setNativeFullscreen] = useState(false);

  useEffect(() => {
    const onFsChange = () => {
      setNativeFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", overlayFullscreen);
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [overlayFullscreen]);

  const enterFullscreen = async () => {
    const el = containerRef.current;
    if (el && (el as any).requestFullscreen) {
      try {
        await (el as any).requestFullscreen();
        return;
      } catch {
        // fall through to overlay
      }
    }
    setOverlayFullscreen(true);
  };

  const exitFullscreen = async () => {
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // ignore
      }
    }
    setOverlayFullscreen(false);
  };

  const isAnyFullscreen = overlayFullscreen || nativeFullscreen;

  return (
    <PageLayout title="Transit Spoke Navigator">
      {/* Toolbar + Embed */}
      <Card ref={containerRef} className="overflow-hidden border border-border bg-card">
        <div className="p-6 md:p-8 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-foreground/70 leading-relaxed text-sm md:text-base">
              Explore the live demo below.
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={isAnyFullscreen ? exitFullscreen : enterFullscreen}
                aria-pressed={isAnyFullscreen}
              >
                {isAnyFullscreen ? (
                  <>
                    <Minimize2 className="h-4 w-4 mr-2" />
                    Exit Fullscreen
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-4 w-4 mr-2" />
                    Fullscreen
                  </>
                )}
              </Button>
              <Button asChild variant="outline" size="sm">
                <a
                  href="https://transit-spoke-navigator.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in New Tab
                </a>
              </Button>
            </div>
          </div>

          {/* 16:9 embed area */}
          <AspectRatio ratio={16 / 9} className="bg-muted rounded-md overflow-hidden border border-border w-full">
            <iframe
              src="https://transit-spoke-navigator.vercel.app/"
              title="Transit Spoke Navigator"
              allow="geolocation; clipboard-write; accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              className="w-full h-full"
              loading="lazy"
              allowFullScreen
            />
          </AspectRatio>
        </div>
      </Card>

      {/* Overlay fullscreen fallback */}
      {overlayFullscreen && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm">
          <div className="absolute top-3 right-3 z-[60]">
            <Button size="sm" variant="outline" onClick={exitFullscreen}>
              <Minimize2 className="h-4 w-4 mr-2" />
              Exit Fullscreen
            </Button>
          </div>
          <iframe
            src="https://transit-spoke-navigator.vercel.app/"
            title="Transit Spoke Navigator"
            allow="geolocation; clipboard-write; accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            className="w-full h-[100dvh]"
            allowFullScreen
          />
        </div>
      )}
    </PageLayout>
  );
};

export default TransitSpokeDemo;


