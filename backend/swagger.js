const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Backend Intern Assignment API',
      version: '1.0.0',
      description: 'Scalable REST API with JWT Auth & Role-based Access'
    },
    servers: [
      {
        url: 'http://localhost:5000/api/v1'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [{
      bearerAuth: []
    }]
  },
  apis: ['./routes/*.js'] // Path to JSDoc comments
};

const specs = swaggerJSDoc(options);

module.exports = specs;

