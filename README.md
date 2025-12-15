# Node.js GraphQL Server (Polka Version)

![Node.js](https://img.shields.io/badge/node-%3E%3D22-green)
![GraphQL](https://img.shields.io/badge/graphql-16.x-blue)
![Polka](https://img.shields.io/badge/polka-0.5.x-lightgrey)
![GraphiQL](https://img.shields.io/badge/graphiql-embedded-yellow)
![Render](https://img.shields.io/badge/render-deployed-brightgreen)

A minimal **pure Node.js GraphQL server** using:

- **Polka** – lightweight HTTP server for routing `/` and `/graphql`  
- **@polka/parse** – JSON middleware for parsing GraphQL POST requests  
- Official **graphql** package for executing queries and mutations  
- Embedded **GraphiQL UI** at `/` for interactive queries  
- In-memory demo data for `User` objects and `sendMessage` mutation  
- Fully written in **TypeScript**, no additional frameworks

---

## Run Locally

1. Install dependencies:

```
npm install
```

2. Run the server:

```
npm run dev
```

3. Open GraphiQL:

[http://localhost:8080/](http://localhost:8080/)

---

## Endpoints

| Path       | Method | Description                     |
|------------|--------|---------------------------------|
| `/graphql` | POST   | Main GraphQL endpoint           |
| `/`        | GET    | GraphiQL UI for interactive use |

---

## GraphQL Queries (Examples)

### 1. Hello query

```
{
  hello
}
```

### 2. Get all users

```
{
  users {
    id
    name
    email
  }
}
```

### 3. Get a single user by ID

```
{
  user(id: "2") {
    id
    name
    email
  }
}
```

---

## GraphQL Mutation

### Send a message

```
mutation {
  sendMessage(message: "Hello world!") {
    message
    timestamp
  }
}
```

---

## Curl Examples

### Query Hello

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"{ hello }\"}"
```

### Query All Users

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"{ users { id name email } }\"}"
```

### Query Single User

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"{ user(id: \\\"2\\\") { id name email } }\"}"
```

### Mutation: Send Message

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"mutation { sendMessage(message: \\\"Hello from curl\\\") { message timestamp } }\"}"
```

---

## Features

- **GraphQL Queries**: `hello`, `users`, `user(id: ID)`  
- **GraphQL Mutation**: `sendMessage(message: String)`  
- **Interactive GraphiQL UI** at `/`  
- Runs on **Polka** HTTP server with JSON parsing middleware  
- Fully deployable on **Render.com**  

---

## Technology Stack

- **Node.js >=22** – JavaScript runtime  
- **Polka** – Lightweight HTTP server  
- **@polka/parse** – Middleware for JSON body parsing  
- **graphql 16.x** – Official GraphQL implementation for Node.js  
- **GraphiQL** – Embedded interactive IDE  
- **TypeScript** – Strict type-checking and compiler options  
- **Render.com** – Zero-config deployment

---

## Deploy in 10 seconds

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)
