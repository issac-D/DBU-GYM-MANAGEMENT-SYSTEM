import Navbar from './components/layout/Navbar';
import Hero from './components/hero/Hero';
import Plans from './pages/Plans';
import Instructors from './pages/Instructors';
import Footer from './components/layout/Footer'
import Contact from './pages/Contact';
import Facilities from './pages/Facilities';


export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Plans/>
      <Instructors/>
      <Facilities/>
      <Contact/>
      <Footer/>
    </>
  );
}