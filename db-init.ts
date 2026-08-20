import { db } from "@/db";
import { sql } from "drizzle-orm";

let initialized = false;

export async function ensureTablesExist() {
  if (initialized) return;
  try {
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS profiles (
        id VARCHAR(255) PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        name TEXT NOT NULL DEFAULT 'User',
        role VARCHAR(50) NOT NULL DEFAULT 'user',
        plan VARCHAR(50) NOT NULL DEFAULT 'free',
        avatar_url TEXT,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS credits (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id VARCHAR(255) NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
        total_credits INT NOT NULL DEFAULT 20,
        used_credits INT NOT NULL DEFAULT 0,
        remaining_credits INT NOT NULL DEFAULT 20,
        last_refill_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS generations (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id VARCHAR(255) NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
        tool_id VARCHAR(100) NOT NULL,
        tool_name VARCHAR(255) NOT NULL,
        input_data JSONB NOT NULL,
        output_data JSONB NOT NULL,
        credits_used INT NOT NULL DEFAULT 1,
        is_saved BOOLEAN NOT NULL DEFAULT false,
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS subscriptions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id VARCHAR(255) NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
        status VARCHAR(50) NOT NULL DEFAULT 'active',
        plan_tier VARCHAR(50) NOT NULL DEFAULT 'free',
        stripe_customer_id VARCHAR(255),
        stripe_subscription_id VARCHAR(255),
        current_period_start TIMESTAMP DEFAULT NOW(),
        current_period_end TIMESTAMP,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS usage_logs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id VARCHAR(255) NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
        action VARCHAR(100) NOT NULL,
        tool_id VARCHAR(100),
        credits_deducted INT NOT NULL DEFAULT 0,
        ip_address VARCHAR(45),
        user_agent TEXT,
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);
    initialized = true;
  } catch (error) {
    console.error("Error ensuring database tables exist:", error);
  }
}
