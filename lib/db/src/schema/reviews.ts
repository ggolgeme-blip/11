import { pgTable, text, serial, integer, timestamp, index } from "drizzle-orm/pg-core";
import { z } from "zod";

export const reviewsTable = pgTable(
  "wireon_reviews",
  {
    id: serial("id").primaryKey(),
    nick: text("nick").notNull(),
    rating: integer("rating").notNull(),
    text: text("text").notNull(),
    ip: text("ip"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => ({
    createdAtIdx: index("wireon_reviews_created_at_idx").on(t.createdAt),
  }),
);

export const insertReviewSchema = z.object({
  nick: z.string().trim().min(1).max(32),
  rating: z.number().int().min(1).max(5),
  text: z.string().trim().min(5).max(500),
});

export type Review = typeof reviewsTable.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;
