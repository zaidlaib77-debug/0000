import { pgTable, serial, text, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const votesTable = pgTable(
  "votes",
  {
    id: serial("id").primaryKey(),
    player: text("player").notNull(), // 'messi' | 'ronaldo'
    country: text("country").notNull().default("Unknown"),
    countryCode: text("country_code").notNull().default("XX"),
    ipHash: text("ip_hash").notNull(),
    voteToken: text("vote_token").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("votes_player_idx").on(table.player),
    index("votes_country_idx").on(table.country),
    index("votes_ip_hash_idx").on(table.ipHash),
    index("votes_vote_token_idx").on(table.voteToken),
  ],
);

export const insertVoteSchema = createInsertSchema(votesTable).omit({
  id: true,
  createdAt: true,
});
export type InsertVote = z.infer<typeof insertVoteSchema>;
export type Vote = typeof votesTable.$inferSelect;
