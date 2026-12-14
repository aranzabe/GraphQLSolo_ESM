import { Persona } from '../models/Persona.js';

let valores = [
    new Persona(0, 'Miguel', 18),
    new Persona(1, 'Francisco', 20),
    new Persona(2, 'Daniel', 21),
    new Persona(3, 'Juan', 22)
];

const addPersona = (p) => {
    try {
        if (valores.some(persona => persona.id === p.id)) {
            throw new Error(`Ya existe una persona con el ID ${p.id}`);
        }
        valores.push(p);
    } catch (error) {
        throw new Error("Error al agregar la persona: " + error.message);
    }
};

const getPersona = (id) => {
    try {
        const persona = valores.find(persona => persona.id === id);
        if (!persona) throw new Error(`Persona con ID ${id} no encontrada.`);
        return persona;
    } catch (error) {
        throw new Error(error.message);
    }
};

const getPersonas = () => {
    return valores;
};

const removePersona = (id) => {
    try {
        const persona = getPersona(id); 
        valores = valores.filter(p => p.id !== id);
        return persona;
    } catch (error) {
        throw new Error(error.message);
    }
};

const updatePersona = (id, p) => {
    try {
        const index = valores.findIndex(persona => persona.id === id);
        if (index === -1) throw new Error(`Persona con ID ${id} no encontrada.`);
        
        valores[index] = new Persona(id, p.nombre || valores[index].nombre, p.edad || valores[index].edad);
        return valores[index];
    } catch (error) {
        throw new Error(error.message);
    }
};

export {
    valores,
    addPersona,
    getPersona,
    getPersonas,
    removePersona,
    updatePersona
};
