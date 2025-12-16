import pg from "pg";

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL || "postgres://localhost/jukebox",
});

export default client;
