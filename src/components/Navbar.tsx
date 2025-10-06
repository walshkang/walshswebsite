import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="w-full py-6 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-6">
          <Link 
            to="/" 
            className="text-2xl font-medium text-text transition-opacity duration-200 hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm"
          >
            walsh kang
          </Link>
        </div>
        
        <div className="flex justify-between items-center text-sm max-w-6xl mx-auto">
          <Link 
            to="/" 
            className={`relative pb-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm ${
              location.pathname === "/" 
                ? "text-text after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-accent" 
                : "text-text/50 hover:text-text after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:left-0 hover:after:right-0"
            }`}
          >
            home
          </Link>
          <Link 
            to="/blog" 
            className={`relative pb-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm ${
              location.pathname === "/blog" 
                ? "text-text after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-accent" 
                : "text-text/50 hover:text-text after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:left-0 hover:after:right-0"
            }`}
          >
            blog
          </Link>
          <Link 
            to="/media" 
            className={`relative pb-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm ${
              location.pathname === "/media" 
                ? "text-text after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-accent" 
                : "text-text/50 hover:text-text after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:left-0 hover:after:right-0"
            }`}
          >
            queue
          </Link>
          <Link 
            to="/about" 
            className={`relative pb-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm ${
              location.pathname === "/about" 
                ? "text-text after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-accent" 
                : "text-text/50 hover:text-text after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:left-0 hover:after:right-0"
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