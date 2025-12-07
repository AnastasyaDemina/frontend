import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../components/auth/AuthContext';
import { getCourses } from '../api/courses';
import CourseCard from '../components/courses/CourseCard';
import '../styles/HomePage.css';

const HomePage = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedCourses();
  }, []);

  const loadFeaturedCourses = async () => {
    try {
      const response = await getCourses();
      if (response.success) {
        // Берем первые 3 курса как рекомендуемые
        setCourses(response.courses.slice(0, 3));
      }
    } catch (error) {
      console.error('Ошибка загрузки курсов:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <h1>Стань веб-разработчиком с нуля</h1>
          <p>Практические курсы от профессионалов. Научитесь создавать современные веб-приложения.</p>
          {user ? (
            <Link to="/courses" className="cta-button">
              Выбрать курс
            </Link>
          ) : (
            <Link to="/register" className="cta-button">
              Начать обучение
            </Link>
          )}
        </div>
      </section>

      <section className="featured-courses">
        <div className="container">
          <h2>Популярные курсы</h2>
          {loading ? (
            <div className="loading">Загрузка курсов...</div>
          ) : (
            <div className="courses-grid">
              {courses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
          <div className="text-center">
            <Link to="/courses" className="view-all-button">
              Смотреть все курсы
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Почему выбирают нас</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">🎯</div>
              <h3>Практический подход</h3>
              <p>Обучение через реальные проекты и задания</p>
            </div>
            <div className="feature">
              <div className="feature-icon">👨‍🏫</div>
              <h3>Опытные преподаватели</h3>
              <p>Преподаватели с опытом работы в IT-компаниях</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🤝</div>
              <h3>Поддержка</h3>
              <p>Помощь в трудоустройстве после обучения</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;