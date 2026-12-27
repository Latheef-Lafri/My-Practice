const API_URL = import.meta.env.VITE_API_URL;

async function apiRequest(endpoint, options = {}) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            ...options.headers,
            Authorization: token ? `Bearer ${token}` : ""
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "API Request Failed");
    }

    return data;
}

export default apiRequest;