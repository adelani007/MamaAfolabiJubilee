import { users, rsvps, giftItems, type User, type InsertUser, type Rsvp, type InsertRsvp, type GiftItem, type InsertGiftItem, type UpdateGiftItem } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // RSVP methods
  createRsvp(rsvp: InsertRsvp): Promise<Rsvp>;
  getAllRsvps(): Promise<Rsvp[]>;
  getRsvpById(id: string): Promise<Rsvp | undefined>;
  getRsvpByEmail(email: string): Promise<Rsvp | undefined>;
  
  // Gift registry methods
  createGiftItem(giftItem: InsertGiftItem): Promise<GiftItem>;
  getAllGiftItems(): Promise<GiftItem[]>;
  getGiftItemById(id: string): Promise<GiftItem | undefined>;
  updateGiftItem(id: string, updates: UpdateGiftItem): Promise<GiftItem>;
  deleteGiftItem(id: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createRsvp(insertRsvp: InsertRsvp): Promise<Rsvp> {
    const [rsvp] = await db
      .insert(rsvps)
      .values(insertRsvp)
      .returning();
    return rsvp;
  }

  async getAllRsvps(): Promise<Rsvp[]> {
    return await db.select().from(rsvps);
  }

  async getRsvpById(id: string): Promise<Rsvp | undefined> {
    const [rsvp] = await db.select().from(rsvps).where(eq(rsvps.id, id));
    return rsvp || undefined;
  }

  async getRsvpByEmail(email: string): Promise<Rsvp | undefined> {
    const [rsvp] = await db.select().from(rsvps).where(eq(rsvps.email, email));
    return rsvp || undefined;
  }

  async createGiftItem(insertGiftItem: InsertGiftItem): Promise<GiftItem> {
    const [giftItem] = await db
      .insert(giftItems)
      .values(insertGiftItem)
      .returning();
    return giftItem;
  }

  async getAllGiftItems(): Promise<GiftItem[]> {
    return await db.select().from(giftItems);
  }

  async getGiftItemById(id: string): Promise<GiftItem | undefined> {
    const [giftItem] = await db.select().from(giftItems).where(eq(giftItems.id, id));
    return giftItem || undefined;
  }

  async updateGiftItem(id: string, updates: UpdateGiftItem): Promise<GiftItem> {
    const updateData: any = { ...updates };
    if (updates.isPurchased === 1) {
      updateData.purchasedAt = new Date();
    }
    
    const [giftItem] = await db
      .update(giftItems)
      .set(updateData)
      .where(eq(giftItems.id, id))
      .returning();
    return giftItem;
  }

  async deleteGiftItem(id: string): Promise<boolean> {
    const result = await db.delete(giftItems).where(eq(giftItems.id, id));
    return result.rowCount > 0;
  }
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private rsvps: Map<string, Rsvp>;
  private giftItems: Map<string, GiftItem>;

  constructor() {
    this.users = new Map();
    this.rsvps = new Map();
    this.giftItems = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createRsvp(insertRsvp: InsertRsvp): Promise<Rsvp> {
    const id = randomUUID();
    const rsvp: Rsvp = {
      ...insertRsvp,
      id,
      createdAt: new Date(),
    };
    this.rsvps.set(id, rsvp);
    return rsvp;
  }

  async getAllRsvps(): Promise<Rsvp[]> {
    return Array.from(this.rsvps.values());
  }

  async getRsvpById(id: string): Promise<Rsvp | undefined> {
    return this.rsvps.get(id);
  }

  async getRsvpByEmail(email: string): Promise<Rsvp | undefined> {
    return Array.from(this.rsvps.values()).find(
      (rsvp) => rsvp.email === email,
    );
  }

  async createGiftItem(insertGiftItem: InsertGiftItem): Promise<GiftItem> {
    const id = randomUUID();
    const giftItem: GiftItem = {
      ...insertGiftItem,
      id,
      isPurchased: 0,
      purchasedBy: null,
      purchasedAt: null,
      createdAt: new Date(),
    };
    this.giftItems.set(id, giftItem);
    return giftItem;
  }

  async getAllGiftItems(): Promise<GiftItem[]> {
    return Array.from(this.giftItems.values());
  }

  async getGiftItemById(id: string): Promise<GiftItem | undefined> {
    return this.giftItems.get(id);
  }

  async updateGiftItem(id: string, updates: UpdateGiftItem): Promise<GiftItem> {
    const existing = this.giftItems.get(id);
    if (!existing) {
      throw new Error('Gift item not found');
    }
    
    const updated: GiftItem = {
      ...existing,
      ...updates,
      purchasedAt: updates.isPurchased === 1 ? new Date() : existing.purchasedAt,
    };
    
    this.giftItems.set(id, updated);
    return updated;
  }

  async deleteGiftItem(id: string): Promise<boolean> {
    return this.giftItems.delete(id);
  }
}

export const storage = new DatabaseStorage();
