import React, { useState, useEffect } from 'react';
import { StorageService } from './services/storage';
import './index.css';

function App() {
  const [currentDate, setCurrentDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [dailyGoal, setDailyGoal] = useState('');
  const [todos, setTodos] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [memo, setMemo] = useState('');
  const [newTodo, setNewTodo] = useState('');
  const [newScheduleTime, setNewScheduleTime] = useState('');
  const [newScheduleTitle, setNewScheduleTitle] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearch, setShowSearch] = useState(false);

  // 날짜별 데이터 로드
  useEffect(() => {
    const data = StorageService.getDateData(currentDate);
    setDailyGoal(data.dailyGoal);
    setTodos(data.todos);
    setSchedules(data.schedules);
    setMemo(data.memo);
  }, [currentDate]);

  // 데이터 저장
  useEffect(() => {
    const saveData = () => {
      StorageService.saveDateData(currentDate, {
        dailyGoal,
        todos,
        schedules,
        memo
      });
    };

    const timeoutId = setTimeout(saveData, 1000); // 1초 지연 후 저장
    return () => clearTimeout(timeoutId);
  }, [currentDate, dailyGoal, todos, schedules, memo]);

  // 할 일 추가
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

  // 할 일 완료 토글
  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // 할 일 삭제
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // 일정 추가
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

  // 일정 삭제
  const deleteSchedule = (id) => {
    setSchedules(schedules.filter(schedule => schedule.id !== id));
  };

  // 검색 기능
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

  // 검색 결과에서 날짜 선택
  const selectSearchDate = (date) => {
    setCurrentDate(date);
    setShowSearch(false);
    setSearchKeyword('');
    setSearchResults([]);
  };

  // 데이터 내보내기
  const exportData = () => {
    StorageService.exportData();
  };

  // 완료율 계산
  const completionRate = todos.length > 0 
    ? Math.round((todos.filter(todo => todo.completed).length / todos.length) * 100)
    : 0;

  // 날짜 포맷팅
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

  // 명언 목록
  const quotes = [
    { text: "계획 없는 목표는 단지 바람일 뿐이다.", author: "앙투안 드 생텍쥐페리" },
    { text: "오늘 할 수 있는 일을 내일로 미루지 말라.", author: "벤자민 프랭클린" },
    { text: "성공은 준비와 기회가 만나는 지점이다.", author: "바비 언서" },
    { text: "시간을 관리하는 것은 삶을 관리하는 것이다.", author: "피터 드러커" },
    { text: "하루하루가 인생이다.", author: "법정" }
  ];

  // 오늘의 명언 선택
  const getTodayQuote = () => {
    const dateNumber = new Date(currentDate).getTime();
    const index = Math.floor(dateNumber / (1000 * 60 * 60 * 24)) % quotes.length;
    return quotes[index];
  };

  const todayQuote = getTodayQuote();

  return (
    <div className="min-h-screen bg-ivory-50 font-noto">
      {/* 헤더 */}
      <header className="bg-white shadow-lg border-b border-ivory-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">���</span>
              <h1 className="text-xl font-bold text-ivory-800">폼탈 플래너</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <input
                type="date"
                value={currentDate}
                onChange={(e) => setCurrentDate(e.target.value)}
                className="px-3 py-2 border border-ivory-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ivory-500"
              />
              <span className="text-lg font-medium text-ivory-800">
                {formatDate(currentDate)}
              </span>
            </div>

            {/* 검색 및 액션 버튼 */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <input
                  type="text"
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  placeholder="검색..."
                  className="px-3 py-2 border border-ivory-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ivory-500"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
                <button
                  onClick={handleSearch}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-ivory-600 hover:text-ivory-800"
                >
                  ���
                </button>
              </div>
              
              <button
                onClick={exportData}
                className="px-3 py-2 bg-ivory-600 text-white rounded-lg hover:bg-ivory-700 transition-colors"
                title="데이터 내보내기"
              >
                ���
              </button>
            </div>
          </div>

          {/* 검색 결과 */}
          {showSearch && searchResults.length > 0 && (
            <div className="mt-4 bg-white border border-ivory-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
              <div className="p-3 border-b border-ivory-200 font-semibold text-ivory-800">
                검색 결과 ({searchResults.length}개)
              </div>
              {searchResults.map((result, index) => (
                <div 
                  key={index}
                  onClick={() => selectSearchDate(result.date)}
                  className="p-3 border-b border-ivory-100 hover:bg-ivory-50 cursor-pointer"
                >
                  <div className="font-medium text-ivory-800">{formatDate(result.date)}</div>
                  <div className="text-sm text-ivory-600 truncate">
                    {result.dailyGoal && `목표: ${result.dailyGoal}`}
                    {result.memo && ` | 메모: ${result.memo}`}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="container mx-auto px-4 py-6">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* 오늘의 명언 */}
          <div className="bg-white rounded-lg shadow-lg p-6 text-center border border-ivory-200 paper-texture">
            <blockquote className="text-lg italic text-ivory-700 mb-2">
              "{todayQuote.text}"
            </blockquote>
            <cite className="text-sm text-ivory-500">- {todayQuote.author} -</cite>
          </div>

          {/* 메인 콘텐츠 그리드 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 좌측: 목표 및 할 일 */}
            <div className="space-y-6">
              {/* 오늘의 목표 */}
              <div className="bg-white rounded-lg shadow-paper p-6 border border-ivory-200">
                <h2 className="text-xl font-bold text-ivory-800 mb-4 flex items-center gap-2">
                  ��� <span>오늘의 목표</span>
                </h2>
                <textarea
                  value={dailyGoal}
                  onChange={(e) => setDailyGoal(e.target.value)}
                  placeholder="오늘 달성하고 싶은 목표를 작성하세요..."
                  className="w-full h-24 p-3 border border-ivory-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-ivory-500 bg-ivory-50"
                />
              </div>

              {/* 할 일 목록 */}
              <div className="bg-white rounded-lg shadow-paper p-6 border border-ivory-200">
                <h2 className="text-xl font-bold text-ivory-800 mb-4 flex items-center gap-2">
                  ��� <span>할 일 목록</span>
                </h2>
                
                {/* 할 일 추가 */}
                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    placeholder="새로운 할 일을 입력하세요..."
                    className="flex-1 p-3 border border-ivory-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ivory-500 bg-ivory-50"
                    onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                  />
                  <button
                    onClick={addTodo}
                    className="px-4 py-2 bg-ivory-600 text-white rounded-md hover:bg-ivory-700 transition-colors"
                  >
                    추가
                  </button>
                </div>

                {/* 할 일 목록 */}
                <div className="space-y-2">
                  {todos.map((todo) => (
                    <div key={todo.id} className="flex items-center gap-3 p-3 bg-ivory-50 rounded-md border border-ivory-200">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleTodo(todo.id)}
                        className="w-5 h-5 text-ivory-600 rounded focus:ring-ivory-500"
                      />
                      <span className={`flex-1 ${todo.completed ? 'line-through text-ivory-500' : 'text-ivory-800'}`}>
                        {todo.text}
                      </span>
                      <button
                        onClick={() => deleteTodo(todo.id)}
                        className="text-red-500 hover:text-red-700 px-2 py-1 text-sm"
                      >
                        삭제
                      </button>
                    </div>
                  ))}
                </div>

                {/* 완료율 */}
                {todos.length > 0 && (
                  <div className="mt-4">
                    <div className="flex justify-between text-sm text-ivory-600 mb-1">
                      <span>완료율</span>
                      <span>{completionRate}%</span>
                    </div>
                    <div className="w-full bg-ivory-200 rounded-full h-3">
                      <div 
                        className="bg-ivory-600 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${completionRate}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 우측: 일정표 및 메모 */}
            <div className="space-y-6">
              {/* 시간별 일정표 */}
              <div className="bg-white rounded-lg shadow-paper p-6 border border-ivory-200">
                <h2 className="text-xl font-bold text-ivory-800 mb-4 flex items-center gap-2">
                  ��� <span>시간별 일정</span>
                </h2>
                
                {/* 일정 추가 */}
                <div className="flex gap-2 mb-4">
                  <input
                    type="time"
                    value={newScheduleTime}
                    onChange={(e) => setNewScheduleTime(e.target.value)}
                    className="p-3 border border-ivory-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ivory-500 bg-ivory-50"
                  />
                  <input
                    type="text"
                    value={newScheduleTitle}
                    onChange={(e) => setNewScheduleTitle(e.target.value)}
                    placeholder="일정 제목을 입력하세요..."
                    className="flex-1 p-3 border border-ivory-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ivory-500 bg-ivory-50"
                    onKeyPress={(e) => e.key === 'Enter' && addSchedule()}
                  />
                  <button
                    onClick={addSchedule}
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                  >
                    추가
                  </button>
                </div>

                {/* 일정 목록 */}
                <div className="space-y-2">
                  {schedules
                    .sort((a, b) => a.time.localeCompare(b.time))
                    .map((schedule) => (
                      <div key={schedule.id} className="flex items-center gap-3 p-3 bg-ivory-50 rounded-md border border-ivory-200">
                        <span className="font-mono text-sm text-green-600 min-w-[60px] font-bold">
                          {schedule.time}
                        </span>
                        <span className="flex-1 text-ivory-800">{schedule.title}</span>
                        <button
                          onClick={() => deleteSchedule(schedule.id)}
                          className="text-red-500 hover:text-red-700 px-2 py-1 text-sm"
                        >
                          삭제
                        </button>
                      </div>
                    ))}
                </div>
              </div>

              {/* 메모 */}
              <div className="bg-white rounded-lg shadow-paper p-6 border border-ivory-200">
                <h2 className="text-xl font-bold text-ivory-800 mb-4 flex items-center gap-2">
                  ��� <span>메모</span>
                </h2>
                <textarea
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                  placeholder="오늘의 메모를 자유롭게 작성하세요..."
                  className="w-full h-32 p-3 border border-ivory-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-ivory-500 bg-ivory-50"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
