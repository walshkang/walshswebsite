import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import PageLayout from "@/components/PageLayout";
// @ts-ignore
import readsContent from "@/content/queue/reads.md?raw";

const Media = () => {
  return (
    <PageLayout title="Queue">
      <div className="prose-custom text-foreground/80 [&_a]:text-foreground [&_a]:underline [&_a]:decoration-muted [&_a:hover]:text-accent [&_a:hover]:decoration-accent [&_a]:transition-colors [&_h1]:text-2xl [&_h1]:font-medium [&_h1]:text-foreground [&_h1]:mb-4 [&_ul]:space-y-2">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{readsContent}</ReactMarkdown>
      </div>
    </PageLayout>
  );
};

export default Media;