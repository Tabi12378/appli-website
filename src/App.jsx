import Navbar from './components/navbar';
import Hero from './components/hero';
import Feature from './components/featues';
import About from './components/about';
import Feedback from './components/feedback';
import Contact from './components/contact';
import Footer from './components/footer';
function App() {
  return (
    <div>
      <Navbar />
      <Hero/>
      <Feature/>
      <About/>
      <Feedback/>
      <Contact/>
      <Footer/>
    </div>
  );
}

export default App;