import { Link } from "react-router-dom";

function Header() {

  return (

    <header className="header">

      <div className="logo">

        🎓 LearnHub

      </div>

      <nav className="nav">

        <Link to="/">Home</Link>

        <Link to="#">Courses</Link>

        <Link to="#">Roadmaps</Link>

        <Link to="#">Community</Link>

      </nav>

      <div className="header-right">

        <button className="login-btn">

          Log In

        </button>

        <Link to="/signup">

          <button className="signup-btn">

            Sign Up

          </button>

        </Link>

      </div>

    </header>

  );
}

export default Header;