import React from 'react'
import Hero from './Hero/Hero'
import Service from './Service/Service'
import About from './About/About'
import WhyChooseUs from './WhyChooseUs/WhyChooseUs'
import Software from './Software/Software'
import Project from './ProjectSection/Project'
import Reviews from './Reviews/Reviews'
import Blog from './Blog/Blog'


const Home = () => {
  return (
    <div className="overflow-hidden">



      <Hero />
      <Service />
      <About />
      <WhyChooseUs />
      <Software />
      <Project />
      <Reviews />
      <Blog />
      {/* Add more components as needed */}
      
    </div>
  )
}

export default Home
