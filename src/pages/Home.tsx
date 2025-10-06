const Home = () => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-12">
      <div className="w-full md:w-1/2 text-center">
        <img
          src="/lovable-uploads/79822041-ba66-4ae4-903b-a4b70a9d19dd.png"
          alt="Decorative"
          className="w-full rounded-full"
        />
        <p className="text-sm font-normal text-foreground">
          photographer: charles kang
        </p>
      </div>
      <div className="w-full md:w-1/2 space-y-6">
        <h1 className="text-4xl font-medium text-foreground">
          testing some stuff out.
        </h1>
      </div>
    </div>
  );
};

export default Home;