import { ReactNode } from "react";

interface PageLayoutProps {
  title: string;
  children: ReactNode;
}

const PageLayout = ({ title, children }: PageLayoutProps) => {
  return (
    <div className="flex flex-col max-w-3xl mx-auto space-y-16">
      <h1 className="text-4xl font-medium text-foreground">{title}</h1>
      <div className="space-y-8">
        {children}
      </div>
    </div>
  );
};

export default PageLayout;
