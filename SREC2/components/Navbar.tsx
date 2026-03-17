export default function Navbar() {
  return (
    <nav style={{display:"flex",justifyContent:"space-between",padding:"20px"}}>
      <h1>SREC AI</h1>
      <div>
        <a href="/">Home</a> | <a href="/submit">Submit</a>
      </div>
    </nav>
  );
}