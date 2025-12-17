import { Injectable } from '@angular/core';
import { COURSE_LIST_MOCK } from '../mockdata/cousre-list.mock';
import { CourseListModel } from '../models/cours-list-model.model';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  getCourses(): CourseListModel[] {
    return COURSE_LIST_MOCK;
  }
}
