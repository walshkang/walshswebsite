import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import PageLayout from "@/components/PageLayout";
// @ts-ignore
import examplePost from "@/content/blog/example-post.md?raw";

const Blog = () => {
  return (
    <PageLayout title="blog">
      <div className="prose-custom text-foreground/80">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{examplePost}</ReactMarkdown>
      </div>
    </PageLayout>
  );
};

export default Blog;