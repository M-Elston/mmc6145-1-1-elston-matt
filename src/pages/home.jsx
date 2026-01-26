import '../styles/home.css'
import bookCover from "../assets/images/book-cover.png"
import emailBlast from "../assets/images/email-blast.png"
import AZHS from "../assets/images/AZHS-ReDesign.png"
import { Link } from "react-router-dom"
import Project from "../components/project"

export default function Home() {
  const projects = [
    { 
      img: bookCover,
      title: "Mock Book Cover",
      description: "A creative cover design for a fictional book."
    },
    { 
      img: emailBlast, 
      title: "Mock Email Blast",
      description: "Designed an email marketing campaign template for testing."
    },
    { 
      img: AZHS, 
      title: "Mock AZHS Re-Design",
      description: "Re-designed the Arizona Humane Society's website for cleaner, modern look."
    },
  ];
  
  return (
    <div className="home-container">
      <div className="jumbotron">
        <div className="text-container">
          <h1>Matt Elston</h1>
          <p className="subtitle">Writer, Web Designer, & Web Developer <em>Par Excellence</em>!</p>
          <Link to="/about" className="about-btn">
            About Me 
          </Link>
        </div>
      </div>
    
      <h2>Latest Work</h2>   
      <div className="cards-row">
        {projects.map((project, index) => (
          <Project
            key={index}
            img={project.img}
            title={project.title}
            description={project.description}
            link="/"
            layout="vertical"
          />
        ))}
      </div>
    </div>
  );
}