import { pgTable, uuid, varchar, text, timestamp, json } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: varchar('password', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const proposals = pgTable('proposals', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id),
  prompt: text('prompt').notNull(),
  shortInfo: text('short_info').notNull(),
  expectedBudget: text('expected_budget'),
  timeline: text('timeline'),
  clientTier: text('client_tier').notNull().default('Medium Ticket'),
  devApproach: text('dev_approach').notNull().default('Custom Code'),
  pricingModel: text('pricing_model').notNull().default('Fixed Per Project'),
  templateType: text('template_type').notNull().default('General Proposal'),
  modules: json('modules'),
  chatHistory: json('chat_history'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const settings = pgTable('settings', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().unique().references(() => users.id),
  companyName: varchar('company_name', { length: 255 }),
  website: varchar('website', { length: 255 }),
  companyEmail: varchar('company_email', { length: 255 }),
  phone: varchar('phone', { length: 255 }),
  logoUrl: text('logo_url'),
  primaryColor: varchar('primary_color', { length: 50 }).default('#5B3DF5'),
  userName: varchar('user_name', { length: 255 }),
  // Pricing & Technology fields
  techStack: json('tech_stack'),          // Array of { role: string, hourlyRate: number }
  currency: varchar('currency', { length: 10 }).default('USD'),
  experienceYears: varchar('experience_years', { length: 50 }),
  defaultMarkup: varchar('default_markup', { length: 10 }).default('20'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});


export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Proposal = typeof proposals.$inferSelect;
export type NewProposal = typeof proposals.$inferInsert;
export type Settings = typeof settings.$inferSelect;
export type NewSettings = typeof settings.$inferInsert;
