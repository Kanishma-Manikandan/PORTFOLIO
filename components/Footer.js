export default function Footer(){
  return (
    <footer style={{padding:'18px 0',marginTop:24}}>
      <div className="container" style={{textAlign:'center',color:'var(--muted)'}}>
        © {new Date().getFullYear()} Kanishma Manikandan — Machine Learning Engineer
      </div>
    </footer>
  )
}
