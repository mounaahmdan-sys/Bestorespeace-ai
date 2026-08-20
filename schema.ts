import { pgTable, text, timestamp, integer, jsonb, boolean, varchar, uuid } from "drizzle-orm/pg-core";

// Profiles table
export const profiles = pgTable("profiles", {
  id: varchar("id", { length: 255 }).primaryKey(), // matches auth user ID or generated string
  email: varchar("email", { length: 255 }).notNull().unique(),
  name: text("name").notNull().default("User"),
  role: varchar("role", { length: 50 }).notNull().default("user"), // 'user' | 'admin'
  plan: varchar("plan", { length: 50 }).notNull().default("free"), // 'free' | 'pro'
  avatarUrl: text("avatar_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Credits table
export const credits = pgTable("credits", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull().references(() => profiles.id, { onDelete: "cascade" }),
  totalCredits: integer("total_credits").notNull().default(20),
  usedCredits: integer("used_credits").notNull().default(0),
  remainingCredits: integer("remaining_credits").notNull().default(20),
  lastRefillAt: timestamp("last_refill_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Generations table
export const generations = pgTable("generations", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull().references(() => profiles.id, { onDelete: "cascade" }),
  toolId: varchar("tool_id", { length: 100 }).notNull(),
  toolName: varchar("tool_name", { length: 255 }).notNull(),
  inputData: jsonb("input_data").notNull(),
  outputData: jsonb("output_data").notNull(),
  creditsUsed: integer("credits_used").notNull().default(1),
  isSaved: boolean("is_saved").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Subscriptions table
export const subscriptions = pgTable("subscriptions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull().references(() => profiles.id, { onDelete: "cascade" }),
  status: varchar("status", { length: 50 }).notNull().default("active"), // 'active' | 'canceled' | 'past_due'
  planTier: varchar("plan_tier", { length: 50 }).notNull().default("free"), // 'free' | 'pro'
  stripeCustomerId: varchar("stripe_customer_id", { length: 255 }),
  stripeSubscriptionId: varchar("stripe_subscription_id", { length: 255 }),
  currentPeriodStart: timestamp("current_period_start").defaultNow(),
  currentPeriodEnd: timestamp("current_period_end"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Usage Logs table
export const usageLogs = pgTable("usage_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull().references(() => profiles.id, { onDelete: "cascade" }),
  action: varchar("action", { length: 100 }).notNull(),
  toolId: varchar("tool_id", { length: 100 }),
  creditsDeducted: integer("credits_deducted").notNull().default(0),
  ipAddress: varchar("ip_address", { length: 45 }),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
