import React from "react";
import AnimatedPage from "../../components/Animated";
import Layout from "../../components/Layout";
import About from "./About";
import Certifications from "./Certifications";
import Contact from "./Contact";
import Experience from "./Experience";
import Hero from "./Hero";
import Stats from "./Stats";
import Work from "./Work";

const Home = () => (
  <Layout>
    <AnimatedPage>
      <Hero />
      <Stats />
      <About />
      <Experience />
      <Work />
      <Certifications />
      <Contact />
    </AnimatedPage>
  </Layout>
);

export default Home;
