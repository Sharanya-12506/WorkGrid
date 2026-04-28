import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../shared/api.service';
import { Employee, Project } from '../shared/models';
import { forkJoin } from 'rxjs';

interface Mapping {
  employee: Employee;
  projects: Project[];
}

@Component({
  selector: 'app-mappings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mappings.component.html'
})
export class MappingsComponent implements OnInit {
  mappings: Mapping[] = [];
  filteredMappings: Mapping[] = [];

  filterEmployee = '';
  filterProject = '';

  currentPage = 0;
  pageSize = 5;
  totalPages = 0;

  loading = false;

  constructor(private api: ApiService) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.api.getAllEmployeesList().subscribe({
      next: page => {
        const employees = page.content;
        const projectRequests = employees.map(emp =>
          this.api.getEmployeeProjects(emp.id!)
        );
        forkJoin(projectRequests).subscribe({
          next: projectsArray => {
            this.mappings = employees.map((emp, i) => ({
              employee: emp,
              projects: projectsArray[i]
            }));
            this.applyFilters();
            this.loading = false;
          },
          error: () => { this.loading = false; }
        });
      },
      error: () => { this.loading = false; }
    });
  }

  applyFilters() {
    let result = this.mappings;
    if (this.filterEmployee.trim()) {
      result = result.filter(m =>
        m.employee.name.toLowerCase().includes(this.filterEmployee.toLowerCase())
      );
    }
    if (this.filterProject.trim()) {
      result = result.filter(m =>
        m.projects.some(p => p.title.toLowerCase().includes(this.filterProject.toLowerCase()))
      );
    }
    this.totalPages = Math.ceil(result.length / this.pageSize);
    this.filteredMappings = result.slice(
      this.currentPage * this.pageSize,
      (this.currentPage + 1) * this.pageSize
    );
  }

  onFilterChange() { this.currentPage = 0; this.applyFilters(); }
  goToPage(p: number) { this.currentPage = p; this.applyFilters(); }

  get pages() { return Array.from({ length: this.totalPages }, (_, i) => i); }

  get allFiltered() {
    let result = this.mappings;
    if (this.filterEmployee.trim())
      result = result.filter(m => m.employee.name.toLowerCase().includes(this.filterEmployee.toLowerCase()));
    if (this.filterProject.trim())
      result = result.filter(m => m.projects.some(p => p.title.toLowerCase().includes(this.filterProject.toLowerCase())));
    return result.length;
  }
}
