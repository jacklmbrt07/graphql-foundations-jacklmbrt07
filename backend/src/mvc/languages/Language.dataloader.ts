import DataLoader from "dataloader";
import { In, Repository } from "typeorm";

import Language from "./Language.model";

export default function createLanguageLoader(
  langRepository: Repository<Language>
) {
  // 2. Create a DataLoader instance
  return new DataLoader((ids: readonly string[]) => {
    // 3. Fetch languages by ids in batches
    return langRepository.findBy({
      id: In(ids),
    });
  });
}