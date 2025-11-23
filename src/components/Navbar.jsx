import { Link } from "react-router-dom";

function Navbar() {

  const toggleDark = () => {
    document.body.classList.toggle("dark");
  };

  return (
    <nav>
      <div className="links">
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/user/1">User 1</Link>
        <Link to="/user/42">User 42</Link>
      </div>

      <button className="dark-toggle" onClick={toggleDark}>
        Toggle Dark Mode
      </button>
    </nav>
  );
}

export default Navbar;
