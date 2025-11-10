const API_URL = "http://localhost:5000"; // backend base URL

// Example GET request
export async function fetchUsers() {
  const res = await fetch(`${API_URL}/api/users`);
  return res.json();
}

// Example POST request
export async function addUser(userData) {
  const res = await fetch(`${API_URL}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return res.json();
}
