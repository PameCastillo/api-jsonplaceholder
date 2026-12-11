import { useEffect, useState } from "react";

function PostForm({ onSubmit, editingPost, onCancel }) {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        if (editingPost) {
            setTitle(editingPost.title);
            setBody(editingPost.body);
        } else {
            setTitle("");
            setBody("");
        }

        setError("");
    }, [editingPost]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim() || !body.trim()) {
            setError("Todos los campos son obligatorios.");
            return;
        }

        setError("");

        onSubmit({
            title: title.trim(),
            body: body.trim()
        });

        setTitle("");
        setBody("");
    };

    return (
        <form className="post-form" onSubmit={handleSubmit}>
            <h3>
                {editingPost ? "Editar publicación" : "Nueva publicación"}
            </h3>

            {error && (
                <div className="validation-message">
                    <span className="validation-icon">!</span>
                    <span>{error}</span>
                </div>
            )}

            <input
                type="text"
                placeholder="Título de la publicación"
                value={title}
                onChange={(e) => {
                    setTitle(e.target.value);
                    setError("");
                }}
            />

            <textarea
                placeholder="Escribe el contenido..."
                value={body}
                onChange={(e) => {
                    setBody(e.target.value);
                    setError("");
                }}
            />

            <div className="form-buttons">
                <button type="submit" className="btn-primary">
                    {editingPost ? "Guardar cambios" : "Crear publicación"}
                </button>

                {editingPost && (
                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={onCancel}
                    >
                        Cancelar
                    </button>
                )}
            </div>
        </form>
    );
}

export default PostForm;