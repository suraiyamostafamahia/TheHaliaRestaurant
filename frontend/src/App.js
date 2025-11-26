import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="App">
          <Navigation />
          <Hero />
          <About />
          <Menu />
          <Testimonials />
          <Gallery />
          <Contact />
          <Footer />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;

