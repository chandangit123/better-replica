export default function Footer(){
  return (
    <footer style={{padding:'48px 0', textAlign:'center', color:'#6b7280'}}>
      <div className="container">
        <small>© {new Date().getFullYear()} Better Replica — for assignment only</small>
      </div>
    </footer>
  )
}
