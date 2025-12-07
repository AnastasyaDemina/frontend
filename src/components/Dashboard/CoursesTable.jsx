import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faSort, 
  faSortUp, 
  faSortDown,
  faFilter,
  faSearch,
  faEdit,
  faTrash,
  faEye,
  faStar,
  faClock,
  faUserGraduate,
  faCalendar,
  faChartLine,
  faCheckCircle,
  faTimesCircle,
  faSpinner,
  faExclamationTriangle
} from '@fortawesome/free-solid-svg-icons';
import toast from 'react-hot-toast';
import { coursesAPI } from '../../utils/api';
import '../../styles/global.css';

const CoursesTable = ({ onView, onEdit, onDelete, isAdmin = false }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: 'all',
    level: 'all',
    status: 'all'
  });

  // Загрузка курсов
  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await coursesAPI.getAll();
      setCourses(response.data || []);
    } catch (error) {
      console.error('Error fetching courses:', error);
      toast.error('Ошибка загрузки курсов');
    } finally {
      setLoading(false);
    }
  };

  // Получаем уникальные значения для фильтров
  const filterOptions = useMemo(() => {
    const categories = [...new Set(courses.map(course => course.category))].filter(Boolean);
    const levels = [...new Set(courses.map(course => course.level))].filter(Boolean);
    
    return {
      categories: ['all', ...categories],
      levels: ['all', ...levels],
      statuses: ['all', 'active', 'completed', 'enrolled']
    };
  }, [courses]);

  // Фильтрация и сортировка
  const filteredCourses = useMemo(() => {
    let filtered = [...courses];

    // Поиск
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(course =>
        course.title?.toLowerCase().includes(searchLower) ||
        course.description?.toLowerCase().includes(searchLower) ||
        course.instructor?.toLowerCase().includes(searchLower)
      );
    }

    // Фильтры
    if (filters.category !== 'all') {
      filtered = filtered.filter(course => course.category === filters.category);
    }
    if (filters.level !== 'all') {
      filtered = filtered.filter(course => course.level === filters.level);
    }

    // Сортировка
    filtered.sort((a, b) => {
      const aValue = a[sortConfig.key] || 0;
      const bValue = b[sortConfig.key] || 0;
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      
      return sortConfig.direction === 'asc' 
        ? (aValue - bValue)
        : (bValue - aValue);
    });

    return filtered;
  }, [courses, searchTerm, filters, sortConfig]);

  // Обработчики
  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить этот курс?')) return;

    try {
      await coursesAPI.delete(id);
      setCourses(prev => prev.filter(course => course.id !== id));
      toast.success('Курс успешно удален');
    } catch (error) {
      toast.error('Ошибка при удалении курса');
    }
  };

  // Компоненты бейджей
  const CategoryBadge = ({ category }) => {
    const colors = {
      frontend: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200' },
      backend: { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-200' },
      fullstack: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200' },
      mobile: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-200' },
      devops: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200' },
      datascience: { bg: 'bg-indigo-100', text: 'text-indigo-800', border: 'border-indigo-200' },
      default: { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-200' }
    };

    const config = colors[category?.toLowerCase()] || colors.default;

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${config.bg} ${config.text} ${config.border}`}>
        <FontAwesomeIcon icon={getCategoryIcon(category)} className="mr-2" />
        {getCategoryName(category)}
      </span>
    );
  };

  const LevelBadge = ({ level }) => {
    const colors = {
      beginner: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200' },
      intermediate: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-200' },
      advanced: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200' },
      default: { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-200' }
    };

    const config = colors[level?.toLowerCase()] || colors.default;

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${config.bg} ${config.text} ${config.border}`}>
        {getLevelName(level)}
      </span>
    );
  };

  const RatingBadge = ({ rating }) => {
    const getRatingColor = (rating) => {
      if (rating >= 4.5) return 'bg-green-100 text-green-800 border-green-200';
      if (rating >= 4.0) return 'bg-blue-100 text-blue-800 border-blue-200';
      if (rating >= 3.0) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      return 'bg-gray-100 text-gray-800 border-gray-200';
    };

    return (
      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getRatingColor(rating)}`}>
        <FontAwesomeIcon icon={faStar} className="mr-2 text-yellow-500" />
        {rating?.toFixed(1) || 'Н/Д'}
      </div>
    );
  };

  const ProgressBadge = ({ progress }) => {
    const getProgressColor = (progress) => {
      if (progress >= 90) return 'bg-green-100 text-green-800 border-green-200';
      if (progress >= 70) return 'bg-blue-100 text-blue-800 border-blue-200';
      if (progress >= 50) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      return 'bg-red-100 text-red-800 border-red-200';
    };

    return (
      <div className="flex items-center gap-2">
        <div className="w-24 bg-gray-200 rounded-full h-2">
          <motion.div 
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getProgressColor(progress)}`}>
          {progress}%
        </span>
      </div>
    );
  };

  // Вспомогательные функции
  const getCategoryIcon = (category) => {
    switch(category?.toLowerCase()) {
      case 'frontend': return faChartLine;
      case 'backend': return faUserGraduate;
      case 'mobile': return faMobile;
      case 'datascience': return faChartBar;
      default: return faBook;
    }
  };

  const getCategoryName = (category) => {
    switch(category?.toLowerCase()) {
      case 'frontend': return 'Frontend';
      case 'backend': return 'Backend';
      case 'fullstack': return 'Fullstack';
      case 'mobile': return 'Mobile';
      case 'devops': return 'DevOps';
      case 'datascience': return 'Data Science';
      default: return category || 'Другое';
    }
  };

  const getLevelName = (level) => {
    switch(level?.toLowerCase()) {
      case 'beginner': return 'Начинающий';
      case 'intermediate': return 'Средний';
      case 'advanced': return 'Продвинутый';
      default: return level || 'Не указан';
    }
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return faSort;
    return sortConfig.direction === 'asc' ? faSortUp : faSortDown;
  };

  // Заголовки таблицы
  const columns = [
    { key: 'title', label: 'Название курса', sortable: true },
    { key: 'category', label: 'Категория', sortable: true },
    { key: 'level', label: 'Уровень', sortable: true },
    { key: 'rating', label: 'Рейтинг', sortable: true },
    { key: 'duration', label: 'Длительность', sortable: true },
    { key: 'studentsEnrolled', label: 'Студентов', sortable: true },
    { key: 'actions', label: 'Действия', sortable: false }
  ];

  if (loading) {
    return (
      <div className="card">
        <div className="flex flex-col items-center justify-center py-12">
          <FontAwesomeIcon 
            icon={faSpinner} 
            className="animate-spin text-4xl text-primary mb-4"
          />
          <p className="text-gray-600">Загрузка курсов...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Заголовок и статистика */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Курсы</h2>
            <p className="text-gray-600 mt-1">
              Всего курсов: {courses.length} | Показано: {filteredCourses.length}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              className="btn btn-primary"
              onClick={() => onEdit && onEdit('new')}
            >
              <FontAwesomeIcon icon={faEdit} className="mr-2" />
              Добавить курс
            </button>
          </div>
        </div>

        {/* Поиск и фильтры */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {/* Поиск */}
          <div className="md:col-span-2">
            <div className="relative">
              <FontAwesomeIcon 
                icon={faSearch} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Поиск курсов..."
                className="form-input pl-10 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Категория */}
          <div>
            <select
              className="form-input w-full"
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              <option value="all">Все категории</option>
              {filterOptions.categories.slice(1).map(category => (
                <option key={category} value={category}>
                  {getCategoryName(category)}
                </option>
              ))}
            </select>
          </div>

          {/* Уровень */}
          <div>
            <select
              className="form-input w-full"
              value={filters.level}
              onChange={(e) => handleFilterChange('level', e.target.value)}
            >
              <option value="all">Все уровни</option>
              {filterOptions.levels.slice(1).map(level => (
                <option key={level} value={level}>
                  {getLevelName(level)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Статистика */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg mr-3">
                <FontAwesomeIcon icon={faBook} className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Всего курсов</p>
                <p className="text-2xl font-bold">{courses.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg mr-3">
                <FontAwesomeIcon icon={faCheckCircle} className="text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Завершено</p>
                <p className="text-2xl font-bold">
                  {courses.filter(c => c.progress >= 100).length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg mr-3">
                <FontAwesomeIcon icon={faUserGraduate} className="text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Средний рейтинг</p>
                <p className="text-2xl font-bold">
                  {(courses.reduce((acc, c) => acc + (c.rating || 0), 0) / (courses.length || 1)).toFixed(1)}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg mr-3">
                <FontAwesomeIcon icon={faClock} className="text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Средняя длительность</p>
                <p className="text-2xl font-bold">
                  {Math.round(courses.reduce((acc, c) => acc + (c.duration || 0), 0) / (courses.length || 1))} ч
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Таблица */}
      <div className="table-responsive">
        <table className="table w-full">
          <thead>
            <tr className="bg-gray-50">
              {columns.map((column) => (
                <th 
                  key={column.key}
                  className={`py-3 px-4 text-left font-semibold text-gray-700 ${column.sortable ? 'cursor-pointer hover:bg-gray-100' : ''}`}
                  onClick={() => column.sortable && handleSort(column.key)}
                >
                  <div className="flex items-center gap-2">
                    {column.label}
                    {column.sortable && (
                      <FontAwesomeIcon icon={getSortIcon(column.key)} />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {filteredCourses.length === 0 ? (
                <motion.tr
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <td colSpan={columns.length} className="py-8 text-center">
                    <div className="flex flex-col items-center justify-center text-gray-500">
                      <FontAwesomeIcon 
                        icon={faExclamationTriangle} 
                        className="text-4xl mb-4 text-gray-300"
                      />
                      <p className="text-lg font-medium">Курсы не найдены</p>
                      <p className="text-sm mt-1">
                        Попробуйте изменить параметры поиска или фильтры
                      </p>
                    </div>
                  </td>
                </motion.tr>
              ) : (
                filteredCourses.map((course, index) => (
                  <motion.tr
                    key={course.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="hover:bg-gray-50 border-b border-gray-100"
                  >
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-gray-900">{course.title}</p>
                        <p className="text-sm text-gray-600 truncate max-w-xs">
                          {course.description}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <FontAwesomeIcon icon={faUserGraduate} className="text-gray-400 text-sm" />
                          <span className="text-sm text-gray-600">{course.instructor}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <CategoryBadge category={course.category} />
                    </td>
                    <td className="py-4 px-4">
                      <LevelBadge level={course.level} />
                    </td>
                    <td className="py-4 px-4">
                      <RatingBadge rating={course.rating} />
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <FontAwesomeIcon icon={faClock} className="text-gray-400" />
                        <span className="font-medium">{course.duration} ч</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="relative">
                          <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-green-400 to-blue-500"
                              style={{ 
                                width: `${Math.min(100, (course.studentsEnrolled || 0) * 10)}%` 
                              }}
                            />
                          </div>
                        </div>
                        <span className="font-medium">{course.studentsEnrolled || 0}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => onView && onView(course.id)}
                          className="btn btn-outline p-2 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                          title="Просмотр"
                        >
                          <FontAwesomeIcon icon={faEye} />
                        </button>
                        
                        {isAdmin && (
                          <>
                            <button
                              onClick={() => onEdit && onEdit(course.id)}
                              className="btn btn-outline p-2 hover:bg-green-50 hover:text-green-600 transition-colors"
                              title="Редактировать"
                            >
                              <FontAwesomeIcon icon={faEdit} />
                            </button>
                            
                            <button
                              onClick={() => handleDelete(course.id)}
                              className="btn btn-outline p-2 hover:bg-red-50 hover:text-red-600 transition-colors"
                              title="Удалить"
                            >
                              <FontAwesomeIcon icon={faTrash} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Пагинация */}
      {filteredCourses.length > 0 && (
        <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            Показано <span className="font-medium">1-{filteredCourses.length}</span> из{' '}
            <span className="font-medium">{courses.length}</span> курсов
          </div>
          <div className="flex gap-2">
            <button className="btn btn-secondary">
              <FontAwesomeIcon icon={faSort} className="mr-2" />
              Экспорт данных
            </button>
            <button 
              className="btn btn-primary"
              onClick={fetchCourses}
            >
              <FontAwesomeIcon icon={faSpinner} className="mr-2" />
              Обновить
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default CoursesTable;