import Project from '../components/project'

export default function Home() {
  return (
    <main>
      <h1>I'm the home page!</h1>
      <p>Here are my projects</p>

      <Project
        title="1"
        description="project 1"
        link="#"
      />

      <Project
        title="2"
        description="project 2"
        link="#"
      />
      
      <Project
        title="3"
        description="project 3"
        link="#"
      />

    </main>
  )
}