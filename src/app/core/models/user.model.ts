
export type UserRole = 'student' | 'trainer' | 'admin';

export interface UserModel {
  id: number,
  firstname: string,
  lastname: string,
  email: string,
  role: UserRole,
}


