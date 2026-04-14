import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { CourseList } from './features/courses/course-list/course-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, CourseList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('EuFlow');
}
