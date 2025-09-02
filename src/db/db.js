
import postgres from "postgres";
import{drizzle} from "drizzle-orm"
const connectionString =
  "postgresql://postgres.phvfiudxvycmjzbvmgos:kamal123kkrtheboos11@aws-1-ap-south-1.pooler.supabase.com:6543/postgres";

 const connection =postgres(connectionString) // postgess is driver
 export const db = drizzle(connection)