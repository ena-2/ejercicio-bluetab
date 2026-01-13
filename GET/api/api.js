import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000'; // Tu dirección de uvicorn

export const userService = {
  // Implementación REST corregida
  getUserRest: async (id) => {
    try {
      // Eliminamos prefijos innecesarios para que coincida con el servidor
      const response = await axios.get(`${API_URL}/users/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error en API REST:", error);
      throw error;
    }
  },

  // Implementación GraphQL corregida
  getUserGraphQL: async (id) => {
    const query = `
      query GetUser($id: Int!) {
        user(id: $id) {
          id
          nombre
        }
      }
    `;
    try {
      const response = await axios.post(`${API_URL}/graphql`, {
        query,
        variables: { id: parseInt(id) }
      });
      return response.data.data.user;
    } catch (error) {
      console.error("Error en API GraphQL:", error);
      throw error;
    }
  }
};