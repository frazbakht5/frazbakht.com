import './App.css';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import HeroBlock from './Components/Hero_Block/hero_block';
import Projects from './Components/Projects/projects';
import Navbar from './Components/Navbar/navbar';

function App() {
  return (
    <>
      <Router>
        <Navbar />

        <div className="pages">
          <Routes>
            <Route path="/" element={<HeroBlock />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;