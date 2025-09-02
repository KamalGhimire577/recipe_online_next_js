

import { pgTable ,serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

 

 export const recipes= pgTable("recipes", {
   id: serial("id").primaryKey(), // acess garna id : ra database ko column chi serial("id")
   name: varchar("name", { length: 50 }).notNull(),
   description: text("description").notNull(),
   subname :varchar("subname",{length:100}),
   createdAt : timestamp("createdAt").default(sql`CURRENT_TIMESTAMP`),
   updatedAt : timestamp("updatedAt").default(sql`CURRENT_TIMESTAMP`)

 });
 export const users = pgTable("users", {
   id: serial("id").primaryKey(),
   email: varchar("email").notNull().unique(),
   username: varchar("username").notNull(),
   createdAt: timestamp("createdAt").default(sql`CURRENT_TIMESTAMP`),
   updatedAt: timestamp("updatedAt").default(sql`CURRENT_TIMESTAMP`)
 });