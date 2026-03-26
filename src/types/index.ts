// Database models
export interface User {
  id: string
  email: string
  name: string | null
  createdAt: Date | string
  updatedAt: Date | string
}

export interface WorkHistory {
  id: string
  company: string
  position: string
  startDate: Date | string
  endDate: Date | string | null
  description: string | null
  userId: string
  createdAt: Date | string
  updatedAt: Date | string
}

export interface Project {
  id: string
  name: string
  description: string | null
  url: string | null
  status: string
  createdAt: Date | string
  updatedAt: Date | string
}

// API response types
export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}

// Component prop types
export interface WorkHistoryWithUser extends WorkHistory {
  user: Pick<User, 'id' | 'name' | 'email'>
}

// Form types
export interface CreateWorkHistoryForm {
  company: string
  position: string
  startDate: string
  endDate?: string
  description?: string
  userId: string
}

export interface CreateProjectForm {
  name: string
  description?: string
  url?: string
  status?: string
}

// Utility types
export type WorkHistoryStatus = 'current' | 'past'
export type ProjectStatus = 'active' | 'completed' | 'archived'
