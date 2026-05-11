import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/profile_img.png'

const about = () => {
  return (
    <div id='about' className='about'>
        <div className="about-title">
            <h1>About me</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="about-sections">
            <div className="about-left">
                <img src={profile_img} alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>I am a BCA student and aspiring frontend developer passionate about building modern, responsive, and user-friendly web applications. I enjoy learning new technologies, solving problems, and creating projects that improve user experience. Currently, I am focusing on React.js and modern web development to strengthen my skills and grow as a developer.</p>
                <p>Passion for technology and continuous learning drives me to explore modern web development and create meaningful digital experiences.</p>

                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>HTML & CSS</p><hr  style={{width:"50%"}}/></div>
                    <div className="about-skill"><p>JavaScript</p><hr  style={{width:"50%"}}/></div>
                    <div className="about-skill"><p>React.js</p><hr  style={{width:"50%"}}/></div>
                </div>

            </div>
        </div>
        
      
    </div>
  )
}

export default about
