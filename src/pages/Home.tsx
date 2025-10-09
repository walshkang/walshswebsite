const Home = () => {
  return (
    <div className="flex flex-col items-center max-w-3xl mx-auto space-y-16 pt-8">
      <div className="flex flex-col items-center mb-8 animate-in fade-in duration-700">
        <img
          src="/lovable-uploads/79822041-ba66-4ae4-903b-a4b70a9d19dd.png"
          alt="Profile"
          className="w-80 h-80 object-cover transition-all duration-500 ease-out hover:scale-105 hover:brightness-110 hover:shadow-2xl cursor-pointer"
          style={{
            clipPath: 'path("M 160,0 C 200,0 240,10 270,30 C 290,45 300,60 300,80 C 300,95 295,105 285,115 C 295,130 300,145 300,160 C 300,200 290,240 270,270 C 240,300 200,310 160,310 C 120,310 80,300 50,270 C 30,240 20,200 20,160 C 20,145 25,130 35,115 C 25,105 20,95 20,80 C 20,60 30,45 50,30 C 80,10 120,0 160,0 Z")',
            width: '320px',
            height: '320px'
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