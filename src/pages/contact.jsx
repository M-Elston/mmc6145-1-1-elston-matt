import '../styles/contact.css'

export default function Contact() {
  const contactProject = {
    title: "Reach Out at Your Convenience",
    description: "Call, text, or connect with me online via GitHub or LinkedIn.",
    img: "",
    link: "",
  };
    
  return (
    <div className="contact-container">
      <h2 className="section-heading">{contactProject.title}</h2>  
      <div className="cards-column">
        <div className="call">
          <h3>Call or Text:</h3>
          <p>555-SHOE (7463)</p>
        </div>        
        
        <a 
        href="https://github.com" target="_blank" 
        rel="noopener noreferrer" className="card-link"
        >
          <div className="card">
            <h3>GitHub</h3>
            <p>View my projects and code samples on GitHub.</p>
          </div>
        </a>

        <a
        href="https:www.linkedin.com" target="_blank" 
        rel="noopener noreferrer" className="card-link"
        >
          <div className="card">
            <h3>LinkedIn</h3>
            <p>Connect with me on LinkedIn.</p>
          </div>
        </a>        
      </div>
    </div>
  )
}