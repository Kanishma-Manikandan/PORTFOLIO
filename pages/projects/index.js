import Link from 'next/link'

export default function Projects(){
  const items = [
    {slug:'aura', title:'AURA — AI Personal Assistant'},
    {slug:'adae', title:'ADAE — AI Domain Assistant Environment'},
    {slug:'conversion', title:'AI-Powered Conversion Optimization Tool'}
  ]

  return (
    <main>
      <h1>Projects</h1>
      <ul>
        {items.map(i=> (
          <li key={i.slug}><Link href={`/projects/${i.slug}`}>{i.title}</Link></li>
        ))}
      </ul>
    </main>
  )
}
