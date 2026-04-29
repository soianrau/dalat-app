import { exportPublishedData } from '../src/services/sync.service.js';

async function run() {
  const data = await exportPublishedData();
  console.log(JSON.stringify(data, null, 2));
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});