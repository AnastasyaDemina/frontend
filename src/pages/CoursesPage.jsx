import React, { useState, useEffect } from 'react';
import { getCourses } from '../api/courses';
import CourseList from '../components/courses/CourseList';
import '../styles/CoursesPage.css';  

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const response = await getCourses();
      if (response.success) {
        setCourses(response.courses);
      } else {
        setError('Не удалось загрузить курсы');
      }
    } catch (error) {
      setError('Ошибка при загрузке курсов');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="courses-page">
        <div className="container">
          <h1>Наши курсы</h1>
          <div className="loading">Загрузка курсов...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="courses-page">
        <div className="container">
          <h1>Наши курсы</h1>
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="courses-page">
      <div className="container">
        <h1>Наши курсы</h1>
        <p className="page-description">
          Выберите подходящий курс для старта в веб-разработке
        </p>
        <CourseList courses={courses} />
      </div>
    </div>
  );
};

export default CoursesPage;