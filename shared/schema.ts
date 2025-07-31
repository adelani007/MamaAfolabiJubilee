import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const rsvps = pgTable("rsvps", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  guests: integer("guests").notNull().default(1),
  message: text("message"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const giftItems = pgTable("gift_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  price: text("price"),
  category: text("category").notNull(),
  isPurchased: integer("is_purchased").notNull().default(0), // 0 = available, 1 = purchased
  purchasedBy: text("purchased_by"),
  purchasedAt: timestamp("purchased_at"),
  priority: integer("priority").notNull().default(1), // 1 = low, 2 = medium, 3 = high
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertRsvpSchema = createInsertSchema(rsvps).omit({
  id: true,
  createdAt: true,
});

export const insertGiftItemSchema = createInsertSchema(giftItems).omit({
  id: true,
  createdAt: true,
  isPurchased: true,
  purchasedBy: true,
  purchasedAt: true,
});

export const updateGiftItemSchema = createInsertSchema(giftItems).pick({
  isPurchased: true,
  purchasedBy: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertRsvp = z.infer<typeof insertRsvpSchema>;
export type Rsvp = typeof rsvps.$inferSelect;

export type InsertGiftItem = z.infer<typeof insertGiftItemSchema>;
export type UpdateGiftItem = z.infer<typeof updateGiftItemSchema>;
export type GiftItem = typeof giftItems.$inferSelect;
