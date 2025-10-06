import PageLayout from "@/components/PageLayout";

const About = () => {
  return (
    <PageLayout title="about me">
      <div className="space-y-8">
        <section className="space-y-4">
          <p className="text-base text-foreground leading-relaxed">
            I'm a student passionate about making cities more navigable and accessible through 
            thoughtful design and technology. My work focuses on transit systems, urban planning, 
            and creating tools that help people move through their environments more efficiently.
          </p>
          <p className="text-base text-foreground leading-relaxed">
            Currently, I'm exploring how AI and data visualization can improve the way we understand 
            and interact with urban infrastructure. I believe the best solutions are those that feel 
            invisible—intuitive, minimal, and human-centered.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-medium text-foreground">background</h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            My interest in transit started from personal experience navigating complex urban systems. 
            I noticed gaps between how routing apps work and how people actually travel, which led me 
            to build my own solutions. I work with technologies like React, TypeScript, and various 
            mapping APIs to bring these ideas to life.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-medium text-foreground">current focus</h2>
          <div className="space-y-3 text-muted-foreground">
            <p>→ Building transit routing tools that account for real-world travel patterns</p>
            <p>→ Experimenting with AI-powered urban planning assistance</p>
            <p>→ Designing interfaces that prioritize clarity and function over decoration</p>
            <p>→ Contributing to open-source mapping and transit projects</p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-medium text-foreground">get in touch</h2>
          <p className="text-base text-muted-foreground">
            Always happy to chat about transit, design, or collaborative projects. Feel free to reach 
            out if you're working on something interesting.
          </p>
        </section>
      </div>
    </PageLayout>
  );
};

export default About;