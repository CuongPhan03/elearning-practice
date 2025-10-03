import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { PaginatedData, PaginationType, SortType } from "@/types/common";
import type {
  CourseDto,
  CreateCourseDto,
  UpdateCourseDto,
} from "@/app/courses/_types/dto";
import type { Course } from "@/app/courses/_types/ui";
import { courseMapper } from "@/app/courses/_types/mapper";
import { PAGE_LIMIT, SORT_TYPE } from "@/constants";
import { generateId } from "@/utils/common";

const COURSES: CourseDto[] = [
  {
    id: 1,
    title: "Deep Learning with TensorFlow",
    content:
      "Build and train neural networks using <strong>TensorFlow and Keras.</strong>",
    price: 120,
    category: "AI",
    isPublic: false,
    image:
      "https://thegioimaychu.vn/blog/wp-content/uploads/2023/07/TheGioiMayChu-Tensorflow.jpg",
    createdAt: "2025-01-02",
  },
  {
    id: 2,
    title: "HTML for beginners",
    content:
      "<h4>Learn the basics of HTML to build your first website from scratch.</h4>",
    price: 0,
    category: "IT",
    isPublic: true,
    image:
      "https://interdata.vn/blog/wp-content/uploads/2025/01/Cac-the-HTML-co-ban-nhat-dinh-phai-biet.webp",
    createdAt: "2025-01-05",
  },
  {
    id: 3,
    title: "JavaScript Essentials",
    content:
      "Understand the fundamentals of JavaScript for interactive websites.",
    price: 80,
    category: "IT",
    isPublic: true,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5vx4ewmjSkViCDEdFCJOvpJnT_MtnN1Yhi1cXr6DKoFNT4t6ljQi88YISnW9ifpCvYR8&usqp=CAU",
    createdAt: "2025-02-04",
  },
  {
    id: 4,
    title: "Figma Advanced",
    content:
      "Master Figma to design user-friendly interfaces and functional prototypes.",
    price: 150,
    category: "Design",
    isPublic: true,
    image: "https://img-c.udemycdn.com/course/750x422/5529002_338f_2.jpg",
    createdAt: "2025-10-03",
  },
  {
    id: 5,
    title: "Next.js Crash Course",
    category: "IT",
    content: "Build fast, SEO-friendly web apps using Next.js framework.",
    price: 180,
    isPublic: true,
    image: "https://caodang.fpt.edu.vn/wp-content/uploads/xsd.jpg",
    createdAt: "2025-06-10",
  },
  {
    id: 6,
    title: "Music Theory",
    content: "Learn the fundamentals of music theory and composition.",
    price: 90,
    category: "Art",
    isPublic: false,
    image:
      "https://www.shutterstock.com/image-vector/music-icons-concept-player-melody-600nw-2476927275.jpg",
    createdAt: "2025-04-15",
  },
  {
    id: 7,
    title: "UI/UX Design Basics",
    category: "Design",
    content:
      "Learn the principles of user interface and user experience design, wireframing, prototyping.",
    price: 0,
    isPublic: true,
    image:
      "https://media-blog.jobsgo.vn/blog/wp-content/uploads/2025/08/ui-ux-la-gi-image-1.jpg",
    createdAt: "2025-01-20",
  },
  {
    id: 8,
    title: "Easy Cooking",
    category: "Health",
    content:
      "Learn essential cooking techniques, knife skills, and recipes to prepare delicious meals at home.",
    price: 50,
    isPublic: true,
    image:
      "https://img.freepik.com/free-photo/top-view-cropped-hands-senior-cook-unrecognizable-cutting-carrot-cooking-vegetable-stew_1098-20510.jpg?semt=ais_hybrid&w=740&q=80",
    createdAt: "2025-04-02",
  },
  {
    id: 9,
    title: "English Speaking Skills",
    category: "Language",
    content: "Develop confidence in English speaking skills to go abroad.",
    price: 110,
    isPublic: true,
    image:
      "https://www.lawlat.in/files/medialibrary/ff943209e2d0b7b1166a080e697478f3.jpg",
    createdAt: "2025-01-02",
  },
  {
    id: 10,
    title: "Fitness & Strength Training",
    category: "Health",
    content:
      "Build strength and improve fitness through structured workout plans, nutrition basics, and recovery strategies.",
    price: 100,
    isPublic: true,
    image:
      "https://images.everydayhealth.com/images/healthy-living/fitness/everything-you-need-know-about-fitness-1440x810.jpg?sfvrsn=2fee0a3b_5",
    createdAt: "2025-05-08",
  },
  {
    id: 11,
    title: "How to use Watercolor",
    category: "Art",
    content: "Master brush techniques, color blending, and watercolor basics.",
    price: 40,
    isPublic: false,
    image:
      "https://jennarainey.com/wp-content/uploads/2024/02/best-watercolor-tutorials-for-beginners-1-scaled.jpg",
    createdAt: "2025-06-12",
  },
];

interface CourseState {
  courses: CourseDto[];

  getCourses: (
    search?: string,
    sort?: { title: SortType; createdAt: SortType },
    pagination?: PaginationType
  ) => PaginatedData<Course>;
  getCourseById: (courseId: number) => Course | undefined;

  createCourse: (course: CreateCourseDto) => void;
  updateCourse: (courseId: number, course: UpdateCourseDto) => void;
  deleteCourse: (courseId: number) => void;
}

export const useCourseStore = create<CourseState>()(
  persist(
    (set, get) => ({
      courses: COURSES,
      // courses: [],

      getCourses: (
        search,
        sort = { title: SORT_TYPE.NONE, createdAt: SORT_TYPE.NONE },
        pagination = { page: 1, limit: PAGE_LIMIT }
      ) => {
        let courses = [...get().courses];
        const count = courses.length;
        if (search)
          courses = courses.filter((course) =>
            course.title.toLowerCase().includes(search.toLowerCase())
          );
        if (sort.title !== SORT_TYPE.NONE)
          courses = courses.sort((a, b) =>
            sort.title === SORT_TYPE.ASC
              ? a.title.localeCompare(b.title)
              : b.title.localeCompare(a.title)
          );
        if (sort.createdAt !== SORT_TYPE.NONE)
          courses = courses.sort((a, b) => {
            const diff =
              new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
            return sort.createdAt === SORT_TYPE.ASC ? diff : -diff;
          });

        const offset = (pagination.page - 1) * pagination.limit;
        courses = courses.slice(offset, offset + pagination.limit);

        return {
          count,
          numPages: Math.ceil(count / (pagination?.limit ?? PAGE_LIMIT)),
          data: courses.map((courseDto) => courseMapper(courseDto)),
        };
      },

      getCourseById: (courseId) => {
        const courseDto = get().courses.find(({ id }) => id === courseId);
        return courseDto ? courseMapper(courseDto) : undefined;
      },

      createCourse: (courseData) =>
        set(({ courses }) => ({
          courses: [{ ...courseData, id: generateId() }, ...courses],
        })),

      updateCourse: (id, courseData) =>
        set(({ courses }) => ({
          courses: courses.map((course) =>
            course.id === id ? { ...course, ...courseData } : course
          ),
        })),

      deleteCourse: (id) =>
        set(({ courses }) => ({
          courses: courses.filter((course) => course.id !== id),
        })),
    }),
    { name: "courses-storage" }
  )
);
