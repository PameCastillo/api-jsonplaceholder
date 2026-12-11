import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-container">
                <h2 className="logo">
                    KODIGO<span>Dashboard</span>
                </h2>
                <div className="nav-links">
                    <NavLink to="/">
                        Inicio
                    </NavLink>
                    <NavLink to="/usuarios">
                        Usuarios
                    </NavLink>
                    <NavLink to="/publicaciones">
                        Publicaciones
                    </NavLink>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;