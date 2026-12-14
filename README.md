

# 📌 Introducción a GraphQL

## ¿Qué es GraphQL?

GraphQL es un **lenguaje de consultas para APIs** y un **runtime** para ejecutarlas, desarrollado por Facebook. Permite a los clientes solicitar **exactamente los datos que necesitan**, ni más ni menos, a través de un **único endpoint**.

A diferencia de REST, donde el servidor define la estructura de las respuestas, en GraphQL es el **cliente quien decide qué datos quiere recibir**, basándose en un **esquema tipado**.

### Características principales
- Un solo endpoint (por ejemplo: `/graphql`)
- Esquema fuertemente tipado (SDL)
- Queries, Mutations y (opcionalmente) Subscriptions
- Documentación autogenerada
- Evolución de la API sin versionado

---

# 🔄 GraphQL vs REST

## Comparativa general

| Característica | GraphQL | REST |
|----------------|--------|------|
| Endpoints | Uno solo | Múltiples |
| Obtención de datos | Precisa | Puede haber overfetching |
| Tipado | Fuerte | No obligatorio |
| Versionado | No necesario | Común (v1, v2, etc.) |
| Caché HTTP | Complejo | Nativo |
| Curva de aprendizaje | Media / Alta | Baja |

---

## ✅ Ventajas de GraphQL frente a REST

### 1. Obtención precisa de datos
El cliente solicita solo los campos necesarios, evitando:
- **Overfetching** (datos innecesarios)
- **Underfetching** (falta de datos)

### 2. Reducción de múltiples solicitudes
Con GraphQL se pueden obtener datos relacionados en **una sola query**, en lugar de múltiples endpoints REST.

### 3. Mayor flexibilidad en el cliente
Los clientes definen la estructura de la respuesta sin depender de cambios en el backend.

### 4. Ideal para aplicaciones móviles
Menos datos transferidos y menos llamadas HTTP → mejor rendimiento en redes limitadas.

### 5. Tipado y documentación integrada
El esquema GraphQL funciona como:
- Contrato entre cliente y servidor
- Documentación automática
- Validación en tiempo de ejecución

### 6. Evolución sin versionado
Se pueden añadir nuevos campos sin romper clientes existentes.

---

## ❌ Inconvenientes de GraphQL frente a REST

### 1. Mayor complejidad en el backend
Requiere:
- Definir esquemas
- Crear resolvers
- Manejar permisos y validaciones

### 2. Problemas de rendimiento
Consultas muy profundas o complejas pueden afectar al rendimiento si no se limitan.

### 3. Cacheo más complejo
GraphQL no aprovecha directamente:
- Caché HTTP
- CDN
Se necesitan soluciones como Apollo Client o Relay.

### 4. Seguridad y control de acceso
Las consultas dinámicas requieren:
- Validación de profundidad
- Control de campos accesibles
- Protección contra queries costosas

### 5. Curva de aprendizaje más alta
Es necesario aprender:
- SDL
- Queries
- Mutations
- Resolvers

### 6. No siempre es necesario
Para APIs CRUD simples, REST suele ser más rápido de implementar.

---

## 🧭 ¿Cuándo usar GraphQL o REST?

### Usa GraphQL si:
- Tienes interfaces complejas
- Múltiples clientes (web, mobile, desktop)
- Necesitas flexibilidad y escalabilidad
- Quieres evitar versionado

### Usa REST si:
- Tu API es simple (CRUD)
- Quieres cacheo HTTP nativo
- Buscas rapidez y simplicidad

---

# 🧪 Explicación del ejemplo con GraphQL y Apollo Server

## 1️⃣ Configuración del servidor

El servidor utiliza:
- **Express** como framework HTTP
- **Apollo Server** para GraphQL
- **dotenv** para variables de entorno
- **CORS** y JSON middleware

