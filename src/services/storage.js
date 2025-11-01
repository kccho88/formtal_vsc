// 로컬 스토리지를 이용한 데이터 저장 서비스

const STORAGE_KEY = 'formtal-planner-data';

export const StorageService = {
  // 모든 데이터 가져오기
  getAllData() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : {};
    } catch (error) {
      console.error('데이터 로드 실패:', error);
      return {};
    }
  },

  // 특정 날짜 데이터 가져오기
  getDateData(date) {
    const allData = this.getAllData();
    return allData[date] || {
      dailyGoal: '',
      todos: [],
      schedules: [],
      memo: ''
    };
  },

  // 특정 날짜 데이터 저장
  saveDateData(date, data) {
    try {
      const allData = this.getAllData();
      allData[date] = {
        ...data,
        lastUpdated: new Date().toISOString()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allData));
      return true;
    } catch (error) {
      console.error('데이터 저장 실패:', error);
      return false;
    }
  },

  // 검색
  searchData(keyword) {
    if (!keyword.trim()) return [];
    
    const allData = this.getAllData();
    const results = [];
    
    Object.keys(allData).forEach(date => {
      const data = allData[date];
      let hasMatch = false;
      
      // 목표에서 검색
      if (data.dailyGoal.toLowerCase().includes(keyword.toLowerCase())) {
        hasMatch = true;
      }
      
      // 할 일에서 검색
      data.todos.forEach(todo => {
        if (todo.text.toLowerCase().includes(keyword.toLowerCase())) {
          hasMatch = true;
        }
      });
      
      // 일정에서 검색
      data.schedules.forEach(schedule => {
        if (schedule.title.toLowerCase().includes(keyword.toLowerCase())) {
          hasMatch = true;
        }
      });
      
      // 메모에서 검색
      if (data.memo.toLowerCase().includes(keyword.toLowerCase())) {
        hasMatch = true;
      }
      
      if (hasMatch) {
        results.push({ date, ...data });
      }
    });
    
    return results.sort((a, b) => new Date(b.date) - new Date(a.date));
  },

  // 데이터 내보내기
  exportData() {
    const allData = this.getAllData();
    const dataStr = JSON.stringify(allData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `formtal-planner-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
};
