import { Link } from "react-router-dom"

export default function Header() {
    return (
        <header style={{ background: "red", padding: "1rem", color: "white" }}>
            <nav>
                <Link to="/">Home</Link> |{" "}
                <Link to="/about">About</Link> |{" "}
                <Link to="/contact">Contact</Link>
            </nav>
        </header>
    )
}