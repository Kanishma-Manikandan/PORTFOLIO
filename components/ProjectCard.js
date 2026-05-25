export default function ProjectCard({ title, link, summary, tech }) {
  return (
    <article className="project">
      <h3><a href={link} target="_blank" rel="noreferrer">{title}</a></h3>
      <p className="summary">{summary}</p>
      <p className="tech"><strong>Tech:</strong> {tech}</p>
    </article>
  )
}
