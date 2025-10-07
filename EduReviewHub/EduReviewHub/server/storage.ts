// Referenced from javascript_database integration blueprint
import {
  institutions,
  teachers,
  reviews,
  type Institution,
  type InsertInstitution,
  type Teacher,
  type InsertTeacher,
  type Review,
  type InsertReview,
  type TeacherWithInstitution,
  type TeacherWithStats,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql } from "drizzle-orm";

export interface IStorage {
  // Institutions
  getAllInstitutions(): Promise<Institution[]>;
  getInstitution(id: string): Promise<Institution | undefined>;
  createInstitution(data: InsertInstitution): Promise<Institution>;
  
  // Teachers
  getAllTeachersWithStats(): Promise<TeacherWithStats[]>;
  getTeacherWithStats(id: string): Promise<TeacherWithStats | undefined>;
  createTeacher(data: InsertTeacher): Promise<Teacher>;
  
  // Reviews
  getReviewsByTeacher(teacherId: string): Promise<Review[]>;
  createReview(data: InsertReview): Promise<Review>;
}

export class DatabaseStorage implements IStorage {
  // Institutions
  async getAllInstitutions(): Promise<Institution[]> {
    return await db.select().from(institutions).orderBy(institutions.name);
  }

  async getInstitution(id: string): Promise<Institution | undefined> {
    const [institution] = await db
      .select()
      .from(institutions)
      .where(eq(institutions.id, id));
    return institution || undefined;
  }

  async createInstitution(data: InsertInstitution): Promise<Institution> {
    const [institution] = await db
      .insert(institutions)
      .values(data)
      .returning();
    return institution;
  }

  // Teachers
  async getAllTeachersWithStats(): Promise<TeacherWithStats[]> {
    const teachersData = await db
      .select({
        teacher: teachers,
        institution: institutions,
      })
      .from(teachers)
      .leftJoin(institutions, eq(teachers.institutionId, institutions.id))
      .orderBy(teachers.fullName);

    const teachersWithStats: TeacherWithStats[] = [];

    for (const { teacher, institution } of teachersData) {
      if (!institution) continue;

      const teacherReviews = await db
        .select()
        .from(reviews)
        .where(eq(reviews.teacherId, teacher.id));

      const stats = this.calculateStats(teacherReviews);

      teachersWithStats.push({
        ...teacher,
        institution,
        ...stats,
      });
    }

    return teachersWithStats;
  }

  async getTeacherWithStats(id: string): Promise<TeacherWithStats | undefined> {
    const [result] = await db
      .select({
        teacher: teachers,
        institution: institutions,
      })
      .from(teachers)
      .leftJoin(institutions, eq(teachers.institutionId, institutions.id))
      .where(eq(teachers.id, id));

    if (!result || !result.institution) return undefined;

    const teacherReviews = await db
      .select()
      .from(reviews)
      .where(eq(reviews.teacherId, id));

    const stats = this.calculateStats(teacherReviews);

    return {
      ...result.teacher,
      institution: result.institution,
      ...stats,
    };
  }

  async createTeacher(data: InsertTeacher): Promise<Teacher> {
    const [teacher] = await db
      .insert(teachers)
      .values(data)
      .returning();
    return teacher;
  }

  // Reviews
  async getReviewsByTeacher(teacherId: string): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(eq(reviews.teacherId, teacherId))
      .orderBy(desc(reviews.createdAt));
  }

  async createReview(data: InsertReview): Promise<Review> {
    const [review] = await db
      .insert(reviews)
      .values(data)
      .returning();
    return review;
  }

  // Helper method to calculate teacher statistics
  private calculateStats(teacherReviews: Review[]) {
    const totalReviews = teacherReviews.length;
    
    if (totalReviews === 0) {
      return {
        averageRating: 0,
        averageDifficulty: 0,
        totalReviews: 0,
        ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      };
    }

    const sumRating = teacherReviews.reduce((sum, r) => sum + r.rating, 0);
    const sumDifficulty = teacherReviews.reduce((sum, r) => sum + r.difficulty, 0);
    
    const ratingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    teacherReviews.forEach(r => {
      ratingDistribution[r.rating as keyof typeof ratingDistribution]++;
    });

    return {
      averageRating: sumRating / totalReviews,
      averageDifficulty: sumDifficulty / totalReviews,
      totalReviews,
      ratingDistribution,
    };
  }
}

export const storage = new DatabaseStorage();
