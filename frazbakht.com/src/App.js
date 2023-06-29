import './App.css';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Container from '@mui/material/Container'
import HeroBlock from './Components/Hero_Block/hero_block';
import Navbar from './Components/Navbar/navbar';
import GetToKnowMeBlock from './Components/Get_To_Know_Me_Block/get_to_know_me_block';
import ServicesBlock from './Components/Services_Block/services_block';
import SampleProjectsBlock from './Components/Sample_Projects_Block/sample_projects';

function App() {
  return (
    <>
      <Router>
        <Navbar />
        <HeroBlock />
        <GetToKnowMeBlock />
        <ServicesBlock />
        <SampleProjectsBlock/>

        {/*   <Container maxWidth="xl">
          <div className="pages">
            <Routes>
              <Route path="/" element={<HeroBlock />} />
              <Route path="/projects" element={<Projects />} />
            </Routes>
          </div>
        </Container> */}

      </Router>
    </>
  );
}

export default App;