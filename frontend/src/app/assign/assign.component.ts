import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../shared/api.service';
import { Employee, Project } from '../shared/models';

@Component({
  selector: 'app-assign',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './assign.component.html'
})
export class AssignComponent implements OnInit {
  employees: Employee[] = [];
  projects: Project[] = [];

  selectedEmployeeId: number | null = null;
  selectedProjectId: number | null = null;

  message = '';
  messageType: 'success' | 'error' = 'success';

  assignedProjects: Project[] = [];
  viewingEmployee: Employee | null = null;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getAllEmployeesList().subscribe(p => this.employees = p.content);
    this.api.getAllProjectsList().subscribe(p => this.projects = p.content);
  }

  assign() {
    if (!this.selectedEmployeeId || !this.selectedProjectId) {
      this.showMessage('Please select both an employee and a project.', 'error');
      return;
    }
    this.api.assign({ employeeId: this.selectedEmployeeId, projectId: this.selectedProjectId }).subscribe({
      next: () => {
        this.showMessage('Assignment successful!', 'success');
        if (this.viewingEmployee?.id === this.selectedEmployeeId) {
          this.viewProjects();
        }
      },
      error: e => this.showMessage(e.error?.message || 'Assignment failed.', 'error')
    });
  }

  viewProjects() {
    if (!this.selectedEmployeeId) return;
    const emp = this.employees.find(e => e.id === +this.selectedEmployeeId!);
    this.viewingEmployee = emp ?? null;
    this.api.getEmployeeProjects(this.selectedEmployeeId).subscribe({
      next: projects => this.assignedProjects = projects,
      error: () => this.assignedProjects = []
    });
  }

  showMessage(msg: string, type: 'success' | 'error') {
    this.message = msg; this.messageType = type;
    setTimeout(() => this.message = '', 3500);
  }
}
