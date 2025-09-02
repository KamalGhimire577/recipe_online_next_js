import { defineConfig } from "drizzle-kit";

//migretion file 
export default defineConfig({
  schema: "./src/db/schema.js",//ka bat uthaube 
  out: "./drizzle",   // ka lager rakhne
  dialect: "postgresql", // kun language
  dbCredentials: {
    url: "postgresql://postgres.phvfiudxvycmjzbvmgos:kamal123kkrtheboos11@aws-1-ap-south-1.pooler.supabase.com:6543/postgres"
  },
});