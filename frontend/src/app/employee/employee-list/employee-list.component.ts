import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../shared/api.service';
import { Employee } from '../../shared/models';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-list.component.html'
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  totalPages = 0;
  currentPage = 0;
  pageSize = 10;
  filterName = '';
  totalElements = 0;

  form: Employee = { name: '', email: '', department: '' };
  message = '';
  messageType: 'success' | 'error' = 'success';

  constructor(private api: ApiService) {}

  ngOnInit() { this.load(); }

  load() {
    this.api.getEmployees(this.filterName, this.currentPage, this.pageSize).subscribe({
      next: p => {
        this.employees = p.content;
        this.totalPages = p.totalPages;
        this.totalElements = p.totalElements;
      },
      error: e => this.showMessage(e.error?.message || 'Failed to load employees', 'error')
    });
  }

  submit() {
    if (!this.form.name?.trim()) { this.showMessage('Employee name must not be empty', 'error'); return; }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(this.form.email)) { this.showMessage('Invalid email format', 'error'); return; }

    this.api.createEmployee(this.form).subscribe({
      next: () => {
        this.showMessage('Employee created successfully!', 'success');
        this.form = { name: '', email: '', department: '' };
        this.load();
      },
      error: e => {
        const msg = e.error?.message || e.error?.fieldErrors
          ? Object.values(e.error.fieldErrors || {}).join(', ')
          : 'Failed to create employee';
        this.showMessage(msg, 'error');
      }
    });
  }

  onFilterChange() { this.currentPage = 0; this.load(); }
  goToPage(p: number) { if (p >= 0 && p < this.totalPages) { this.currentPage = p; this.load(); } }

  showMessage(msg: string, type: 'success' | 'error') {
    this.message = msg; this.messageType = type;
    setTimeout(() => this.message = '', 3500);
  }

  get pages() { return Array.from({ length: this.totalPages }, (_, i) => i); }
}
