import { Component } from '@angular/core';
import { CourseModel } from '../../../core/models/cours-list-model.model';
import { CourseService } from '../../../core/services/course-service';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-details',
  imports: [CommonModule],
  templateUrl: './course-details.html',
  styleUrl: './course-details.scss',
})
export class CourseDetails {
  courseSub!: Subscription;
  course!: CourseModel;

  constructor(private _courseService: CourseService) {}

  loadCourseDetails(courseId: number): void {
    this.courseSub = this._courseService.getCourseById(courseId).subscribe({
      next: (course) => {
        this.course = course;
      },
      error: (err) => {
        console.error('Error fetching course details:', err);
      },
    });
  }
}
