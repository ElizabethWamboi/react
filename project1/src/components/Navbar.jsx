function Navbar(){
return(
      <nav className="navbar">
        <p className="logo">logo</p>
        <ul className="menu_links">
          <li>  <a href="#">home</a></li>
          <li>  <a href="#">about</a></li>
          <li>  <a href="#">contact</a></li>
        </ul>
        <div className="buttons">
          <button>login</button>
          <button>sign up</button>
        </div>
      
      </nav>
)
}
export default  Navbar
