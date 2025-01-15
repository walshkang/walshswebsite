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
            className={`text-text transition-colors border-b-2 ${
              location.pathname === "/" 
                ? "border-[#F2FCE2]" 
                : "border-transparent hover:text-[#556b2f] text-[#8E9196]"
            }`}
          >
            home
          </Link>
          <Link 
            to="/blog" 
            className={`text-[#8E9196] hover:text-[#556b2f] transition-colors ${
              location.pathname === "/blog" 
                ? "text-[#2F4F4F]" 
                : ""
            }`}
          >
            blog
          </Link>
          <Link 
            to="/media" 
            className={`text-[#8E9196] hover:text-[#556b2f] transition-colors ${
              location.pathname === "/media" 
                ? "text-[#2F4F4F]" 
                : ""
            }`}
          >
            queue
          </Link>
          <Link 
            to="/about" 
            className={`text-[#8E9196] hover:text-[#556b2f] transition-colors ${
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