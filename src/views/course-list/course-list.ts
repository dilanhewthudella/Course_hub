import { Component, OnInit } from '@angular/core';
import { CourseModel } from '../../core/models/cours-list-model.model';
import { COURSE_LIST_MOCK } from '../../core/mockdata/cousre-list.mock';
import { CourseCard } from './course-card/course-card';
import { CourseService } from '../../core/services/course-service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-course-list',
  imports: [CourseCard],
  templateUrl: './course-list.html',
  styleUrl: './course-list.scss',
})
export class CourseList implements OnInit {
  courseList: CourseModel[] = [];
  wishList: any[] = [];
  getCourseSubscription!: Subscription;

  constructor(private _courseService: CourseService) {}
  ngOnInit(): void {
    // this.courseList = this._courseService.getCourses();
    this.getCourses();
  }

  onCourseBooked(course: any) {
    alert('You have booked the course: ' + course.title);
  }

  onAddWishList(wish: any) {
    this.wishList.push(wish);
  }

  getCourses() {
    this.getCourseSubscription = this._courseService.getCourseList().subscribe({
      next: (courses) => {
        this.courseList = courses;
      },
      error: (err) => {
        console.error('Error fetching courses:', err);
      },
    });
  }
}
