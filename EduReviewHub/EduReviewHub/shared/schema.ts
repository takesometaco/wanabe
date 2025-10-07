import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Учебные заведения (школы и вузы)
export const institutions = pgTable("institutions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  locationType: varchar("location_type", { length: 10 }).notNull(), // "district" или "city"
  locationName: text("location_name").notNull(), // название района или города
  type: varchar("type", { length: 20 }).notNull(), // "school" или "university"
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Учителя
export const teachers = pgTable("teachers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name").notNull(),
  subject: text("subject").notNull(),
  institutionId: varchar("institution_id").notNull().references(() => institutions.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Отзывы
export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  teacherId: varchar("teacher_id").notNull().references(() => teachers.id),
  rating: integer("rating").notNull(), // 1-5
  difficulty: integer("difficulty").notNull(), // 1-5
  gradeReceived: integer("grade_received").notNull(), // 2-5
  comment: text("comment").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const institutionsRelations = relations(institutions, ({ many }) => ({
  teachers: many(teachers),
}));

export const teachersRelations = relations(teachers, ({ one, many }) => ({
  institution: one(institutions, {
    fields: [teachers.institutionId],
    references: [institutions.id],
  }),
  reviews: many(reviews),
}));

export const reviewsRelations = relations(reviews, ({ one }) => ({
  teacher: one(teachers, {
    fields: [reviews.teacherId],
    references: [teachers.id],
  }),
}));

// Insert schemas
export const insertInstitutionSchema = createInsertSchema(institutions).omit({
  id: true,
  createdAt: true,
});

export const insertTeacherSchema = createInsertSchema(teachers).omit({
  id: true,
  createdAt: true,
});

export const insertReviewSchema = createInsertSchema(reviews).omit({
  id: true,
  createdAt: true,
}).extend({
  rating: z.number().min(1).max(5),
  difficulty: z.number().min(1).max(5),
  gradeReceived: z.number().min(2).max(5),
  comment: z.string().min(10, "Отзыв должен содержать минимум 10 символов"),
});

// Types
export type Institution = typeof institutions.$inferSelect;
export type InsertInstitution = z.infer<typeof insertInstitutionSchema>;

export type Teacher = typeof teachers.$inferSelect;
export type InsertTeacher = z.infer<typeof insertTeacherSchema>;

export type Review = typeof reviews.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;

// Extended types with relations for frontend use
export type TeacherWithInstitution = Teacher & {
  institution: Institution;
};

export type TeacherWithStats = TeacherWithInstitution & {
  averageRating: number;
  averageDifficulty: number;
  totalReviews: number;
  ratingDistribution: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
};

export type ReviewWithTeacher = Review & {
  teacher: TeacherWithInstitution;
};
