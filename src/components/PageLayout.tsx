import { ReactNode } from "react";

interface PageLayoutProps {
  title: string;
  children: ReactNode;
}

const PageLayout = ({ title, children }: PageLayoutProps) => {
  return (
    <div className="flex flex-col max-w-3xl mx-auto space-y-16 pt-8">
      <h1 className="text-4xl font-medium text-foreground border-b border-border/40 pb-4 animate-in fade-in duration-500">{title}</h1>
      <div className="space-y-8 animate-in fade-in duration-700 delay-100">
        {children}
      </div>
    </div>
  );
};

export default PageLayout;
