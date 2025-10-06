const Home = () => {
  return (
    <div className="flex flex-col items-center max-w-3xl mx-auto space-y-16">
      <div className="flex flex-col items-center mb-8">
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
      <div className="text-center">
        <h1 className="text-4xl font-medium text-foreground">
          testing some stuff out.
        </h1>
      </div>
    </div>
  );
};

export default Home;