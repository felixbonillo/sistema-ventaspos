/**
 * Simula una llamada a una API de login.
 * @param {string} username
 * @param {string} password
 * @returns {Promise<string>} El rol del usuario ('admin' o 'seller') si las credenciales son válidas.
 * @throws {Error} Si las credenciales son incorrectas.
 */
export const login = (username, password) => {
  return new Promise((resolve, reject) => {
    // Simulación de retraso de red
    setTimeout(() => {
      if (username === "admin" && password === "admin") {
        resolve("admin");
      } else if (username === "seller" && password === "seller") {
        resolve("seller");
      } else {
        reject(new Error("Credenciales inválidas."));
      }
    }, 500); // 0.5 segundos de "latencia"
  });
};

export const logout = () => {
  // Simular cualquier limpieza de backend si fuera necesario
  return Promise.resolve(true);
};
