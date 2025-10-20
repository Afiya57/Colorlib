import React from "react";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Features from "./components/UI/features"; 
import Feedback1 from "./components/UI/feedback1";
import Feedback2 from "./components/UI/feedback2";
import About from "./components/UI/about";
import Team from "./components/UI/team";
import Testimonial from "./components/UI/testimonial";
import Blog from "./components/UI/blog";
import ContactPage from "./components/UI/contactPage";
import Colorlib from "./components/UI/colorlib";
function App() {

  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Features /> 
      <Feedback1 />
      <Feedback2 />
      <Feedback1 />
      <Feedback2 />
      <About />
      <Team />
      <Testimonial />
      <Blog />
      <ContactPage />
      <Colorlib />
    </div>
  );
}

export default App;
