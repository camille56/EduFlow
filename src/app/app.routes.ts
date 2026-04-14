import { Routes } from '@angular/router';
import { CourseList } from './features/courses/course-list/course-list';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  // { path: 'dashboard', component: Dashboard },
  // { path: 'login', component: Login },
  { path: 'courses', component: CourseList },
  // { path: 'courses/:id', component: CoursDetail },
  { path: '**', redirectTo: 'dashboard' },
];

