import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CourseList } from '../views/course-list/course-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'Course Hub';
  constructor(public router: Router) {}
  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
