import { useEffect } from "react";

export default function Resume() {
  useEffect(() => {
    document.title = "Resume — Walsh Kang";
  }, []);

  return (
    <section className="py-8">
      <div className="w-full h-[80vh] border rounded-lg overflow-hidden bg-background">
        <iframe
          title="Walsh Kang Resume"
          src="/Walsh-Kang-Resume.pdf#view=FitH"
          className="w-full h-full"
        />
      </div>
    </section>
  );
}


