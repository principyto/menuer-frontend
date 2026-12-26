export type UserRole = "owner" | "staff" | "kitchen";

export interface User {
  id: string;
  fullName: string | null;
  email: string;
  role: UserRole;
  restaurantId: string | null;
  createdAt: string;
  updatedAt: string | null;
}

export interface AccessToken {
  type: "bearer";
  token: string;
  expiresAt: string | null;
}

export interface ValidationError {
  message: string;
  rule: string;
  field: string;
}

export interface ApiErrorResponse {
  errors: (ValidationError | { message: string; code?: string })[];
}

export type ActionData = {
  errors?: {
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    form?: string;
  };
};
