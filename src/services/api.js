const API_URL = "https://jsonplaceholder.typicode.com";

// OBTENER USUARIOS (SOLO 4)
export const getUsers = async () => {
    const response = await fetch(`${API_URL}/users`);
    if (!response.ok) {
        throw new Error("Error al obtener usuarios");
    }

    const data = await response.json();
    
    return data.slice(0, 4);
};

// Obtener las primeras 4 publicaciones originales
export const getPosts = async () => {
    const response = await fetch(`${API_URL}/posts`);
    if (!response.ok) {
        throw new Error("Error al obtener publicaciones");
    }

    const posts = await response.json();
    return posts.slice(0, 4);//Se dejan solo 4 para validar la edicion y la eliminación asi no ir hasta abajo
};

// Obtener las primeras 4 publicaciones de un usuario
export const getPostsByUser = async (userId) => {
    const response = await fetch(`${API_URL}/posts?userId=${userId}`);

    if (!response.ok) {
        throw new Error("Error al obtener publicaciones del usuario");
    }

    const posts = await response.json();
    return posts.slice(0, 4);
};

// CREAR PUBLICACIÓN
export const createPost = async (post) => {
    const response = await fetch(`${API_URL}/posts`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(post)
    });

    if (!response.ok) {
        throw new Error("Error al crear publicación");
    }

    return response.json();
};

// EDITAR PUBLICACIÓN
export const updatePost = async (id, post) => {
    const response = await fetch(`${API_URL}/posts/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(post)
    });

    if (!response.ok) {
        throw new Error("Error al editar publicación");
    }

    return response.json();
};

// ELIMINAR PUBLICACIÓN
export const deletePost = async (id) => {
    const response = await fetch(`${API_URL}/posts/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Error al eliminar publicación");
    }

    return true;
};