import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
// @ts-ignore
import readsContent from "@/content/queue/reads.md?raw";

const Media = () => {
  return (
    <div className="max-w-none">
      <h1 className="mb-8">queue: what I'm reading / watching / listening to</h1>
      <div className="prose-custom text-foreground/80">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{readsContent}</ReactMarkdown>
      </div>
    </div>
  );
};

export default Media;