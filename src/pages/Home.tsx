const Home = () => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-12">
      <div className="w-full md:w-1/2">
        <img
          src="/lovable-uploads/42dcbd6d-accc-4f0f-a89d-d46729f55208.png"
          alt="Decorative"
          className="w-full rounded-full"
        />
      </div>
      <div className="w-full md:w-1/2 space-y-6">
        <h1 className="text-4xl font-medium text-text">
          I'm a Korean-American living in Brooklyn, New York.
        </h1>
        <p className="text-xl text-text/80">
          This website is a way for me to practice, fail forward, and learn some things on the way.
        </p>
      </div>
    </div>
  );
};

export default Home;