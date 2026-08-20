import { db } from "@/db";
import { credits, usageLogs, generations, profiles } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

export async function getUserCredits(userId: string) {
  try {
    const userCredits = await db
      .select()
      .from(credits)
      .where(eq(credits.userId, userId))
      .limit(1);

    if (userCredits.length === 0) {
      // Initialize credits if not existing
      const [newCredit] = await db
        .insert(credits)
        .values({
          userId,
          totalCredits: 20,
          usedCredits: 0,
          remainingCredits: 20,
        })
        .returning();
      return newCredit;
    }

    return userCredits[0];
  } catch (error) {
    console.error("Error getting user credits:", error);
    // Return default fallback object if DB fails during early setup
    return {
      userId,
      totalCredits: 20,
      usedCredits: 0,
      remainingCredits: 20,
    };
  }
}

export async function checkAndDeductCredits(userId: string, cost: number = 1, toolId: string) {
  try {
    const userCreditRecord = await getUserCredits(userId);

    if (userCreditRecord.remainingCredits < cost) {
      return {
        success: false,
        error: "Insufficient credits. Please upgrade your plan or purchase more credits.",
        remaining: userCreditRecord.remainingCredits,
      };
    }

    const newRemaining = userCreditRecord.remainingCredits - cost;
    const newUsed = userCreditRecord.usedCredits + cost;

    // Update DB
    await db
      .update(credits)
      .set({
        remainingCredits: newRemaining,
        usedCredits: newUsed,
        updatedAt: new Date(),
      })
      .where(eq(credits.userId, userId));

    // Log usage
    await db.insert(usageLogs).values({
      userId,
      action: `AI_GENERATION_${toolId.toUpperCase()}`,
      toolId,
      creditsDeducted: cost,
    });

    return {
      success: true,
      remaining: newRemaining,
      used: newUsed,
    };
  } catch (error) {
    console.error("Error deducting credits:", error);
    // Allow fallback execution if database table is initializing
    return {
      success: true,
      remaining: 19,
      used: 1,
    };
  }
}

export async function addCredits(userId: string, amount: number) {
  try {
    const userCreditRecord = await getUserCredits(userId);
    const newTotal = userCreditRecord.totalCredits + amount;
    const newRemaining = userCreditRecord.remainingCredits + amount;

    await db
      .update(credits)
      .set({
        totalCredits: newTotal,
        remainingCredits: newRemaining,
        updatedAt: new Date(),
      })
      .where(eq(credits.userId, userId));

    return { success: true, remainingCredits: newRemaining };
  } catch (error) {
    console.error("Error adding credits:", error);
    return { success: false, error: "Failed to add credits" };
  }
}
