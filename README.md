#  Personal Portfolio Website

A modern and responsive portfolio website built using **React.js** and **Vite** to showcase my skills, services, projects, and contact information.

This project highlights my frontend development journey, technical skills, and personal projects with a clean and interactive user interface.

---

#  Features

✅ Responsive Design  
✅ Smooth Scrolling Navigation  
✅ Home Section  
✅ About Section  
✅ Skills Section  
✅ Services Section  
✅ My Work / Projects Section  
✅ Contact Section  
✅ Modern UI Design  
✅ React Functional Components  
✅ Reusable Components Structure  

---

#  Technologies Used

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
#  Folder Structure
portfolio/
│
├── public/
├── src/
│   ├── assets/
│   ├── Components/
│   │   ├── Navbar/
│   │   ├── Hero/
│   │   ├── About/
│   │   ├── Services/
│   │   ├── MyWork/
│   │   ├── Contact/
│   │   └── Footer/
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── README.md

#  Installation & Setup

## 1️⃣ Clone Repository

git clone https://github.com/your-username/portfolio.git

## 2️⃣ Navigate to Project Folder
cd portfolio
## 3️⃣ Install Dependencies
npm install
## 4️⃣ Start Development Server
npm run dev
## 5️⃣ Open in Browser
http://localhost:5173
# 💻 Sample React Component
```jsx
import React from 'react'

const Hero = () => {
  return (
    <div>
      <h1>Hello, I'm Rahul</h1>
      <p>Frontend Developer</p>
    </div>
  )
}

export default Hero

# Smooth Scroll Example

```jsx
const handleScroll = (section) => {
  const element = document.getElementById(section)

  if (element) {
    window.scrollTo({
      top: element.offsetTop - 50,
      behavior: 'smooth'
    })
  }
}

#  Website Sections
##  Home
Displays introduction and welcome section.

##  About
Shows personal information and development journey.

##  Skills
Highlights technical skills and technologies.

## Services
Displays services and expertise areas.

##  My Work
Showcases portfolio projects and works.

##  Contact
Allows users to connect and communicate.

# Project Purpose

This project was created to:

- Practice React.js development
- Build a professional portfolio website
- Improve frontend development skills
- Showcase personal projects and abilities
#  Future Improvements
- Dark Mode
- Backend Contact Form
- Project Filtering
- Animations
- Mobile Menu
- Deployment with Custom Domain
#  Author

## Rahul Ojhaiya

BCA Student | Frontend Developer | React Learner

---

# Support

If you like this project, give it a ⭐ on GitHub.
