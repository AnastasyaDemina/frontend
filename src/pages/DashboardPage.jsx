import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuchContext';
import { dashboardAPI, coursesAPI } from '../utils/api';
import StatsCards from '../components/Dashboard/StatsCards';
import ProgressChart from '../components/Dashboard/ProgressChart';
import CategoryChart from '../components/Dashboard/CategoryChart';
import CoursesTable from '../components/Dashboard/CoursesTable';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChartBar, 
  faBook, 
  faCalendarAlt,
  faCog,
  faBell,
  faUserCircle,
  faPlusCircle,
  faSpinner,
  faChartLine,
  faUsers,
  faDollarSign
} from '@fortawesome/free-solid-svg-icons';
import '../styles/global.css';

const DashboardPage = () => {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [dashboardData, setDashboardData] = useState({
    stats: {
      totalCourses: 0,
      completedCourses: 0,
      hoursSpent: 0,
      avgScore: 0,
      activeStudents: 0,
      totalRevenue: 0
    },
    progressData: [],
    categoryData: [],
    recentActivity: []
  });
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isAuthenticated) {
      fetchDashboardData();
      fetchCourses();
    } else {
      window.location.href = '/login';
    }
  }, [isAuthenticated]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Mock данные для демонстрации
      const mockStats = {
        totalCourses: 24,
        completedCourses: 8,
        hoursSpent: 156,
        avgScore: 87,
        activeStudents: 1245,
        totalRevenue: 24500
      };
      
      const mockProgress = [
        { month: 'Янв', progress: 30 },
        { month: 'Фев', progress: 45 },
        { month: 'Мар', progress: 60 },
        { month: 'Апр', progress: 75 },
        { month: 'Май', progress: 85 },
        { month: 'Июн', progress: 95 }
      ];
      
      const mockCategoryData = [
        { category: 'Frontend', count: 8, revenue: 8500 },
        { category: 'Backend', count: 6, revenue: 7200 },
        { category: 'Fullstack', count: 4, revenue: 5200 },
        { category: 'Mobile', count: 3, revenue: 3600 },
        { category: 'Data Science', count: 2, revenue: 2500 }
      ];
      
      const mockActivity = [
        { id: 1, user: 'Иван Петров', action: 'завершил курс', course: 'React Advanced', time: '2 часа назад' },
        { id: 2, user: 'Мария Иванова', action: 'начала курс', course: 'Python для анализа данных', time: '4 часа назад' },
        { id: 3, user: 'Алексей Смирнов', action: 'получил сертификат', course: 'DevOps основы', time: '1 день назад' }
      ];

      // Имитация задержки загрузки
      await new Promise(resolve => setTimeout(resolve, 1000));

      setDashboardData({
        stats: mockStats,
        progressData: mockProgress,
        categoryData: mockCategoryData,
        recentActivity: mockActivity
      });
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setError('Ошибка загрузки данных');
    } finally {
      setLoading(false);
    }
  };

  const fetchCourses = async () => {
    try {
      // Для демо используем mock данные
      const mockCourses = [
        { 
          id: 1, 
          title: 'React для начинающих', 
          description: 'Изучите основы React и создайте свое первое приложение',
          category: 'frontend',
          level: 'beginner',
          rating: 4.7,
          duration: 40,
          studentsEnrolled: 1250,
          instructor: 'Иван Иванов',
          progress: 85,
          createdAt: '2024-01-15'
        },
        { 
          id: 2, 
          title: 'Node.js продвинутый', 
          description: 'Глубокое погружение в Node.js и продвинутые техники',
          category: 'backend',
          level: 'advanced',
          rating: 4.9,
          duration: 60,
          studentsEnrolled: 850,
          instructor: 'Петр Петров',
          progress: 60,
          createdAt: '2024-02-10'
        },
        { 
          id: 3, 
          title: 'Python для анализа данных', 
          description: 'Анализ данных с помощью Pandas, NumPy и Matplotlib',
          category: 'datascience',
          level: 'intermediate',
          rating: 4.6,
          duration: 50,
          studentsEnrolled: 1100,
          instructor: 'Мария Сидорова',
          progress: 45,
          createdAt: '2024-01-20'
        },
        { 
          id: 4, 
          title: 'DevOps основы', 
          description: 'Docker, Kubernetes и CI/CD для начинающих',
          category: 'devops',
          level: 'beginner',
          rating: 4.8,
          duration: 45,
          studentsEnrolled: 900,
          instructor: 'Алексей Смирнов',
          progress: 30,
          createdAt: '2024-03-05'
        },
        { 
          id: 5, 
          title: 'React Native', 
          description: 'Создание кроссплатформенных мобильных приложений',
          category: 'mobile',
          level: 'intermediate',
          rating: 4.5,
          duration: 55,
          studentsEnrolled: 700,
          instructor: 'Елена Кузнецова',
          progress: 20,
          createdAt: '2024-02-28'
        }
      ];
      
      // Имитация задержки
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setCourses(mockCourses);
    } catch (error) {
      console.error('Error fetching courses:', error);
      setError('Ошибка загрузки курсов');
    }
  };

  const handleCourseView = (courseId) => {
    // Навигация к детальной странице курса
    window.location.href = `/courses/${courseId}`;
  };

  const handleCourseEdit = (courseId) => {
    console.log('Edit course:', courseId);
    // Здесь будет логика открытия модального окна редактирования
  };

  const handleCourseDelete = (courseId) => {
    if (window.confirm('Вы уверены, что хотите удалить этот курс?')) {
      console.log('Delete course:', courseId);
      setCourses(prev => prev.filter(course => course.id !== courseId));
    }
  };

  const handleAddCourse = () => {
    console.log('Add new course');
    // Здесь будет логика открытия формы добавления курса
  };

  // Компоненты для разных вкладок
  const renderOverviewTab = () => (
    <>
      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <motion.div 
          className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600">Всего курсов</p>
              <p className="text-3xl font-bold text-gray-900">{dashboardData.stats.totalCourses}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <FontAwesomeIcon icon={faBook} className="text-blue-600 text-xl" />
            </div>
          </div>
          <p className="text-sm text-green-600 font-medium">
            +12% за месяц
          </p>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600">Активные студенты</p>
              <p className="text-3xl font-bold text-gray-900">{dashboardData.stats.activeStudents}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <FontAwesomeIcon icon={faUsers} className="text-green-600 text-xl" />
            </div>
          </div>
          <p className="text-sm text-green-600 font-medium">
            +8% за месяц
          </p>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600">Доход</p>
              <p className="text-3xl font-bold text-gray-900">
                ${dashboardData.stats.totalRevenue.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <FontAwesomeIcon icon={faDollarSign} className="text-purple-600 text-xl" />
            </div>
          </div>
          <p className="text-sm text-green-600 font-medium">
            +15% за месяц
          </p>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600">Средний прогресс</p>
              <p className="text-3xl font-bold text-gray-900">{dashboardData.stats.avgScore}%</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <FontAwesomeIcon icon={faChartLine} className="text-orange-600 text-xl" />
            </div>
          </div>
          <p className="text-sm text-green-600 font-medium">
            +5% за месяц
          </p>
        </motion.div>
      </div>

      {/* Графики */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <motion.div 
          className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Прогресс обучения</h3>
          <ProgressChart data={dashboardData.progressData} />
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Распределение по категориям</h3>
          <CategoryChart data={dashboardData.categoryData} />
        </motion.div>
      </div>

      {/* Недавняя активность */}
      <motion.div 
        className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Недавняя активность</h3>
          <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            Показать все
          </button>
        </div>
        
        <div className="space-y-4">
          {dashboardData.recentActivity.map((activity, index) => (
            <motion.div 
              key={activity.id}
              className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">
                  <span className="font-medium">{activity.user}</span> {activity.action}{' '}
                  <span className="font-medium text-blue-600">{activity.course}</span>
                </p>
              </div>
              <span className="text-xs text-gray-500">{activity.time}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </>
  );

  const renderCoursesTab = () => (
    <div className="space-y-6">
      <motion.div 
        className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Мои курсы</h2>
            <p className="text-gray-600 mt-1">Управляйте своими курсами и прогрессом</p>
          </div>
          <button 
            onClick={handleAddCourse}
            className="btn btn-primary flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faPlusCircle} />
            Добавить курс
          </button>
        </div>
        
        <CoursesTable 
          courses={courses}
          onView={handleCourseView}
          onEdit={handleCourseEdit}
          onDelete={handleCourseDelete}
          isAdmin={isAdmin()}
        />
      </motion.div>

      {/* Быстрые действия */}
      <motion.div 
        className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Быстрые действия</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-left">
            <FontAwesomeIcon icon={faBook} className="text-blue-600 mb-2" />
            <p className="font-medium text-gray-900">Создать новый курс</p>
            <p className="text-sm text-gray-600 mt-1">Добавьте новый учебный материал</p>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-left">
            <FontAwesomeIcon icon={faUsers} className="text-green-600 mb-2" />
            <p className="font-medium text-gray-900">Управление студентами</p>
            <p className="text-sm text-gray-600 mt-1">Просмотр и управление студентами</p>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors text-left">
            <FontAwesomeIcon icon={faChartBar} className="text-purple-600 mb-2" />
            <p className="font-medium text-gray-900">Статистика</p>
            <p className="text-sm text-gray-600 mt-1">Детальная аналитика и отчеты</p>
          </button>
        </div>
      </motion.div>
    </div>
  );

  const renderCalendarTab = () => (
    <motion.div 
      className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Календарь событий</h3>
      <div className="text-center py-12 text-gray-500">
        <FontAwesomeIcon icon={faCalendarAlt} className="text-4xl mb-4 text-gray-300" />
        <p>Календарь в разработке</p>
        <p className="text-sm mt-2">Скоро здесь появится ваш персональный календарь</p>
      </div>
    </motion.div>
  );

  const renderSettingsTab = () => (
    <motion.div 
      className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Настройки профиля</h3>
      <div className="text-center py-12 text-gray-500">
        <FontAwesomeIcon icon={faCog} className="text-4xl mb-4 text-gray-300 animate-spin" />
        <p>Настройки в разработке</p>
        <p className="text-sm mt-2">Скоро здесь появится управление профилем</p>
      </div>
    </motion.div>
  );

  const tabs = [
    { id: 'overview', label: 'Обзор', icon: faChartBar, component: renderOverviewTab },
    { id: 'courses', label: 'Курсы', icon: faBook, component: renderCoursesTab },
    { id: 'calendar', label: 'Календарь', icon: faCalendarAlt, component: renderCalendarTab },
    { id: 'settings', label: 'Настройки', icon: faCog, component: renderSettingsTab }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <FontAwesomeIcon 
          icon={faSpinner} 
          className="animate-spin text-4xl text-blue-600 mb-4"
        />
        <p className="text-gray-600">Загрузка дашборда...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="bg-red-50 border border-red-200 rounded-xl p-8 max-w-md text-center">
          <FontAwesomeIcon icon={faSpinner} className="text-red-600 text-4xl mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Ошибка загрузки</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={fetchDashboardData}
            className="btn btn-primary"
          >
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Шапка */}
      <motion.header 
        className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-100"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Добро пожаловать, {user?.username || 'Пользователь'}!
            </h1>
            <p className="text-gray-600 mt-2">
              {activeTab === 'overview' ? 'Ваша статистика и прогресс' :
               activeTab === 'courses' ? 'Управление курсами' :
               activeTab === 'calendar' ? 'Календарь событий' :
               'Настройки профиля'}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="btn btn-secondary">
              <FontAwesomeIcon icon={faBell} />
              <span className="hidden md:inline ml-2">Уведомления</span>
            </button>
            
            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <FontAwesomeIcon icon={faUserCircle} className="text-blue-600 text-xl" />
              </div>
              <div className="hidden md:block">
                <p className="font-medium text-gray-900">{user?.username || 'Пользователь'}</p>
                <p className="text-sm text-gray-500">{user?.email || 'email@example.com'}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Навигация */}
      <motion.nav 
        className="mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-4 py-3 rounded-lg font-medium transition-all
                ${activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }
              `}
            >
              <FontAwesomeIcon icon={tab.icon} className="mr-2" />
              {tab.label}
            </button>
          ))}
        </div>
      </motion.nav>

      {/* Контент */}
      <motion.main
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {tabs.find(tab => tab.id === activeTab)?.component()}
      </motion.main>

      {/* Футер */}
      <motion.footer 
        className="mt-8 text-center text-gray-500 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p>© 2024 Платформа онлайн-курсов. Все права защищены.</p>
        <p className="mt-1">v1.0.0 | {new Date().toLocaleDateString('ru-RU')}</p>
      </motion.footer>
    </div>
  );
};

export default DashboardPage;