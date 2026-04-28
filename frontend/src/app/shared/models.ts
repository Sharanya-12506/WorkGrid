export interface Employee {
  id?: number;
  name: string;
  email: string;
  department?: string;
  createdAt?: string;
  updatedAt?: string;
  projects?: Project[];
}

export interface Project {
  id?: number;
  title: string;
  description?: string;
  deadline: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface AssignRequest {
  employeeId: number;
  projectId: number;
}
