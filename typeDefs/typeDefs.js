import { gql } from 'graphql-tag';

const typeDefs = gql`

 type Persona {
    id: Int!
    nombre: String!
    edad: Int!
 }

 type Query {
    personas: [Persona]
    persona(id: Int!): Persona
 }

 type Mutation {
    agregarPersona(id:Int!, nombre: String!, edad: Int!): Persona
    eliminarPersona(id: Int!): Boolean
    actualizarPersona(id: Int!, nombre: String, edad: Int): Persona
 }
`
export default typeDefs