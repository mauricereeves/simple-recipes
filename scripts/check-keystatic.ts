// Loads every recipe through Keystatic's own schema to make sure the editor can open it.
import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../keystatic.config.ts';

const reader = createReader(process.cwd(), { ...keystaticConfig, storage: { kind: 'local' } });
const slugs = await reader.collections.recipes.list();
let failed = 0;
for (const slug of slugs) {
  try {
    const r = await reader.collections.recipes.readOrThrow(slug);
    console.log(`ok  ${slug}  (${r.ingredients.length} ingredients)`);
  } catch (e) {
    failed++;
    console.log(`ERR ${slug}: ${(e as Error).message}`);
  }
}
process.exit(failed ? 1 : 0);
