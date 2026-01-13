import express from 'express';
import { PrismaClient } from '@prisma/client';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import swaggerUi from 'swagger-ui-express';
import cors from 'cors';

/**
 * CLASE SINGLETON: ApiGateway
 * Implementa la infraestructura de la API con patrón de diseño Singleton.
 */
class ApiGateway {
  static #instance;
  #app;
  #prisma;

  constructor() {
    if (ApiGateway.#instance) {
      return ApiGateway.#instance;
    }

    this.#app = express();
    this.#prisma = new PrismaClient(); // Conexión única a SQLite
    this.#setupMiddleware();
    this.#setupRestRoutes();
    this.#setupSwagger();
    
    ApiGateway.#instance = this;
  }

  /**
   * ATRIBUTO READONLY: Expone la app de express
   */
  get serverApp() {
    return this.#app;
  }

  #setupMiddleware() {
    this.#app.use(express.json());
    this.#app.use(cors());

    // RESTRICCIÓN DE TRÁFICO: Solo permite "example.com"
    this.#app.use((req, res, next) => {
      const host = req.get('host');
      if (host !== 'example.com' && host !== 'localhost:8000') { // Localhost para pruebas
        return res.status(403).json({ error: 'Access Denied: Domain Unauthorized' });
      }
      next();
    });
  }

  #setupRestRoutes() {
    // IMPLEMENTACIÓN REST: GET /users/{id}
    this.#app.get('/users/:id', async (req, res) => {
      const { id } = req.params;
      const user = await this.#prisma.user.findUnique({
        where: { id: parseInt(id) }
      });
      user ? res.json(user) : res.status(404).json({ error: 'User not found' });
    });
  }

  #setupSwagger() {
    const swaggerDocument = {
      openapi: '3.0.0',
      info: { title: 'Bluetab API', version: '1.0.0' },
      paths: {
        '/users/{id}': {
          get: {
            parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
            responses: { 200: { description: 'User data' } }
          }
        }
      }
    };
    this.#app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
  }

  async initGraphQL() {
    const typeDefs = `#graphql
      type User { id: Int, nombre: String }
      type Query { user(id: Int!): User }
    `;

    const resolvers = {
      Query: {
        user: async (_, { id }) => {
          return await this.#prisma.user.findUnique({ where: { id } });
        }
      }
    };

    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();
    this.#app.use('/graphql', expressMiddleware(server));
  }
}

// EJECUCIÓN DEL MICROSERVICIO
const gateway = new ApiGateway();
const app = gateway.serverApp; // Uso del atributo readonly

gateway.initGraphQL().then(() => {
  app.listen(8000, () => {
    console.log('=========================================');
    console.log('   API IMPLEMENTATION RUNNING (8000)    ');
    console.log('   REST: http://127.0.0.1:8000/users/1  ');
    console.log('   GRAPHQL: http://127.0.0.1:8000/graphql');
    console.log('   SWAGGER: http://127.0.0.1:8000/docs   ');
    console.log('=========================================');
  });
});