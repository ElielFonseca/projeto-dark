export type Role = 'USER' | 'ADMIN';
export type UserStatus = 'ACTIVE' | 'INACTIVE';
export type OperationStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  status: UserStatus;
  xp?: number;
  createdAt: string;
  createdBy?: string | null;
  creator?: { name: string; email: string } | null;
}

export interface Operation {
  id: string;
  title: string;
  description?: string | null;
  status: OperationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface LevelInfo {
  level: number;
  xp: number;
  xpInLevel: number;
  xpToNextLevel: number;
  progress: number;
}

export interface OperationUpdateResult {
  operation: Operation;
  xpGained: number;
  levelInfo: LevelInfo;
}

export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}

export interface PaginatedUsers {
  items: User[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ChartData {
  usersByMonth: { month: string; count: number }[];
  usersOriginByMonth: { month: string; publico: number; admin: number; total: number }[];
  operationsByStatus: { status: string; count: number }[];
  userOrigin: { name: string; value: number }[];
}

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  totalOperations: number;
  adminCount: number;
  publicRegistrations: number;
  adminCreated: number;
  charts: ChartData;
  recentUsers: Pick<User, 'id' | 'name' | 'email' | 'role' | 'createdAt'>[];
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}
