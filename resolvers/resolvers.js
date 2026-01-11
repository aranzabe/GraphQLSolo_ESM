import { addPersona, getPersona, removePersona, updatePersona, getPersonas } from '../database/basededatos.js';
import { Persona } from '../models/Persona.js';

const resolvers = {
    Query: {
        personas: () => {
            try {
                return getPersonas();
            } catch (error) {
                throw new Error("Error al obtener las personas.");
            }
        },
        persona: (_, { id }) => {
            try {
                return getPersona(id);
            } catch (error) {
                throw new Error(error.message);
            }
        }
    },
    Mutation: {
        agregarPersona: (_, { id, nombre, edad = 0 }) => {
            try {
                const persona = new Persona(id, nombre, edad);
                addPersona(persona);
                return persona;
            } catch (error) {
                throw new Error("Error al agregar la persona.");
            }
        },
        eliminarPersona: (_, { id }) => {
            try {
                removePersona(id);
                return true;
            } catch (error) {
                throw new Error(error.message);
            }
        },
        actualizarPersona: (_, { id, nombre, edad }) => {
            try {
                const personaActualizada = new Persona(id, nombre, edad);
                return updatePersona(id, personaActualizada);
            } catch (error) {
                throw new Error(error.message);
            }
        }
    }
};

export default resolvers;
