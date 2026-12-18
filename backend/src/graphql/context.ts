import ApiDataSource from "../database/ApiDataSource";
import Language from "../mvc/languages/Language.model";
import createLanguageLoader from "../mvc/languages/Language.dataloader";
import { GraphQAppContext } from "../types";

export default async function createGraphQLContext(): Promise<GraphQAppContext> {
  const langRepository = ApiDataSource.getRepository(Language);
  return {
    dataLoaders: {
      languageLoader: createLanguageLoader(langRepository),
    },
  };
}