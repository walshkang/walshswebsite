import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="w-full py-6 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-6">
          <Link to="/" className="text-2xl font-medium text-text">
            walsh kang
          </Link>
        </div>
        
        <div className="flex justify-between items-center text-sm max-w-6xl mx-auto">
          <Link 
            to="/" 
            className={`transition-colors border-b-2 ${
              location.pathname === "/" 
                ? "text-black border-[#F2FCE2]" 
                : "text-[#8E9196] hover:text-[#556b2f] border-transparent"
            }`}
          >
            home
          </Link>
          <Link 
            to="/blog" 
            className={`transition-colors ${
              location.pathname === "/blog" 
                ? "text-black" 
                : "text-[#8E9196] hover:text-[#556b2f]"
            }`}
          >
            blog
          </Link>
          <Link 
            to="/media" 
            className={`transition-colors ${
              location.pathname === "/media" 
                ? "text-black" 
                : "text-[#8E9196] hover:text-[#556b2f]"
            }`}
          >
            queue
          </Link>
          <Link 
            to="/about" 
            className={`transition-colors ${
              location.pathname === "/about" 
                ? "text-black" 
                : "text-[#8E9196] hover:text-[#556b2f]"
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