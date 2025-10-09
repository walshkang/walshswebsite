const Home = () => {
  return (
    <div className="flex flex-col items-center max-w-3xl mx-auto space-y-16 pt-8">
      <div className="flex flex-col items-center mb-8 animate-in fade-in duration-700">
        <img
          src="/lovable-uploads/79822041-ba66-4ae4-903b-a4b70a9d19dd.png"
          alt="Profile"
          className="w-48 h-48 object-cover transition-all duration-500 ease-out hover:scale-105 hover:brightness-110 hover:shadow-2xl cursor-pointer"
          style={{
            borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%'
          }}
        />
        <p className="text-xs font-normal text-muted-foreground mt-4 transition-all duration-300 hover:text-foreground">
          photographer: charles kang
        </p>
      </div>
      <div className="text-center animate-in fade-in duration-700 delay-150">
        <h1 className="text-4xl font-medium text-foreground">
          testing some stuff out.
        </h1>
      </div>
    </div>
  );
};

export default Home;