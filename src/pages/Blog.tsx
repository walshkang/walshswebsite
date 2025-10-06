import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
// @ts-ignore
import examplePost from "@/content/blog/example-post.md?raw";

import PageLayout from "@/components/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Blog = () => {
  const posts = [
    {
      title: "Building Better Transit Routing",
      date: "2024",
      description: "How traditional routing algorithms miss the mark on real-world travel patterns and what we can do about it.",
      readTime: "5 min read"
    },
    {
      title: "Designing for Accessibility",
      date: "2024",
      description: "Lessons learned from building transit tools that prioritize universal access and usability.",
      readTime: "4 min read"
    },
    {
      title: "Minimal Design Principles",
      date: "2024",
      description: "Why less is more when it comes to interface design, and how to achieve clarity through simplicity.",
      readTime: "3 min read"
    }
  ];

  return (
    <PageLayout title="blog">
      <div className="space-y-6">
        {posts.map((post, index) => (
          <Card key={index} className="hover:border-accent transition-colors cursor-pointer">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <small className="text-muted-foreground">{post.date}</small>
                <small className="text-muted-foreground">{post.readTime}</small>
              </div>
              <CardTitle className="text-xl">{post.title}</CardTitle>
              <CardDescription className="mt-2">{post.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
        
        <div className="text-center py-8">
          <p className="text-muted-foreground text-sm">
            More posts coming soon. Writing about transit, design, and technology.
          </p>
        </div>
      </div>
    </PageLayout>
  );
};

export default Blog;