export type PageRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'services' }
  | { page: 'course-detail'; slug: string }
  | { page: 'course-apply'; slug?: string }
  | { page: 'traineeship' }
  | { page: 'traineeship-apply' }
  | { page: 'contact' }
  | { page: 'privacy-policy' }
  | { page: 'terms-and-conditions' };

export interface CourseModule {
  title: string;
  topics: string[];
}

export interface CourseFAQ {
  question: string;
  answer: string;
}

export interface Course {
  id: number;
  slug: string;
  title: string;
  image: string;
  homeDescription?: string;
  description: string;
  duration: string;
  learningMode: string;
  tuitionFee: string;
  learningLevel: 'Beginner-Friendly' | 'Beginner to Advanced Level' | 'Intermediate';
  timetable: string;
  locations: string[];
  whatYouWillBeAbleToDo: string[];
  careerOpportunities: string[];
  suggestedTools: string[];
  targetAudience: string[];
  syllabus: CourseModule[];
  faqs: CourseFAQ[];
}

export interface StudentServiceItem {
  id: string;
  category: 'WE ALSO PROVIDE YOU WITH' | 'CAREER SUPPORT';
  title: string;
  description: string;
  iconKey:
    | 'portfolio'
    | 'aptitude'
    | 'internship'
    | 'partner-jobs'
    | 'guaranteed-internship'
    | 'mentorship'
    | 'interview'
    | 'job-guarantee';
}
