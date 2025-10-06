const Home = () => {
  return (
    <div className="flex flex-col items-center max-w-3xl mx-auto space-y-16 pt-8">
      <div className="flex flex-col items-center mb-8 animate-in fade-in duration-700">
        <img
          src="/lovable-uploads/79822041-ba66-4ae4-903b-a4b70a9d19dd.png"
          alt="Profile"
          className="w-48 h-48 object-cover"
          style={{
            borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%'
          }}
        />
        <p className="text-xs font-normal text-muted-foreground mt-4">
          photographer: charles kang
        </p>
      </div>
      <div className="text-center animate-in fade-in duration-700 delay-150 space-y-6">
        <h1 className="text-4xl font-medium text-foreground">
          hey, I'm walsh
        </h1>
        <p className="text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
          student, designer, and developer exploring the intersection of urban planning, 
          transit systems, and human-centered technology. currently building tools that make 
          cities more accessible.
        </p>
      </div>

      <div className="w-full space-y-8 animate-in fade-in duration-700 delay-300">
        <section className="space-y-4">
          <h2 className="text-xl font-medium text-foreground">what I'm working on</h2>
          <div className="space-y-3 text-muted-foreground">
            <p>→ transit routing algorithms that prioritize real-world behavior</p>
            <p>→ exploring AI applications in urban planning</p>
            <p>→ designing minimal, functional interfaces</p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-medium text-foreground">interests</h2>
          <div className="flex flex-wrap gap-2">
            {['urban design', 'transit systems', 'mapping', 'data visualization', 'accessibility', 'generative AI', 'minimalist design'].map((interest) => (
              <span key={interest} className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm">
                {interest}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;