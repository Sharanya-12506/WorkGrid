import { Routes } from '@angular/router';
import { EmployeeListComponent } from './employee/employee-list/employee-list.component';
import { ProjectListComponent } from './project/project-list/project-list.component';
import { AssignComponent } from './assign/assign.component';
import { MappingsComponent } from './mappings/mappings.component';

export const routes: Routes = [
  { path: '', redirectTo: 'employees', pathMatch: 'full' },
  { path: 'employees', component: EmployeeListComponent },
  { path: 'projects', component: ProjectListComponent },
  { path: 'assign', component: AssignComponent },
  { path: 'mappings', component: MappingsComponent },
];
