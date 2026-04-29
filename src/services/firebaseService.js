// Phase 2: Replace each return statement with real Firestore query.
// Example: return getDocs(collection(db, 'courses'))

import coursesData from '../data/courses.json';
import eventsData from '../data/events.json';
import facultyData from '../data/faculty.json';
import testimonialsData from '../data/testimonials.json';
import newsData from '../data/news.json';
import alumniData from '../data/alumni.json';

export const getCourses = async () => coursesData;          // TODO: Firestore
export const getEvents = async () => eventsData;            // TODO: Firestore
export const getFaculty = async () => facultyData;          // TODO: Firestore
export const getTestimonials = async () => testimonialsData; // TODO: Firestore
export const getNews = async () => newsData;                // TODO: Firestore
export const getAlumni = async () => alumniData;            // TODO: Firestore

export const submitApplication = async (data) => {          // TODO: Firestore write
  console.log('Phase 2: Will write to Firestore', data);
  return { success: true, id: 'mock-' + Date.now() };
};

export const submitContactForm = async (data) => {          // TODO: Cloud Function
  console.log('Phase 2: Will trigger Cloud Function email', data);
  return { success: true };
};
