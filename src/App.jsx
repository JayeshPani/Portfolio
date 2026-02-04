import React from 'react';
import Navbar from './components/Navigation/Navbar';
import Hero from './components/Hero/Hero';
import BentoGrid from './components/BentoGrid/BentoGrid';
import About from './components/About/About';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import Footer from './components/Footer/Footer';

function App() {
    return (
        <div className="app-container">
            {/* Background glow spheres */}
            <div className="glow-sphere glow-sphere-lime" style={{ top: '10%', right: '5%' }}></div>
            <div className="glow-sphere glow-sphere-emerald" style={{ bottom: '20%', left: '10%' }}></div>

            <Navbar />
            <Hero />
            <BentoGrid />
            <About />
            <Projects />
            <Skills />
            <Footer />
        </div>
    );
}

export default App;
