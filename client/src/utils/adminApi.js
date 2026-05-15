const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export const getAdminToken = () => localStorage.getItem("adminToken");

export const setAdminToken = (token) => {
  if (token) {
    localStorage.setItem("adminToken", token);
  } else {
    localStorage.removeItem("adminToken");
  }
};

export const adminApiRequest = async (endpoint, options = {}) => {
  const token = getAdminToken();
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      "Backend server is not running. Open a terminal and run: npm run server"
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};
