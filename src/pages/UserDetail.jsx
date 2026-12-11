import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
    getUsers,
    getPostsByUser
} from "../services/api";

function UserDetail() {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [usersData, postsData] = await Promise.all([
                    getUsers(),
                    getPostsByUser(id)
                ]);

                const selectedUser = usersData.find(
                    user => user.id === Number(id)
                );

                setUser(selectedUser || null);
                setPosts(postsData);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }

        };

        fetchData();
    }, [id]);

    if (loading) return <p>Cargando información...</p>;
    if (error) return <p>{error}</p>;
    if (!user) {
        return (
            <section>
                <h2>Usuario no encontrado</h2>

                <Link to="/usuarios" className="back-link">
                    Volver a usuarios
                </Link>
            </section>
        );
    }

    return (
        <section>
            <Link to="/usuarios" className="back-link">
                ← Volver a usuarios
            </Link>
            <div className="user-profile">
                <div className="avatar">
                    {user.name.charAt(0)}
                </div>
                <h1>{user.name}</h1>
                <p>✉️ {user.email}</p>
                <p>🏢 Empresa: {user.company.name}</p>
                <p>📍 {user.address.city}</p>
            </div>
            <div className="page-header">
                <div>
                    <h2>Publicaciones</h2>
                    <p>Publicaciones realizadas por este usuario.</p>
                </div>
                <span className="counter">
                    {posts.length} publicaciones
                </span>
            </div>
            <div className="posts-grid">
                {posts.length === 0 ? (
                    <p>
                        Este usuario todavía no tiene publicaciones.
                    </p>
                ) : (
                    posts.map(post => (
                        <article className="post-card" key={post.id}>
                            <span className="post-id">
                                Publicación #{post.id}
                            </span>

                            <h3>{post.title}</h3>
                            <p>{post.body}</p>
                        </article>
                    ))
                )}
            </div>
        </section>
    );
}

export default UserDetail;