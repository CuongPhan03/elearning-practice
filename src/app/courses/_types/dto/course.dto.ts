export type CourseDto = {
  id: number;
  title: string;
  category?: string | null;
  content: string;
  price: number;
  isPublic: boolean;
  image: string;
  createdAt: string;
};
