import path from "path";
import { loadSchemaSync } from "@graphql-tools/load";
import { addResolversToSchema } from "@graphql-tools/schema";
import { GraphQLFileLoader } from "@graphql-tools/graphql-file-loader";

import resolvers from "./resolvers";

const schema = loadSchemaSync(path.join(__dirname, "../.."), {
  // Load the schema from the file system
  loaders: [new GraphQLFileLoader()],
});

const schemaWithResolvers = addResolversToSchema({
  // Add the resolvers to the schema
  schema,
  resolvers,
});

export default schemaWithResolvers; // Export the schema with resolvers