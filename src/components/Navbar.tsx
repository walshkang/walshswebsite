import { Link } from "react-router-dom";

const Navbar = () => {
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
        
        <div className="flex justify-center space-x-8 text-sm">
          <Link to="/" className="text-text hover:text-primary transition-colors">
            home
          </Link>
          <Link to="/blog" className="text-text hover:text-primary transition-colors">
            blog
          </Link>
          <Link to="/media" className="text-text hover:text-primary transition-colors">
            what I'm reading / watching / listening to
          </Link>
          <Link to="/about" className="text-text hover:text-primary transition-colors">
            about me
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;