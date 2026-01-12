import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

/* 1. SCHEMA (WHAT IS POSSIBLE) */
const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    users: [User!]!
  }
`;

/* 2. RESOLVERS (HOW IT WORKS) */
const resolvers = {
  Query: {
    users: () => {
      return [
        { id: "1", name: "Saad", email: "saad@test.com" },
        { id: "2", name: "Ali", email: "ali@test.com" },
      ];
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`🚀 Server ready at ${url}`);
