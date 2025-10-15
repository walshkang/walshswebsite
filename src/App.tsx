import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SinglePage from "./pages/SinglePage";
import Resume from "./pages/Resume";
import Projects from "./pages/Projects";
// Original pages kept for easy reversion
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import Media from "./pages/Media";
import About from "./pages/About";
import TransitSpokeDemo from "./pages/TransitSpokeDemo";

const App = () => (
  <BrowserRouter>
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 md:px-8 py-12">
        <Routes>
          <Route path="/" element={<SinglePage />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/demo/transit-spoke" element={<TransitSpokeDemo />} />
          {/* Original pages kept for easy reversion:
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/media" element={<Media />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          */}
        </Routes>
      </main>
    </div>
  </BrowserRouter>
);

export default App;