import { useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Products from "./components/Products"
import Category from "./components/Category"
import About from "./components/About"
import Services from "./components/Services"
import Contact from "./components/Contact"
import Footer from "./components/Footer"


const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      offset: 100
    });
  }, []);

  return (
    <div>
      <Navbar />
      <Hero />
      <Products />
      <Category />
      <About />
      <Services />
      <Contact />
      <Footer />
    </div>
  )
}

export default App