
export const userRole = {
  ADMIN: "ADMIN",
  USER: "USER", 
  MODERATOR: "MODERATOR",
} as const;

export type UserRole = typeof userRole[keyof typeof userRole];

export interface IUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role: UserRole;
  isActive: boolean;
  isVerified: boolean;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}
export interface ICreateUser {
  name: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
}

export interface IUpdateUser {
  name?: string;
  password?: string;
  phone?: string;
  address?: string;
  role?: UserRole;
  isActive?: boolean;
  isVerified?: boolean;
  isDeleted?: boolean;
}
