import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee, Project, Page, AssignRequest } from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // Employees
  createEmployee(emp: Employee): Observable<Employee> {
    return this.http.post<Employee>(`${this.base}/employees`, emp);
  }

  getEmployees(name = '', page = 0, size = 10): Observable<Page<Employee>> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (name) params = params.set('name', name);
    return this.http.get<Page<Employee>>(`${this.base}/employees`, { params });
  }

  getEmployeeById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.base}/employees/${id}`);
  }

  getEmployeeProjects(employeeId: number): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.base}/employees/${employeeId}/projects`);
  }

  // Projects
  createProject(proj: Project): Observable<Project> {
    return this.http.post<Project>(`${this.base}/projects`, proj);
  }

  getProjects(title = '', page = 0, size = 10): Observable<Page<Project>> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (title) params = params.set('title', title);
    return this.http.get<Page<Project>>(`${this.base}/projects`, { params });
  }

  getAllProjectsList(): Observable<Page<Project>> {
    return this.http.get<Page<Project>>(`${this.base}/projects?size=1000`);
  }

  getAllEmployeesList(): Observable<Page<Employee>> {
    return this.http.get<Page<Employee>>(`${this.base}/employees?size=1000`);
  }

  // Assign
  assign(req: AssignRequest): Observable<string> {
    return this.http.post(`${this.base}/assign`, req, { responseType: 'text' });
  }
}
