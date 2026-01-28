import { 
  type User, 
  type InsertUser,
  type AssessmentRequest,
  type InsertAssessment,
  type ContactInquiry,
  type InsertContact,
  type FranchiseInquiry,
  type InsertFranchise
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createAssessment(assessment: InsertAssessment): Promise<AssessmentRequest>;
  getAssessments(): Promise<AssessmentRequest[]>;
  
  createContact(contact: InsertContact): Promise<ContactInquiry>;
  getContacts(): Promise<ContactInquiry[]>;
  
  createFranchise(franchise: InsertFranchise): Promise<FranchiseInquiry>;
  getFranchises(): Promise<FranchiseInquiry[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private assessments: Map<string, AssessmentRequest>;
  private contacts: Map<string, ContactInquiry>;
  private franchises: Map<string, FranchiseInquiry>;

  constructor() {
    this.users = new Map();
    this.assessments = new Map();
    this.contacts = new Map();
    this.franchises = new Map();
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

  async createAssessment(assessment: InsertAssessment): Promise<AssessmentRequest> {
    const id = randomUUID();
    const newAssessment: AssessmentRequest = {
      ...assessment,
      id,
      createdAt: new Date(),
    };
    this.assessments.set(id, newAssessment);
    return newAssessment;
  }

  async getAssessments(): Promise<AssessmentRequest[]> {
    return Array.from(this.assessments.values()).sort(
      (a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }

  async createContact(contact: InsertContact): Promise<ContactInquiry> {
    const id = randomUUID();
    const newContact: ContactInquiry = {
      ...contact,
      id,
      createdAt: new Date(),
    };
    this.contacts.set(id, newContact);
    return newContact;
  }

  async getContacts(): Promise<ContactInquiry[]> {
    return Array.from(this.contacts.values()).sort(
      (a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }

  async createFranchise(franchise: InsertFranchise): Promise<FranchiseInquiry> {
    const id = randomUUID();
    const newFranchise: FranchiseInquiry = {
      ...franchise,
      id,
      createdAt: new Date(),
    };
    this.franchises.set(id, newFranchise);
    return newFranchise;
  }

  async getFranchises(): Promise<FranchiseInquiry[]> {
    return Array.from(this.franchises.values()).sort(
      (a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }
}

export const storage = new MemStorage();
