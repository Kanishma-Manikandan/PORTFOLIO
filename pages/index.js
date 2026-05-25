import ProjectCard from '../components/ProjectCard'

export default function Home() {
  return (
    <main className="container">
      <header className="hero">
        <h1>KANISHMA MANIKANDAN</h1>
        <p className="title">Machine Learning Engineer</p>
        <p className="contact">kanishmamanikandan361@gmail.com</p>
      </header>

      <section className="about">
        <h2>About</h2>
        <p>
          I am a Computer Science Engineering student at KGISL Institute of Technology with a strong interest in full stack development, artificial intelligence, and automation systems. I enjoy building practical technology solutions that combine AI, NLP, APIs, and web development to solve real-world problems.
        </p>
        <p>
          I have worked on multiple AI-driven and full-stack projects, including AURA, ADAE, workflow automation systems, and an intelligent negotiation chatbot using LLaMA fine-tuning. I work with Python, React, JavaScript, MongoDB, APIs and Docker.
        </p>
      </section>

      <section className="skills">
        <h2>Top Skills</h2>
        <ul>
          <li>Python</li>
          <li>React / JavaScript</li>
          <li>Machine Learning / NLP</li>
          <li>APIs & Automation</li>
          <li>MongoDB</li>
          <li>Docker & Git</li>
        </ul>
      </section>

      <section className="projects">
        <h2>Featured Projects</h2>
        <ProjectCard
          title="AURA — AI Powered Personal Assistant"
          link="https://github.com/Kanishma-Manikandan/Aura"
          summary="AI assistant handling intelligent interactions, automation tasks, and contextual responses using NLP."
          tech="Python, React, NLP, APIs, MongoDB, Docker"
        />

        <ProjectCard
          title="ADAE — AI Domain Assistant Environment"
          link="https://github.com/Kanishma-Manikandan/ADAE_1"
          summary="Avatar-based assistant with attendance management and domain-specific automation workflows."
          tech="Python, React, NLP, MongoDB, API Integration"
        />

        <ProjectCard
          title="AI-Powered Conversion Optimization Tool"
          link="https://github.com/Kanishma-Manikandan/TASK_01-SOI-"
          summary="Website auditing and analytics with AI-powered insights and speech recognition for accessibility."
          tech="React, Python, JavaScript, Speech Recognition, MongoDB"
        />
      </section>

      <section className="contact">
        <h2>Contact</h2>
        <p>
          GitHub: <a href="https://github.com/Kanishma-Manikandan">github.com/Kanishma-Manikandan</a>
        </p>
        <p>
          LinkedIn: <a href="https://www.linkedin.com/in/kanishma-manikandan-638105322/">View profile</a>
        </p>
        <p>
          Resume: <a href="/resume.pdf">Download resume</a> (place your PDF at `public/resume.pdf`)
        </p>
      </section>
    </main>
  )
}
