import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.png'

const Hero = () => {
  return (
    <div id='home'  className='hero'>
        <img src={profile_img} alt="Profile" />
        <h1><span>I'm Rahul Ojhaiya,</span>fronted Developer  based in Nepal. </h1>
      <p>I am fronted developer from Hetauda,Nepal.I am a Fresher with a courage to become a well experienced fronted developer in future.</p>
    <div className="hero-action">
        <a href="#contact" className="hero-connect">Connect with me</a>
        <div className="hero-resume">My Resume</div>
    </div>
    </div>
  )
}

export default Hero
