import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getUsers } from "../services/api";

function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const data = await getUsers();
                setUsers(data);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }

        };

        fetchUsers();
    }, []);

    if (loading) return <p>Cargando usuarios...</p>;
    if (error) return <p>{error}</p>;
    return (
        <section>
            <div className="page-header">
                <div>
                    <h1>Usuarios</h1>
                    <p>Conoce a nuestros usuarios registrados.</p>
                </div>
                <span className="counter">
                    {users.length} usuarios
                </span>
            </div>
            <div className="users-grid">
                {users.length === 0 ? (
                    <p>No hay usuarios disponibles.</p>
                ) : (
                    users.map(user => (
                        <article className="user-card" key={user.id}>
                            <div className="avatar">
                                {user.name.charAt(0)}
                            </div>

                            <h3>{user.name}</h3>
                            <p>✉️ {user.email}</p>
                            <p>🏢 {user.company.name}</p>

                            <Link
                                to={`/usuarios/${user.id}`}
                                className="btn-primary">
                                Ver publicaciones
                            </Link>
                        </article>
                    ))
                )}
            </div>
        </section>
    );
}

export default Users;