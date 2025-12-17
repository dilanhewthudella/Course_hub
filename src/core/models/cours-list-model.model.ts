export interface CourseListModel {
  id: number;
  title: string;
  description: string;
  price: number;
  creationDate: string;
  url?: string;
  soldOut?: boolean;
}