```js
this.graphQLPath = '/graphql';
````

Todo GraphQL se expone en un **único endpoint**.

---

## 2️⃣ Esquema GraphQL (typeDefs)

El esquema define **qué datos existen** y **qué operaciones están permitidas**.

### Tipo `Persona`

```graphql
type Persona {
  id: Int!
  nombre: String!
  edad: Int!
}
```

Define la estructura del objeto `Persona`.

---

### Queries

```graphql
type Query {
  personas: [Persona]
  persona(id: Int!): Persona
}
```

* `personas`: obtiene todas las personas
* `persona`: obtiene una persona por ID

---

### Mutations

```graphql
type Mutation {
  agregarPersona(id: Int!, nombre: String!, edad: Int!): Persona
  eliminarPersona(id: Int!): Boolean
  actualizarPersona(id: Int!, nombre: String, edad: Int): Persona
}
```

Permiten:

* Crear
* Eliminar
* Actualizar personas

---

## 3️⃣ Resolvers

Los **resolvers** conectan el esquema con la lógica real.

Ejemplo:

```js
personas: () => {
  return getPersonas();
}
```

* Cada campo del schema tiene una función asociada
* Se encargan de devolver los datos correctos

---

## 4️⃣ Capa de datos (simulación de base de datos)

Se utiliza un array en memoria:

```js
let valores = [
  new Persona(0, 'Noelia', 18),
  new Persona(1, 'Jaime', 20)
];
```

Funciones CRUD:

* `addPersona`
* `getPersona`
* `getPersonas`
* `removePersona`
* `updatePersona`

Esto simula el comportamiento de una base de datos real.

---

## 5️⃣ Manejo de errores en Apollo Server

Se usa un **plugin personalizado** para controlar el formato de errores:

```js
plugins: [{
  async requestDidStart() {
    return {
      async willSendResponse({ response, errors }) {
        if (errors) {
          response.body.singleResult.errors = errors.map(err => ({
            message: err.message
          }));
        }
      }
    }
  }
}]
```

Esto permite:

* Respuestas de error más limpias
* Mayor control del output

---

## 6️⃣ Flujo completo de una petición

1. El cliente envía una query a `/graphql`
2. Apollo valida la query contra el schema
3. Se ejecuta el resolver correspondiente
4. Se accede a la capa de datos
5. Se devuelve la respuesta en JSON

---

## ▶️ Ejecución del ejemplo

1. Instala dependencias:
   ```bash
   npm install
   ```
2. Revisa el archivo `.env`:
   ```env
   PORT=9090
   URL="http://localhost"
   ```
3. Inicia el servidor:
   ```bash
   npm run dev
   ```
4. Endpoints disponibles:
   - Cliente web: `http://localhost:9090/`
   - API GraphQL: `http://localhost:9090/graphql`

## 🧪 Cómo probar la API

Puedes probar el ejemplo de dos formas:

- **Cliente web incluido**: abre `http://localhost:9090/` y usa los botones para lanzar queries y mutations.
- **Postman**: importa la colección `GraphQL solo.postman_collection.json`.

### Ejemplos de consultas

```graphql
query {
  personas {
    id
    nombre
    edad
  }
}
```

```graphql
query ($id: Int!) {
  persona(id: $id) {
    id
    nombre
    edad
  }
}
```

### Ejemplos de mutaciones

```graphql
mutation {
  agregarPersona(id: 4, nombre: "Ana", edad: 25) {
    id
    nombre
    edad
  }
}
```

```graphql
mutation {
  actualizarPersona(id: 4, nombre: "Ana María", edad: 26) {
    id
    nombre
    edad
  }
}
```

```graphql
mutation {
  eliminarPersona(id: 4)
}
```

## ⚠️ Observaciones

- Los datos se guardan en memoria, por lo que se pierden al reiniciar el servidor.
- La API valida casos básicos como IDs duplicados o personas inexistentes.
- En GraphQL, aunque ocurra un error, la respuesta suele devolverse en JSON con una propiedad `errors`.
- Este ejemplo usa Apollo Server con Express y un único endpoint (`/graphql`), lo que simplifica la organización de la API.

## 📌 Conclusión

Este ejemplo muestra un **CRUD completo con GraphQL**, usando:

* Un esquema tipado
* Queries y Mutations
* Apollo Server + Express
* Separación clara de responsabilidades

Es un caso ideal para entender cómo GraphQL reemplaza múltiples endpoints REST por **una API flexible y tipada**.

---
