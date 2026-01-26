import '../styles/about.css'
import { Link } from "react-router-dom"
import Project from "../components/project"

export default function About() {
  const projects = [
    { 
      title: "Education",
      link: "/",
      img: "https://picsum.photos/id/30/200",
      description: "My academic achievements, degrees, and coursework."
    },
    { 
      title: "Employment",
      link: "/",
      img: "https://picsum.photos/id/60/200",
      description: "Work Experience, internships, and volunteer work."
    },
    { 
      title: "Writing Samples",
      link: "/",
      img: "https://picsum.photos/id/2/200",
      description: "A few examples of my published writing pieces."
    },
    { 
      title: "Hobbies",
      link: "/",
      img: "https://picsum.photos/id/96/200",
      description: "The things I like to do in my free time."
    },
  ];
      
  return (
    <div className="about-container">
      <h1 className="about-heading">About Me</h1>
      <div className="about-card">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex error maxime odio, quisquam labore officiis distinctio nisi fugit sint alias totam? Facere perspiciatis exercitationem ducimus iusto quibusdam tempore consequuntur ullam.</p>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magnam soluta mollitia repellendus quod, repudiandae id explicabo adipisci, alias facilis suscipit architecto ut exercitationem beatae quos sapiente, sunt nemo earum reiciendis?</p>
      </div>

      <h2 className="section-heading">Want to know more?</h2> 
      <div className="cards-column">
        {projects.map((project, index) => (
          <Project
            key={index}
            img={project.img}
            title={project.title}
            description={project.description}
            link="/"
            layout="horizontal"
          />
        ))}
      </div>
    </div>
  );
}