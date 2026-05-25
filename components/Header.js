export default function Header(){
  return (
    <header style={{background:'transparent',padding:'16px 0'}}>
      <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div style={{fontWeight:700}}>KANISHMA MANIKANDAN</div>
        <nav>
          <a style={{marginRight:12}} href="/">Home</a>
          <a style={{marginRight:12}} href="/projects">Projects</a>
          <a style={{marginRight:12}} href="/resume.pdf">Resume</a>
          <a href="https://github.com/Kanishma-Manikandan">GitHub</a>
        </nav>
      </div>
    </header>
  )
}
