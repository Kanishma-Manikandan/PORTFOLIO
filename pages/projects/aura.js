export default function Aura(){
  return (
    <article>
      <h1>AURA — AI Powered Personal Assistant</h1>
      <img src="/images/aura.svg" alt="AURA screenshot" />

      <section>
        <h2>Problem Statement</h2>
        <p>Users need a personal assistant that automates repetitive tasks and provides contextual responses across platforms.</p>
      </section>

      <section>
        <h2>Solution</h2>
        <p>AURA provides an AI-driven conversational interface powered by NLP, integrated APIs, and automation workflows to execute tasks and respond contextually.</p>
      </section>

      <section>
        <h2>Features</h2>
        <ul>
          <li>Natural language understanding and intent detection</li>
          <li>API integrations for task execution</li>
          <li>Workflow automation and scheduling</li>
        </ul>
      </section>

      <section>
        <h2>Architecture / Workflow</h2>
        <p>Frontend (React) → Backend (Python API) → NLP model → MongoDB for state → External APIs</p>
      </section>

      <section>
        <h2>My Contribution</h2>
        <p>Designed assistant architecture, implemented AI interaction logic, integrated APIs, and developed automation workflows.</p>
      </section>

      <section>
        <h2>Challenges</h2>
        <p>Handling ambiguous user intent and building reliable automation; solved with improved intent classification and fallback flows.</p>
      </section>

      <section>
        <h2>Results / Impact</h2>
        <ul>
          <li>Improved automation of repetitive tasks</li>
          <li>Scalable modular architecture for future features</li>
        </ul>
      </section>

      <section>
        <h2>Tech Stack</h2>
        <p>Python, React, NLP, APIs, MongoDB, Docker</p>
      </section>

      <p>GitHub: <a href="https://github.com/Kanishma-Manikandan/Aura">AURA repo</a></p>
    </article>
  )
}
