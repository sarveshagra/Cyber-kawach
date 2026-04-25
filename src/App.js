import React from 'react';
import Navbar from './components/Navbar';
import ScamTicker from './components/ScamTicker';
import Hero from './components/Hero';
import BlogSection from './components/BlogSection';
import Chatbot from './components/Chatbot';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cyber-dark font-hindi">
      <Navbar />
      <ScamTicker />
      <Hero />
      <BlogSection />
      <Chatbot />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
