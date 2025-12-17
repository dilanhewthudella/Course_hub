import { CommonModule, DatePipe, CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-course-card',
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    DatePipe,
    CurrencyPipe,
  ],
  templateUrl: './course-card.html',
  styleUrl: './course-card.scss',
})
export class CourseCard {
  @Input() course: any;
  @Output() courseBooked = new EventEmitter<any>();
  @Output() wish = new EventEmitter<any>();

  specialOfferCondition: number = 50;

  viewDetails(course: any) {
    alert(
      'Share Course Details: ' +
        course.title +
        '\nDescription: ' +
        course.description +
        '\nPrice: $' +
        course.price +
        '\nStart Date: ' +
        course.creationDate
    );
  }

  onCourseBooked() {
    this.courseBooked.emit(this.course);
  }
  onAddWishList() {
    this.wish.emit(this.course);
  }
}
