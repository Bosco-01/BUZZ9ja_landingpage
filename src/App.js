import React from 'react';
import Hero from './Hero';
import About from './About';
import HowItWorks from './HowItWorks';
import FAQ from './FAQ';
import Footer from './Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Hero />
      <About />
      <HowItWorks />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;