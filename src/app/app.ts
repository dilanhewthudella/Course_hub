import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CourseList } from '../views/course-list/course-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CourseList],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'demo';
}
