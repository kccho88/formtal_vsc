import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Target, 
  CheckSquare, 
  Calendar, 
  FileText, 
  Search, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  Plus,
  X,
  Quote,
  TrendingUp,
  Sparkles,
  Crown,
  Award,
  Star,
  Zap,
  Gem,
  Calendar as CalendarIcon,
  Home,
  CalendarDays,
  Notebook,
  Clock,
  Eye,
  MapPin
} from 'lucide-react';
import { StorageService } from './services/storage';
import './index.css';

function App() {
  const [currentDate, setCurrentDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [activeView, setActiveView] = useState('daily');
  const [dailyGoal, setDailyGoal] = useState('');
  const [todos, setTodos] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [memo, setMemo] = useState('');
  const [yearlyPlans, setYearlyPlans] = useState({});
  const [monthlyGoals, setMonthlyGoals] = useState('');
  const [vision, setVision] = useState('');
  const [notes, setNotes] = useState('');
  const [newTodo, setNewTodo] = useState('');
  const [newScheduleTime, setNewScheduleTime] = useState('');
  const [newScheduleTitle, setNewScheduleTitle] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearch, setShowSearch] = useState(false);

  // 뷰 옵션
  const viewOptions = [
    { id: 'yearly', name: 'YEARLY', icon: Calendar, color: 'from-blue-500 to-blue-600' },
    { id: 'guide', name: 'GUIDE', icon: BookOpen, color: 'from-purple-500 to-purple-600' },
    { id: 'vision', name: 'VISION', icon: Eye, color: 'from-indigo-500 to-indigo-600' },
    { id: 'monthly', name: 'MONTHLY', icon: CalendarDays, color: 'from-green-500 to-green-600' },
    { id: 'future', name: 'FUTURE', icon: Clock, color: 'from-orange-500 to-orange-600' },
    { id: 'note', name: 'NOTE', icon: Notebook, color: 'from-gray-500 to-gray-600' },
    { id: 'daily', name: 'DAILY', icon: Home, color: 'from-red-500 to-red-600' }
  ];

  // 데이터 로드
  useEffect(() => {
    const data = StorageService.getDateData(currentDate);
    setDailyGoal(data.dailyGoal || '');
    setTodos(data.todos || []);
    setSchedules(data.schedules || []);
    setMemo(data.memo || '');
    setYearlyPlans(data.yearlyPlans || {});
    setMonthlyGoals(data.monthlyGoals || '');
    setVision(data.vision || '');
    setNotes(data.notes || '');
  }, [currentDate]);

  // 데이터 저장
  useEffect(() => {
    const saveData = () => {
      StorageService.saveDateData(currentDate, {
        dailyGoal,
        todos,
        schedules,
        memo,
        yearlyPlans,
        monthlyGoals,
        vision,
        notes
      });
    };

    const timeoutId = setTimeout(saveData, 1000);
    return () => clearTimeout(timeoutId);
  }, [currentDate, dailyGoal, todos, schedules, memo, yearlyPlans, monthlyGoals, vision, notes]);

  // 기본 함수들
  const addTodo = () => {
    if (newTodo.trim()) {
      const todo = {
        id: Date.now().toString(),
        text: newTodo.trim(),
        completed: false,
        priority: 'medium'
      };
      setTodos([...todos, todo]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const addSchedule = () => {
    if (newScheduleTime && newScheduleTitle.trim()) {
      const schedule = {
        id: Date.now().toString(),
        time: newScheduleTime,
        title: newScheduleTitle.trim()
      };
      setSchedules([...schedules, schedule]);
      setNewScheduleTime('');
      setNewScheduleTitle('');
    }
  };

  const deleteSchedule = (id) => {
    setSchedules(schedules.filter(schedule => schedule.id !== id));
  };

  const handleSearch = () => {
    if (searchKeyword.trim()) {
      const results = StorageService.searchData(searchKeyword);
      setSearchResults(results);
      setShowSearch(true);
    } else {
      setSearchResults([]);
      setShowSearch(false);
    }
  };

  const selectSearchDate = (date) => {
    setCurrentDate(date);
    setShowSearch(false);
    setSearchKeyword('');
    setSearchResults([]);
  };

  const exportData = () => {
    StorageService.exportData();
  };

  const navigateDate = (direction) => {
    const date = new Date(currentDate);
    date.setDate(date.getDate() + direction);
    setCurrentDate(date.toISOString().split('T')[0]);
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      weekday: 'long'
    };
    return date.toLocaleDateString('ko-KR', options);
  };

  const completionRate = todos.length > 0 
    ? Math.round((todos.filter(todo => todo.completed).length / todos.length) * 100)
    : 0;

  // 년도와 월 정보
  const currentYear = new Date(currentDate).getFullYear();
  const currentMonth = new Date(currentDate).getMonth() + 1;
  const currentDay = new Date(currentDate).getDate();

  // 렌더링 함수들
  const renderYearlyView = () => (
    <div className="planner-layout">
      <div className="planner-header-section">
        <div className="planner-year-header">
          <h1 className="planner-year-title">{currentYear} YEARLY PLAN</h1>
        </div>
      </div>
      
      <div className="yearly-grid">
        {Array.from({ length: 12 }, (_, i) => {
          const monthNum = i + 1;
          const monthName = new Date(currentYear, i).toLocaleDateString('ko-KR', { month: 'long' });
          
          return (
            <div key={monthNum} className="yearly-month-card">
              <div className="month-header">
                <span className="month-number">{monthNum}</span>
                <span className="month-name">{monthName}</span>
              </div>
              <div className="month-content">
                <textarea
                  value={yearlyPlans[monthNum] || ''}
                  onChange={(e) => setYearlyPlans({...yearlyPlans, [monthNum]: e.target.value})}
                  placeholder="이 달의 주요 목표와 계획을 작성하세요..."
                  className="month-textarea"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderVisionView = () => (
    <div className="planner-layout">
      <div className="planner-header-section">
        <div className="planner-year-header">
          <h1 className="planner-year-title">{currentYear} VISION</h1>
          <p className="planner-subtitle">가치 / 역할 / 사명 / 목표</p>
        </div>
      </div>
      
      <div className="vision-grid">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="vision-card">
            <div className="vision-header">
              <div className="vision-icon">
                <div className="vision-circle">
                  <Star className="w-6 h-6 text-gold-600" />
                </div>
              </div>
              <div className="vision-labels">
                <div className="vision-label">가치 / 역할 / 사명영역 :</div>
                <div className="vision-purpose">목표 달성을 위한 원칙영역 :</div>
              </div>
            </div>
            <div className="vision-content">
              <textarea
                className="vision-textarea"
                placeholder="핵심 가치와 목표를 작성하세요..."
              />
            </div>
            <div className="vision-footer">
              <div className="vision-footer-left">
                <label>순서</label>
                <input type="text" className="vision-order" placeholder="우선순위" />
              </div>
              <div className="vision-footer-right">
                <label>기한</label>
                <input type="text" className="vision-deadline" placeholder="목표 기한" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMonthlyView = () => (
    <div className="planner-layout">
      <div className="planner-header-section">
        <div className="monthly-header">
          <h1 className="monthly-title">{currentMonth}월</h1>
          <p className="monthly-period">{currentYear}. 12. 29 ~ {currentYear}. 1. 4</p>
        </div>
      </div>
      
      <div className="monthly-layout">
        <div className="monthly-left">
          <div className="monthly-calendar-section">
            <div className="calendar-grid-monthly">
              <div className="calendar-weekdays">
                {['일', '월', '화', '수', '목', '금', '토'].map(day => (
                  <div key={day} className="weekday-cell">{day}</div>
                ))}
              </div>
              <div className="calendar-days-grid">
                {Array.from({ length: 35 }, (_, i) => (
                  <div key={i} className="calendar-day-cell">
                    <span className="day-number">{i + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="monthly-sections">
            <div className="monthly-section">
              <div className="section-header-red">
                <span className="section-number">1</span>
                <span className="section-title">목표달성</span>
              </div>
              <textarea className="section-textarea" placeholder="이달의 주요 목표를 작성하세요..." />
            </div>
            
            <div className="monthly-section">
              <div className="section-header-blue">
                <span className="section-number">2</span>
                <span className="section-title">금요일</span>
              </div>
              <textarea className="section-textarea" placeholder="금요일 계획을 작성하세요..." />
            </div>
          </div>
        </div>
        
        <div className="monthly-right">
          <div className="weekly-compass">
            <div className="compass-header">Weekly Compass</div>
            <div className="compass-content">
              <div className="compass-item">
                <label>한주의 목표</label>
                <input type="text" className="compass-input" />
              </div>
              <div className="compass-item">
                <label>건강(운동)</label>
                <input type="text" className="compass-input" />
              </div>
              <div className="compass-item">
                <label>관계</label>
                <input type="text" className="compass-input" />
              </div>
              <div className="compass-item">
                <label>경력</label>
                <input type="text" className="compass-input" />
              </div>
              <div className="compass-item">
                <label>경제(돈완)</label>
                <input type="text" className="compass-input" />
              </div>
              <div className="compass-item">
                <label>여가</label>
                <input type="text" className="compass-input" />
              </div>
              <div className="compass-item">
                <label>학습</label>
                <input type="text" className="compass-input" />
              </div>
            </div>
            
            <div className="note-section">
              <label>NOTE</label>
              <textarea className="note-textarea" placeholder="주간 노트를 작성하세요..."></textarea>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDailyView = () => (
    <div className="planner-layout">
      <div className="planner-header-section">
        <div className="daily-header">
          <div className="daily-date-section">
            <div className="date-large">{currentDay}</div>
            <div className="date-info">
              <div className="weekday">{new Date(currentDate).toLocaleDateString('ko-KR', { weekday: 'long' })}</div>
              <div className="month-year">{currentMonth}월 {currentYear}</div>
            </div>
          </div>
          <div className="daily-quote">
            <p className="quote-text">성취는 경지 안의 일관이 순전히 어치되며 극는 적설 찬 단품도</p>
            <p className="quote-author">— 이화경 대표</p>
          </div>
        </div>
      </div>
      
      <div className="daily-content">
        <div className="daily-left">
          <div className="daily-section">
            <div className="section-label">목표달성 진보</div>
            <textarea 
              value={dailyGoal}
              onChange={(e) => setDailyGoal(e.target.value)}
              className="daily-textarea"
              placeholder="오늘의 목표를 작성하세요..."
            />
          </div>
          
          <div className="daily-schedule">
            <div className="time-slots">
              {['AM', ...Array.from({length: 12}, (_, i) => `${i + 1}`), 'PM', ...Array.from({length: 12}, (_, i) => `${i + 1}`)]
                .map((time, index) => (
                  <div key={index} className="time-slot">
                    <div className="time-label">{time}</div>
                    <div className="time-content">
                      {schedules
                        .filter(schedule => {
                          const hour = parseInt(schedule.time.split(':')[0]);
                          if (time === 'AM') return hour < 12;
                          if (time === 'PM') return hour >= 12;
                          if (index <= 12) return hour === parseInt(time) && hour < 12;
                          return hour === parseInt(time) && hour >= 12;
                        })
                        .map(schedule => (
                          <div key={schedule.id} className="schedule-item-daily">
                            <span>{schedule.title}</span>
                            <button onClick={() => deleteSchedule(schedule.id)} className="delete-btn-small">
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))
                      }
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
        </div>
        
        <div className="daily-right">
          <div className="daily-goals-section">
            <div className="goals-header">오늘의 주요성과</div>
            <div className="goals-content">
              <div className="add-todo-section">
                <input
                  type="text"
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  placeholder="새로운 할 일을 입력하세요..."
                  className="todo-input-daily"
                  onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                />
                <button onClick={addTodo} className="add-btn-daily">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              
              <div className="todos-list">
                {todos.map((todo) => (
                  <div key={todo.id} className="todo-item-daily">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="todo-checkbox-daily"
                    />
                    <span className={`todo-text-daily ${todo.completed ? 'completed' : ''}`}>
                      {todo.text}
                    </span>
                    <button onClick={() => deleteTodo(todo.id)} className="delete-btn-small">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="daily-add-schedule">
            <div className="add-schedule-form">
              <input
                type="time"
                value={newScheduleTime}
                onChange={(e) => setNewScheduleTime(e.target.value)}
                className="time-input-daily"
              />
              <input
                type="text"
                value={newScheduleTitle}
                onChange={(e) => setNewScheduleTitle(e.target.value)}
                placeholder="일정 제목"
                className="schedule-input-daily"
                onKeyPress={(e) => e.key === 'Enter' && addSchedule()}
              />
              <button onClick={addSchedule} className="add-btn-daily">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCurrentView = () => {
    switch (activeView) {
      case 'yearly': return renderYearlyView();
      case 'vision': return renderVisionView();
      case 'monthly': return renderMonthlyView();
      case 'daily': return renderDailyView();
      case 'guide': return <div className="planner-layout"><div className="coming-soon">Guide 페이지 준비 중입니다.</div></div>;
      case 'future': return <div className="planner-layout"><div className="coming-soon">Future 페이지 준비 중입니다.</div></div>;
      case 'note': return <div className="planner-layout"><div className="coming-soon">Note 페이지 준비 중입니다.</div></div>;
      default: return renderDailyView();
    }
  };

  return (
    <div className="planner-app">
      {/* 상단 네비게이션 */}
      <header className="planner-nav">
        <div className="nav-content">
          <div className="nav-tabs">
            {viewOptions.map(view => {
              const IconComponent = view.icon;
              return (
                <button
                  key={view.id}
                  onClick={() => setActiveView(view.id)}
                  className={`nav-tab ${activeView === view.id ? 'active' : ''}`}
                >
                  <span className="nav-tab-text">{view.name}</span>
                </button>
              );
            })}
          </div>
          
          <div className="nav-actions">
            {activeView === 'daily' && (
              <div className="date-navigation">
                <button onClick={() => navigateDate(-1)} className="nav-btn">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <input
                  type="date"
                  value={currentDate}
                  onChange={(e) => setCurrentDate(e.target.value)}
                  className="date-input-nav"
                />
                <button onClick={() => navigateDate(1)} className="nav-btn">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
            
            <button onClick={exportData} className="export-btn">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="planner-main">
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default App;
