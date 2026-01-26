import "../styles/footer.css"

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <div className="footer-container">
            <footer className="footer">
                <p>{currentYear} Matt Elston</p>
            </footer>
        </div>
    );
}