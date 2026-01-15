import { Link } from "react-router"


const Navbar = () => {
  return (
    <div>
        <Link to='/home'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/rents'>Rents</Link>
        <Link to='/sponsors'>Our Sponsors</Link>
        <Link to='/contact'>Contact Us</Link>

        <Link to='/signup'><button>Sign Up</button></Link>
        <Link to='/login'><button>Log In</button></Link>
    </div>
  )
}

export default Navbar