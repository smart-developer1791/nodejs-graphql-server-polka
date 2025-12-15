import polka from 'polka';
import { graphql, buildSchema } from 'graphql';
import { json } from '@polka/parse';

// ---------------------------
// GraphQL Schema Definition
// Using SDL (Schema Definition Language)
// ---------------------------
const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Message {
    message: String!
    timestamp: String!
  }

  type Query {
    hello: String!
    users: [User!]!
    user(id: ID!): User
  }

  type Mutation {
    sendMessage(message: String!): Message!
  }
`);

// ---------------------------
// In-memory sample database
// ---------------------------
const USERS = [
  { id: '1', name: 'Alice', email: 'alice@example.com' },
  { id: '2', name: 'Bob', email: 'bob@example.com' },
  { id: '3', name: 'Carol', email: 'carol@example.com' },
];

// ---------------------------
// Root resolvers for queries and mutations
// ---------------------------
const root = {
  hello: () => 'Hello from GraphQL!',
  users: () => USERS,
  user: ({ id }: { id: string }) => USERS.find(u => u.id === id),
  sendMessage: ({ message }: { message: string }) => ({
    message,
    timestamp: new Date().toISOString(),
  }),
};

// ---------------------------
// Embedded GraphiQL UI (served at `/`)
// ---------------------------
const graphiqlHTML = `
<!DOCTYPE html>
<html>
  <head>
    <title>Node.js GraphQL Server</title>
    <link href="https://unpkg.com/graphiql@2.2.0/graphiql.min.css" rel="stylesheet" />
  </head>
  <body style="margin:0; height:100vh;">
    <div id="graphiql" style="height:100vh;"></div>
    <script src="https://unpkg.com/react@18.2.0/umd/react.production.min.js"></script>
    <script src="https://unpkg.com/react-dom@18.2.0/umd/react-dom.production.min.js"></script>
    <script src="https://unpkg.com/graphiql@2.2.0/graphiql.min.js"></script>
    <script>
      const graphQLFetcher = graphQLParams =>
        fetch('/graphql', {
          method: 'post',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(graphQLParams),
        }).then(response => response.json());

      ReactDOM.render(
        React.createElement(GraphiQL, { fetcher: graphQLFetcher }),
        document.getElementById('graphiql')
      );
    </script>
  </body>
</html>
`;

// ---------------------------
// Create Polka server
// ---------------------------
const app = polka();

// Serve GraphiQL UI
app.get('/', (_req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.end(graphiqlHTML);
});

// Handle GraphQL POST requests
// json() middleware parses the JSON body and attaches it to req.body
app.post('/graphql', json(), async (req, res) => {
  try {
    const { query, variables } = req.body; // Extract query and variables from the request body

    // Execute the GraphQL query using the schema, resolvers, and any variables
    const result = await graphql({
      schema,
      source: query,
      rootValue: root,
      variableValues: variables,
    });

    // Send the result back as JSON
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(result));
  } catch (err) {
    // Handle errors and return a 400 status code with error details
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: String(err) }));
  }
});

// ---------------------------
// Start server
// ---------------------------
const PORT = 8080;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}/`);
});
