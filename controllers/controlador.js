import valores from '../database/basededatos.js'
import { Persona } from '../models/Persona.js'
import { addPersona, getPersona, removePersonaAt, updatePersonaAt } from '../database/basededatos.js'

//No hace falta controlador como tal, para no confundirnos con el controlador de las API. 
//En resolver se hará el código, si es muy comlicado se deriva a un controlador, como veremos en próximos ejemplos. 
//Por ahora nada.

// const controlador = {
//     funGet : (req, res) => {
//         res.status(200).json({'msg' : 'Gestión del vector', 'valores' : valores})
//     },
//     funGetUnParametro : (req, res) => {
//         let indice = parseInt(req.params.id,10)
//         res.status(200).json({'pos' : parseInt(req.params.id,10), 'persona' : getPersona(indice)})
//     },
//     funPost : (req, res) => {
//         let nuevaPersona = new Persona(req.body.id, req.body.nombre, req.body.edad)

//         addPersona(nuevaPersona);
//         console.log(valores); 
//         res.status(201).json({'msg' : 'Elemento insertado', 'valores' : valores});
//     },
//     funDelete : (req, res) => {
//         let indice = parseInt(req.params.id,10)

//         removePersonaAt(indice);
//         console.log(valores);
//         res.status(202).json({'msg' : 'Elemento borrado', 'valores' : valores});
//     },
//     funPut : (req, res) => {
//         let indice = parseInt(req.params.id,10)
//         let nuevaPersona = new Persona(req.body.id, req.body.nombre, req.body.edad)
        
//         updatePersonaAt(indice, nuevaPersona);
//         res.status(202).json({'msg' : 'Elemento modificado', 'valores' : valores})
//     }

// }

// export default controlador;