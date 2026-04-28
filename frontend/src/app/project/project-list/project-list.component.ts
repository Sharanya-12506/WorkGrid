import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../shared/api.service';
import { Project } from '../../shared/models';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './project-list.component.html'
})
export class ProjectListComponent implements OnInit {
  projects: Project[] = [];
  totalPages = 0;
  currentPage = 0;
  pageSize = 10;
  filterTitle = '';
  totalElements = 0;

  form: Project = { title: '', description: '', deadline: '' };
  message = '';
  messageType: 'success' | 'error' = 'success';

  constructor(private api: ApiService) {}

  ngOnInit() { this.load(); }

  load() {
    this.api.getProjects(this.filterTitle, this.currentPage, this.pageSize).subscribe({
      next: p => {
        this.projects = p.content;
        this.totalPages = p.totalPages;
        this.totalElements = p.totalElements;
      },
      error: e => this.showMessage('Failed to load projects', 'error')
    });
  }

  submit() {
    if (!this.form.title?.trim()) { this.showMessage('Project title must not be empty', 'error'); return; }
    if (!this.form.deadline) { this.showMessage('Deadline is required', 'error'); return; }

    this.api.createProject(this.form).subscribe({
      next: () => {
        this.showMessage('Project created successfully!', 'success');
        this.form = { title: '', description: '', deadline: '' };
        this.load();
      },
      error: e => {
        const msg = e.error?.message ||
          Object.values(e.error?.fieldErrors || {}).join(', ') ||
          'Failed to create project';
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

  isOverdue(deadline: string): boolean {
    return new Date(deadline) < new Date();
  }
}
