import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const countdowns = pgTable("countdowns", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  targetDate: timestamp("target_date", { mode: "string" }).notNull(),
  theme: text("theme").notNull().default("midnight"),
  fontFamily: text("font_family").notNull().default("Inter"),
  customBgColor: text("custom_bg_color"),
  customTextColor: text("custom_text_color"),
  customAccentColor: text("custom_accent_color"),
});

export const insertCountdownSchema = createInsertSchema(countdowns).omit({
  id: true,
});

export type InsertCountdown = z.infer<typeof insertCountdownSchema>;
export type Countdown = typeof countdowns.$inferSelect;
