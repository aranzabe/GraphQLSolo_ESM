import 'dotenv/config'; 
import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
// import { expressMiddleware } from '@apollo/server/express4'
import { expressMiddleware } from '@as-integrations/express5';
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
        /*
        - typeDefs: define los tipos, consultas y mutaciones permitidos en GraphQL.
        - resolvers: contiene las funciones que ejecutan las consultas y mutaciones.
        - plugins: permite añadir funcionalidades al ciclo de vida de las peticiones GraphQL.
        */
        this.serverGraphQL = new ApolloServer({
            typeDefs,
            resolvers,
            plugins: [
                {
                    async requestDidStart() { //Este método se ejecuta cuando Apollo Server comienza a procesar una petición GraphQL. 
                                              //Devuelve un objeto con otros métodos que se ejecutarán en momentos posteriores de esa misma petición.
                        return {
                            async willSendResponse({ response, errors }) {
                                /*
                                Este método se ejecuta justo antes de enviar la respuesta GraphQL al cliente.
                                Recibe información de la petición. Aquí utilizas la desestructuración de objetos de JavaScript para obtener dos propiedades:
                                - response: contiene la respuesta que Apollo va a enviar.
                                - errors: contiene los errores producidos durante la ejecución de GraphQL, si los hay.
                                */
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


    /*
    Este método se encarga de conectar Apollo Server con Express, de manera que las peticiones GraphQL que lleguen a una determinada ruta sean gestionadas por Apollo.
    */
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