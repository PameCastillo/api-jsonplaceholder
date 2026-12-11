function PostCard({ post, number, onEdit, onDelete }) {
    return (
        <article className="post-card">
            <span className="post-id">
                Publicación #{number}
            </span>

            <h3>{post.title}</h3>
            <p>{post.body}</p>

            <div className="post-actions">
                <button
                    className="btn-edit"
                    onClick={() => onEdit(post)}>
                    Editar
                </button>
                <button
                    className="btn-delete"
                    onClick={() => onDelete(post.id)}>
                    Eliminar
                </button>
            </div>
        </article>
    );
}

export default PostCard;