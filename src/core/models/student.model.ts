export interface Student {
  st_id: string;
  st_name: string;
  st_email: string;
  enrolledCourseIds: string[];
  st_phone?: string;
  registarionDate?: Date;
}
