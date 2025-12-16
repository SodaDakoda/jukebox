import app from "./app.js";
import db from "./db/client.js";
import { seed } from "./db/seed.js";

const PORT = 3000;

await db.connect();
await seed();

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
