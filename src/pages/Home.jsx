import { Link } from "react-router-dom";

function Home() {
    return (
        <section className="home">
            <div className="hero">
                <span className="badge">REACT + JSONPLACEHOLDER</span>
                <h1>
                    Bienvenido a <span>Kodigo Dashboard</span>
                </h1>
                <p>
                    Administra usuarios y publicaciones desde una
                    aplicación desarrollada con React.
                </p>
                <div className="hero-buttons">
                    <Link to="/usuarios" className="btn-primary">
                        Ver usuarios
                    </Link>
                    <Link to="/publicaciones" className="btn-secondary">
                        Ver publicaciones
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default Home;