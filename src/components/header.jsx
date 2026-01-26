import { Link } from "react-router-dom"
import logo from "../assets/images/Logo.png"
import styles from "../styles/header.css"

export default function Header() {
    return (
        <header className="header">
            <div className="navContainer">
                <Link to="/">
                    <img src={logo} alt="logo" className="logo" />
                </Link>
                
                <div className="navLinks">
                    <Link to="/about">About</Link> |{" "}
                    <Link to="/contact">Contact</Link>
                </div>
            </div>
        </header>
    )
}