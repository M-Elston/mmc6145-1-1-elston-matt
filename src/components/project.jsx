import React from "react";
import { Link } from "react-router-dom";
import "../styles/project.css";

export default function Project({ title, description, img, link, layout = "vertical" }) {
    const CardContent = () => (
        <div className={`card ${img ? `card-${layout}` : ""}`}>
            {img && <img src={img} alt={title} className="card-img" />}
            <div className="card-text">
                <h3>{title}</h3>
                {description && <p className="card-description">{description}</p>}
            </div>
        </div>
    );

    return (
        <div className="project">
            {link ? (
                <Link to={link} className="card-link">
                    <CardContent />
                </Link>
            ) : (
                <CardContent />
            )}
        </div>
    );
}