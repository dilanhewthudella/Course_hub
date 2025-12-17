import { Component, OnInit } from '@angular/core';
import { CourseListModel } from '../../core/models/cours-list-model.model';
import { COURSE_LIST_MOCK } from '../../core/mockdata/cousre-list.mock';
import { CourseCard } from './course-card/course-card';
import { CourseService } from '../../core/services/course-service';

@Component({
  selector: 'app-course-list',
  imports: [CourseCard],
  templateUrl: './course-list.html',
  styleUrl: './course-list.scss',
})
export class CourseList implements OnInit {
  courseList: CourseListModel[] = [];
  wishList: any[] = [];

  constructor(private _courseService: CourseService) {}
  ngOnInit(): void {
    this.courseList = this._courseService.getCourses();
  }

  onCourseBooked(course: any) {
    alert('You have booked the course: ' + course.title);
  }

  onAddWishList(wish: any) {
    this.wishList.push(wish);
  }
}
