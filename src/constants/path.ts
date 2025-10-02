export const PATH = {
  COURSES: "/courses",
  COURSE_DETAIL: (courseId: number) => `/courses/${courseId}`,
  CREATE_COURSE: "/courses/create",
  UPDATE_COURSE: (courseId: number) => `/courses/${courseId}/update`,

  BATCHES: "/batches",
  MY_COURSE: "/my-courses",
  NOTIFICATIONS: "/notifications",
  ASSIGNMENTS: "/assignments",
  QUIZZES: "/quizzes",
};
