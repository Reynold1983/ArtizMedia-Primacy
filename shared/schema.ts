import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const assessmentRequests = pgTable("assessment_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  patientName: text("patient_name").notNull(),
  patientAge: text("patient_age").notNull(),
  careType: text("care_type").notNull(),
  location: text("location").notNull(),
  additionalInfo: text("additional_info"),
  isNri: boolean("is_nri").default(false),
  nriCountry: text("nri_country"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertAssessmentSchema = createInsertSchema(assessmentRequests).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  patientName: z.string().min(2, "Patient name is required"),
  patientAge: z.string().min(1, "Patient age is required"),
  careType: z.string().min(1, "Please select a care type"),
  location: z.string().min(2, "Location is required"),
});

export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;
export type AssessmentRequest = typeof assessmentRequests.$inferSelect;

export const contactInquiries = pgTable("contact_inquiries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertContactSchema = createInsertSchema(contactInquiries).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type InsertContact = z.infer<typeof insertContactSchema>;
export type ContactInquiry = typeof contactInquiries.$inferSelect;

export const franchiseInquiries = pgTable("franchise_inquiries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  preferredLocation: text("preferred_location").notNull(),
  investmentCapacity: text("investment_capacity"),
  experience: text("experience"),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFranchiseSchema = createInsertSchema(franchiseInquiries).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  preferredLocation: z.string().min(2, "Preferred location is required"),
});

export type InsertFranchise = z.infer<typeof insertFranchiseSchema>;
export type FranchiseInquiry = typeof franchiseInquiries.$inferSelect;
