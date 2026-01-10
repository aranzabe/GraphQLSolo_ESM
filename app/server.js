import 'dotenv/config'; 
import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
// import { expressMiddleware } from '@apollo/server/express4'
import { expressMiddleware } from '@as-integrations/express4';
import typeDefs from '../typeDefs/typeDefs.js';
import resolvers from '../resolvers/resolvers.js';
import kleur from 'kleur';


class Server {

    constructor() {
        this.app = express();
        this.graphQLPath = '/graphql';

        //Middlewares
        this.middlewares();

        //Configurar ApolloServer con plugin para errores
        this.serverGraphQL = new ApolloServer({
            typeDefs,
            resolvers,
            plugins: [
                {
                    async requestDidStart() {
                        return {
                            async willSendResponse({ response, errors }) {
                                if (errors) {
                                    response.body.singleResult.errors = errors.map(err => ({
                                        message: err.message
                                    }));
                                }
                            },
                        };
                    },
                },
            ],
        });

        
    }

    async start() {
        await this.serverGraphQL.start();
        this.applyGraphQLMiddleware();
        this.listen();
    }

    middlewares() {
        this.app.use(cors());
        this.app.use(express.json());

        //Directorio públco: http://localhost:9090/  --> Habilitamos esto para ver como se cargaría una imagen desde el cliente.
        this.app.use(express.static('public'));
    }


    applyGraphQLMiddleware() {
        this.app.use(this.graphQLPath , express.json(), expressMiddleware(this.serverGraphQL));
    }

    listen() {
        this.app.listen(process.env.PORT, () => {
            console.log(kleur.yellow(`🟢 Servidor GRAPHQL escuchando en: ${process.env.URL}:${process.env.PORT}${this.graphQLPath}`));
            console.log(kleur.blue(`🌎 Página de prueba escuchando en: ${process.env.URL}:${process.env.PORT}`))
        })
    }
}

export {Server};