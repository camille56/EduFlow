import { Component } from '@angular/core';
import { CourseModel } from '../../../core/models/course.model';

@Component({
  selector: 'app-course-list',
  imports: [],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css',
})
export class CourseList {

  selectedCourseId: number | null = null;

  onCourseSelected(course: CourseModel){
    this.selectedCourseId = course.id;
  }

  courses: CourseModel[] = [
    {
      id: 1,
      title: 'Angular Avancé',
      description: 'Composants, RxJS, Forms',
      totalhours: 20,
      videoCount: 12,
      progressPercent: 45,
    },
    {
      id: 2,
      title: 'Laravel & API Platform',
      description: 'REST, JWT, RBAC',
      totalhours: 15,
      videoCount: 8,
      progressPercent: 0,
    },
    {
      id: 3,
      title: 'Sécurité Applicative',
      description: 'OWASP, XSS, CSRF',
      totalhours: 10,
      videoCount: 6,
      progressPercent: 80,
    },
  ];
}
