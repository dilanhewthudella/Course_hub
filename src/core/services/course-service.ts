import { Injectable } from '@angular/core';
import { COURSE_LIST_MOCK } from '../mockdata/cousre-list.mock';
import { CourseModel } from '../models/cours-list-model.model';
import { HttpService } from './http-service';
import { Api_Calls } from '../util/enums';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  courseUrl = 'courses';
  private selectedCourse: CourseModel | null = null;
  constructor(private _httpService: HttpService) {}

  getSelectedCourse(): CourseModel | null {
    return this.selectedCourse;
  }

  setSelectedCourse(course: CourseModel): void {
    this.selectedCourse = course;
  }
  // getCourses(): CourseModel[] {
  //   return COURSE_LIST_MOCK;
  // }

  getCourseList() {
    return this._httpService.backendCall(Api_Calls.GET, this.courseUrl);
  }
  addCourse(course: CourseModel) {
    return this._httpService.backendCall(
      Api_Calls.POST,
      this.courseUrl,
      course,
    );
  }

  updateCourse(course: CourseModel) {
    return this._httpService.backendCall(
      Api_Calls.PUT,
      `${this.courseUrl}/${course.id}`,
      course,
    );
  }
  deleteCourse(courseId: number) {
    return this._httpService.backendCall(
      Api_Calls.DELETE,
      `${this.courseUrl}/${courseId}`,
    );
  }

  getCourseById(courseId: number) {
    return this._httpService.backendCall(
      Api_Calls.GET,
      `${this.courseUrl}/${courseId}`,
    );
  }
}
