import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SinglePage from "./pages/SinglePage";
import Resume from "./pages/Resume";
import ProjectIndex from "./pages/ProjectIndex";
import ProjectDetail from "./pages/ProjectDetail";
import TransitSpokeDemo from "./pages/TransitSpokeDemo";

const App = () => (
  <BrowserRouter>
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 md:px-8 py-12">
        <Routes>
          <Route path="/" element={<SinglePage />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/projects" element={<ProjectIndex />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/demo/transit-spoke" element={<TransitSpokeDemo />} />
        </Routes>
      </main>
    </div>
  </BrowserRouter>
);

export default App;