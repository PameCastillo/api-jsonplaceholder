import { useEffect, useState } from "react";
import {
    getPosts,
    createPost,
    updatePost,
    deletePost
} from "../services/api";

import PostForm from "../components/PostForm";
import PostCard from "../components/PostCard";

function Posts() {
    const [posts, setPosts] = useState([]);
    const [editingPost, setEditingPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [postToDelete, setPostToDelete] = useState(null);
    
    useEffect(() => {
        loadPosts();
    }, []);

    // CARGAR PUBLICACIONES
    const loadPosts = async () => {
        try {
            const data = await getPosts();
            setPosts(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    // CREAR O EDITAR PUBLICACIÓN
    const handleSubmit = async (postData) => {
        try {
            setMessage("");
            if (editingPost) {
                if (editingPost.local) {
                    // Editar publicación localmente
                    setPosts(prev =>
                        prev.map(post =>
                            post.id === editingPost.id
                                ? { ...post, ...postData }
                                : post
                        )
                    );
                } else {
                    // Editar publicación de la API
                    const updated = await updatePost(
                        editingPost.id,
                        {
                            ...editingPost,
                            ...postData
                        }
                    );

                    setPosts(prev =>
                        prev.map(post =>
                            post.id === editingPost.id
                                ? { ...post, ...updated }
                                : post
                        )
                    );
                }

                setMessage("¡Publicación actualizada correctamente!");
                setEditingPost(null);
            } else {
                // Crear nueva publicación
                const created = await createPost({
                    ...postData,
                    userId: 1
                });

                setPosts(prev => [
                    ...prev,
                    {
                        ...created,
                        id: Date.now(),
                        local: true
                    }
                ]);

                setMessage("¡Publicación creada correctamente!");
            }
        } catch (error) {
            setMessage(error.message);
        }
    };

    // Mostrar confirmación de eliminación
    const handleDelete = (id) => {
        setPostToDelete(id);
        setShowDeleteModal(true);
    };

    // Confirmar eliminación
    const confirmDelete = async () => {
        try {
            const postToDeleteData = posts.find(
                post => post.id === postToDelete
            );

            if (!postToDeleteData.local) {
                await deletePost(postToDelete);
            }

            setPosts(prev =>
                prev.filter(post => post.id !== postToDelete)
            );

            if (editingPost?.id === postToDelete) {
                setEditingPost(null);
            }

            setMessage("¡Publicación eliminada correctamente!");
        } catch (error) {
            setMessage(error.message);
        } finally {
            setShowDeleteModal(false);
            setPostToDelete(null);
        }
    };

    // ESTADOS DE CARGA Y ERROR
    if (loading) return <p>Cargando publicaciones...</p>;
    if (error) return <p>{error}</p>;

    // VISTA PRINCIPAL
    return (
        <section>
            <div className="page-header">
                <div>
                    <h1>Publicaciones</h1>
                    <p>Administra y comparte tus publicaciones.</p>
                </div>
                <span className="counter">
                    {posts.length} publicaciones
                </span>
            </div>

            {message && (
                <div className="alert">
                    <span>{message}</span>
                    <button onClick={() => setMessage("")}>×</button>
                </div>
            )}

            <PostForm
                onSubmit={handleSubmit}
                editingPost={editingPost}
                onCancel={() => setEditingPost(null)}
            />

            <div className="posts-grid">
                {posts.length === 0 ? (
                    <p>No hay publicaciones disponibles.</p>
                ) : (
                    posts.map((post, index) => (
                        <PostCard
                            key={post.id}
                            post={post}
                            number={index + 1}
                            onEdit={setEditingPost}
                            onDelete={handleDelete}
                        />
                    ))
                )}
            </div>

            {showDeleteModal && (
                <div className="modal-overlay">
                    <div className="modal-container">
                        <div className="modal-icon">
                            🗑️
                        </div>
                        <h2>¿Eliminar publicación?</h2>
                        <p>
                            ¿Estás segura de que deseas eliminar esta publicación?
                            Esta acción no se puede deshacer.
                        </p>
                        <div className="modal-actions">
                            <button
                                className="btn-cancel"
                                onClick={() => {
                                    setShowDeleteModal(false);
                                    setPostToDelete(null);
                                }}>
                                Cancelar
                            </button>
                            <button
                                className="btn-confirm-delete"
                                onClick={confirmDelete}>
                                Sí, eliminar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default Posts;