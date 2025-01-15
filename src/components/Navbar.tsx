import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="w-full py-6 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-6">
          <img
            src="/lovable-uploads/42dcbd6d-accc-4f0f-a89d-d46729f55208.png"
            alt="Logo"
            className="w-16 h-16 mb-2"
          />
          <h1 className="text-2xl font-medium text-text">Walsh Kang</h1>
        </div>
        
        <div className="flex justify-between items-center text-sm max-w-6xl mx-auto">
          <Link 
            to="/" 
            className={`text-text transition-colors border-b-2 ${
              location.pathname === "/" 
                ? "border-[#F2FCE2]" 
                : "border-transparent hover:text-black text-[#8E9196]"
            }`}
          >
            home
          </Link>
          <Link 
            to="/blog" 
            className={`text-[#8E9196] hover:text-black transition-colors ${
              location.pathname === "/blog" 
                ? "text-[#2F4F4F]" 
                : ""
            }`}
          >
            blog
          </Link>
          <Link 
            to="/media" 
            className={`text-[#8E9196] hover:text-black transition-colors ${
              location.pathname === "/media" 
                ? "text-[#2F4F4F]" 
                : ""
            }`}
          >
            what I'm reading / watching / listening to
          </Link>
          <Link 
            to="/about" 
            className={`text-[#8E9196] hover:text-black transition-colors ${
              location.pathname === "/about" 
                ? "text-[#2F4F4F]" 
                : ""
            }`}
          >
            about me
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;