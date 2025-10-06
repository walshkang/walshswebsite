import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
// @ts-ignore
import examplePost from "@/content/blog/example-post.md?raw";

const Blog = () => {
  return (
    <div className="max-w-none">
      <h1 className="mb-8">blog</h1>
      <div className="prose-custom text-foreground/80">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{examplePost}</ReactMarkdown>
      </div>
    </div>
  );
};

export default Blog;