// 전역 변수
let todos = [];
let currentDate = new Date();
let editingTodoId = null;
let currentImageFile = null;
let currentEditImageFile = null;
let currentMemoTodoId = null;

// DOM 요소들
const todoInput = document.getElementById('todoInput');
const todoDate = document.getElementById('todoDate');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoList = document.getElementById('todoList');
const listViewBtn = document.getElementById('listViewBtn');
const calendarViewBtn = document.getElementById('calendarViewBtn');
const valorantViewBtn = document.getElementById('valorantViewBtn');
const listView = document.getElementById('listView');
const calendarView = document.getElementById('calendarView');
const valorantView = document.getElementById('valorantView');
const currentMonth = document.getElementById('currentMonth');
const prevMonth = document.getElementById('prevMonth');
const nextMonth = document.getElementById('nextMonth');
const calendarDays = document.getElementById('calendarDays');
const editModal = document.getElementById('editModal');
const editTodoInput = document.getElementById('editTodoInput');
const editTodoDate = document.getElementById('editTodoDate');
const saveEditBtn = document.getElementById('saveEditBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');

// 이미지 관련 DOM 요소들
const todoImage = document.getElementById('todoImage');
const imageUploadBtn = document.getElementById('imageUploadBtn');
const imagePreview = document.getElementById('imagePreview');
const previewImg = document.getElementById('previewImg');
const removeImageBtn = document.getElementById('removeImageBtn');
const editTodoImage = document.getElementById('editTodoImage');
const editImageUploadBtn = document.getElementById('editImageUploadBtn');
const editImagePreview = document.getElementById('editImagePreview');
const editPreviewImg = document.getElementById('editPreviewImg');
const editRemoveImageBtn = document.getElementById('editRemoveImageBtn');

// 메모장 관련 DOM 요소들
const memoSidebar = document.getElementById('memoSidebar');
const memoOverlay = document.getElementById('memoOverlay');
const memoTitle = document.getElementById('memoTitle');
const memoDate = document.getElementById('memoDate');
const memoStatus = document.getElementById('memoStatus');
const memoTextarea = document.getElementById('memoTextarea');
const charCount = document.getElementById('charCount');
const closeMemoBtn = document.getElementById('closeMemoBtn');
const saveMemoBtn = document.getElementById('saveMemoBtn');
const clearMemoBtn = document.getElementById('clearMemoBtn');

// 발로란트 관련 DOM 요소들
const currentRank = document.getElementById('currentRank');
const mainAgent = document.getElementById('mainAgent');
const targetRank = document.getElementById('targetRank');
const strategyTextarea = document.getElementById('strategyTextarea');
const winRate = document.getElementById('winRate');
const avgKills = document.getElementById('avgKills');
const avgDeaths = document.getElementById('avgDeaths');
const avgAssists = document.getElementById('avgAssists');
const saveValorantData = document.getElementById('saveValorantData');
const resetValorantData = document.getElementById('resetValorantData');
const openTrackerBtn = document.getElementById('openTrackerBtn');

// 초기화
document.addEventListener('DOMContentLoaded', function() {
    loadTodos();
    setupEventListeners();
    updateCalendar();
    setDefaultDate();
    loadValorantData();
    
    // 디버깅: 버튼이 제대로 로드되었는지 확인
    console.log('openTrackerBtn:', openTrackerBtn);
    if (openTrackerBtn) {
        console.log('전적검색 버튼이 성공적으로 로드되었습니다!');
    } else {
        console.error('전적검색 버튼을 찾을 수 없습니다!');
    }
});

// 이벤트 리스너 설정
function setupEventListeners() {
    // 할일 추가
    addTodoBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    // 뷰 전환
    listViewBtn.addEventListener('click', () => switchView('list'));
    calendarViewBtn.addEventListener('click', () => switchView('calendar'));
    valorantViewBtn.addEventListener('click', () => {
        console.log('발로란트 버튼이 클릭되었습니다!');
        switchView('valorant');
    });

    // 달력 네비게이션
    prevMonth.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        updateCalendar();
    });
    nextMonth.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        updateCalendar();
    });

    // 모달 이벤트
    saveEditBtn.addEventListener('click', saveEdit);
    cancelEditBtn.addEventListener('click', closeEditModal);
    editModal.addEventListener('click', function(e) {
        if (e.target === editModal) {
            closeEditModal();
        }
    });

    // 이미지 업로드 이벤트
    imageUploadBtn.addEventListener('click', () => todoImage.click());
    todoImage.addEventListener('change', handleImageUpload);
    removeImageBtn.addEventListener('click', removeImage);
    
    editImageUploadBtn.addEventListener('click', () => editTodoImage.click());
    editTodoImage.addEventListener('change', handleEditImageUpload);
    editRemoveImageBtn.addEventListener('click', removeEditImage);

    // 메모장 이벤트
    closeMemoBtn.addEventListener('click', closeMemoSidebar);
    saveMemoBtn.addEventListener('click', saveMemo);
    clearMemoBtn.addEventListener('click', clearMemo);
    memoOverlay.addEventListener('click', closeMemoSidebar);
    memoTextarea.addEventListener('input', updateCharCount);

    // 발로란트 이벤트
    saveValorantData.addEventListener('click', saveValorantDataFunction);
    resetValorantData.addEventListener('click', resetValorantDataFunction);
    
    // 전적검색 버튼 이벤트 리스너 추가
    if (openTrackerBtn) {
        openTrackerBtn.addEventListener('click', openTracker);
        console.log('전적검색 버튼 이벤트 리스너가 추가되었습니다!');
    } else {
        console.error('전적검색 버튼을 찾을 수 없어 이벤트 리스너를 추가할 수 없습니다!');
    }
}

// 기본 날짜 설정
function setDefaultDate() {
    const today = new Date();
    const dateString = today.toISOString().split('T')[0];
    todoDate.value = dateString;
}

// 뷰 전환
function switchView(view) {
    console.log('뷰 전환:', view);
    
    // 모든 뷰와 버튼 비활성화
    listView.classList.remove('active');
    calendarView.classList.remove('active');
    valorantView.classList.remove('active');
    listViewBtn.classList.remove('active');
    calendarViewBtn.classList.remove('active');
    valorantViewBtn.classList.remove('active');

    // 선택된 뷰와 버튼 활성화
    if (view === 'list') {
        listView.classList.add('active');
        listViewBtn.classList.add('active');
    } else if (view === 'calendar') {
        calendarView.classList.add('active');
        calendarViewBtn.classList.add('active');
    } else if (view === 'valorant') {
        valorantView.classList.add('active');
        valorantViewBtn.classList.add('active');
        console.log('발로란트 뷰가 활성화되었습니다!');
        console.log('valorantView:', valorantView);
        console.log('openTrackerBtn:', openTrackerBtn);
    }
}

// 할일 추가
async function addTodo() {
    const text = todoInput.value.trim();
    const date = todoDate.value;

    if (!text) {
        alert('할일을 입력해주세요!');
        return;
    }

    if (!date) {
        alert('날짜를 선택해주세요!');
        return;
    }

    const todo = {
        id: Date.now(),
        text: text,
        date: date,
        completed: false,
        createdAt: new Date().toISOString(),
        image: currentImageFile ? await convertToBase64(currentImageFile) : null,
        memo: ''
    };

    todos.push(todo);
    saveTodos();
    renderTodos();
    updateCalendar();
    
    // 입력 필드 초기화
    todoInput.value = '';
    setDefaultDate();
    removeImage();
}

// 할일 목록 렌더링
function renderTodos() {
    todoList.innerHTML = '';

    if (todos.length === 0) {
        todoList.innerHTML = '<li style="text-align: center; color: #999; padding: 20px;">등록된 할일이 없습니다.</li>';
        return;
    }

    // 날짜순으로 정렬
    const sortedTodos = [...todos].sort((a, b) => {
        if (a.date !== b.date) {
            return new Date(a.date) - new Date(b.date);
        }
        return new Date(a.createdAt) - new Date(b.createdAt);
    });

    sortedTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        
        const dateObj = new Date(todo.date);
        const formattedDate = dateObj.toLocaleDateString('ko-KR', {
            month: 'short',
            day: 'numeric'
        });

        li.innerHTML = `
            <div class="todo-content" onclick="openMemoSidebar(${todo.id})">
                <div class="todo-checkbox ${todo.completed ? 'checked' : ''}" onclick="event.stopPropagation(); toggleTodo(${todo.id})"></div>
                ${todo.image ? `<img src="${todo.image}" alt="할일 이미지" class="todo-image" onclick="event.stopPropagation(); showImageModal('${todo.image}')">` : ''}
                <div class="todo-text-container">
                    <span class="todo-text">${escapeHtml(todo.text)}</span>
                    <span class="todo-date">${formattedDate}</span>
                </div>
                ${todo.memo ? '<div class="memo-indicator" title="메모가 있습니다">📝</div>' : ''}
            </div>
            <div class="todo-actions">
                <button class="todo-btn edit-btn" onclick="event.stopPropagation(); editTodo(${todo.id})">수정</button>
                <button class="todo-btn delete-btn" onclick="event.stopPropagation(); deleteTodo(${todo.id})">삭제</button>
            </div>
        `;

        todoList.appendChild(li);
    });
}

// 할일 완료 토글
function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
        updateCalendar();
    }
}

// 할일 삭제
function deleteTodo(id) {
    if (confirm('정말로 삭제하시겠습니까?')) {
        todos = todos.filter(t => t.id !== id);
        saveTodos();
        renderTodos();
        updateCalendar();
    }
}

// 할일 수정
function editTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        editingTodoId = id;
        editTodoInput.value = todo.text;
        editTodoDate.value = todo.date;
        
        // 기존 이미지가 있으면 표시
        if (todo.image) {
            editPreviewImg.src = todo.image;
            editImagePreview.style.display = 'block';
        } else {
            editImagePreview.style.display = 'none';
        }
        
        editModal.style.display = 'block';
    }
}

// 수정 저장
async function saveEdit() {
    const text = editTodoInput.value.trim();
    const date = editTodoDate.value;

    if (!text) {
        alert('할일을 입력해주세요!');
        return;
    }

    if (!date) {
        alert('날짜를 선택해주세요!');
        return;
    }

    const todo = todos.find(t => t.id === editingTodoId);
    if (todo) {
        todo.text = text;
        todo.date = date;
        if (currentEditImageFile) {
            todo.image = await convertToBase64(currentEditImageFile);
        }
        saveTodos();
        renderTodos();
        updateCalendar();
        closeEditModal();
    }
}

// 수정 모달 닫기
function closeEditModal() {
    editModal.style.display = 'none';
    editingTodoId = null;
    editTodoInput.value = '';
    editTodoDate.value = '';
    removeEditImage();
}

// 달력 업데이트
function updateCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    currentMonth.textContent = `${year}년 ${month + 1}월`;
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    calendarDays.innerHTML = '';
    
    // 6주 * 7일 = 42일
    for (let i = 0; i < 42; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);
        
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        
        if (date.getMonth() !== month) {
            dayElement.classList.add('other-month');
        }
        
        if (isToday(date)) {
            dayElement.classList.add('today');
        }
        
        dayElement.innerHTML = `
            <div class="day-number">${date.getDate()}</div>
            <div class="day-todos">${getDayTodos(date)}</div>
        `;
        
        dayElement.addEventListener('click', () => {
            const dateString = date.toISOString().split('T')[0];
            todoDate.value = dateString;
            switchView('list');
        });
        
        calendarDays.appendChild(dayElement);
    }
}

// 오늘 날짜 확인
function isToday(date) {
    const today = new Date();
    return date.toDateString() === today.toDateString();
}

// 특정 날짜의 할일 가져오기
function getDayTodos(date) {
    const dateString = date.toISOString().split('T')[0];
    const dayTodos = todos.filter(todo => todo.date === dateString);
    
    if (dayTodos.length === 0) {
        return '';
    }
    
    return dayTodos.map(todo => 
        `<div class="day-todo-item ${todo.completed ? 'completed' : ''}">${escapeHtml(todo.text)}</div>`
    ).join('');
}

// HTML 이스케이프
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 로컬스토리지에 저장
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// 로컬스토리지에서 불러오기
function loadTodos() {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
        try {
            todos = JSON.parse(savedTodos);
            renderTodos();
        } catch (error) {
            console.error('할일 데이터를 불러오는 중 오류가 발생했습니다:', error);
            todos = [];
        }
    }
}

// 키보드 단축키
document.addEventListener('keydown', function(e) {
    // ESC 키로 모달 닫기
    if (e.key === 'Escape' && editModal.style.display === 'block') {
        closeEditModal();
    }
    
    // Ctrl + Enter로 할일 추가
    if (e.ctrlKey && e.key === 'Enter' && todoInput === document.activeElement) {
        addTodo();
    }
});

// 드래그 앤 드롭 (추가 기능)
let draggedTodo = null;

function makeTodoDraggable() {
    const todoItems = document.querySelectorAll('.todo-item');
    todoItems.forEach(item => {
        item.draggable = true;
        item.addEventListener('dragstart', function(e) {
            draggedTodo = this;
            this.style.opacity = '0.5';
        });
        
        item.addEventListener('dragend', function(e) {
            this.style.opacity = '1';
            draggedTodo = null;
        });
    });
}

// 할일 우선순위 변경 (추가 기능)
function moveTodoUp(id) {
    const index = todos.findIndex(t => t.id === id);
    if (index > 0) {
        [todos[index], todos[index - 1]] = [todos[index - 1], todos[index]];
        saveTodos();
        renderTodos();
    }
}

function moveTodoDown(id) {
    const index = todos.findIndex(t => t.id === id);
    if (index < todos.length - 1) {
        [todos[index], todos[index + 1]] = [todos[index + 1], todos[index]];
        saveTodos();
        renderTodos();
    }
}

// 통계 정보 (추가 기능)
function getTodoStats() {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const pending = total - completed;
    
    return {
        total,
        completed,
        pending,
        completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
    };
}

// 할일 검색 기능 (추가 기능)
function searchTodos(query) {
    if (!query.trim()) {
        renderTodos();
        return;
    }
    
    const filteredTodos = todos.filter(todo => 
        todo.text.toLowerCase().includes(query.toLowerCase())
    );
    
    todoList.innerHTML = '';
    filteredTodos.forEach(todo => {
        // 렌더링 로직은 renderTodos와 동일
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        
        const dateObj = new Date(todo.date);
        const formattedDate = dateObj.toLocaleDateString('ko-KR', {
            month: 'short',
            day: 'numeric'
        });

        li.innerHTML = `
            <div class="todo-content">
                <div class="todo-checkbox ${todo.completed ? 'checked' : ''}" onclick="toggleTodo(${todo.id})"></div>
                <span class="todo-text">${escapeHtml(todo.text)}</span>
                <span class="todo-date">${formattedDate}</span>
            </div>
            <div class="todo-actions">
                <button class="todo-btn edit-btn" onclick="editTodo(${todo.id})">수정</button>
                <button class="todo-btn delete-btn" onclick="deleteTodo(${todo.id})">삭제</button>
            </div>
        `;

        todoList.appendChild(li);
    });
}

// 자동 저장 (추가 기능)
setInterval(function() {
    if (todos.length > 0) {
        saveTodos();
    }
}, 30000); // 30초마다 자동 저장

// 페이지 언로드 시 저장
window.addEventListener('beforeunload', function() {
    saveTodos();
});

// 이미지 처리 함수들
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        currentImageFile = file;
        const reader = new FileReader();
        reader.onload = function(e) {
            previewImg.src = e.target.result;
            imagePreview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

function removeImage() {
    currentImageFile = null;
    todoImage.value = '';
    imagePreview.style.display = 'none';
    previewImg.src = '';
}

function handleEditImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        currentEditImageFile = file;
        const reader = new FileReader();
        reader.onload = function(e) {
            editPreviewImg.src = e.target.result;
            editImagePreview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

function removeEditImage() {
    currentEditImageFile = null;
    editTodoImage.value = '';
    editImagePreview.style.display = 'none';
    editPreviewImg.src = '';
}

function convertToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function showImageModal(imageSrc) {
    // 이미지 확대 모달 (간단한 구현)
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        cursor: pointer;
    `;
    
    const img = document.createElement('img');
    img.src = imageSrc;
    img.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        object-fit: contain;
        border-radius: 15px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
    `;
    
    modal.appendChild(img);
    document.body.appendChild(modal);
    
    modal.addEventListener('click', () => {
        document.body.removeChild(modal);
    });
}

// 메모장 관련 함수들
function openMemoSidebar(todoId) {
    const todo = todos.find(t => t.id === todoId);
    if (!todo) return;

    currentMemoTodoId = todoId;
    
    // 메모장 정보 업데이트
    memoTitle.textContent = todo.text;
    
    const dateObj = new Date(todo.date);
    const formattedDate = dateObj.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    });
    memoDate.textContent = formattedDate;
    
    memoStatus.textContent = todo.completed ? '완료' : '진행중';
    memoStatus.style.background = todo.completed ? 
        'rgba(0, 184, 148, 0.1)' : 'rgba(102, 126, 234, 0.1)';
    memoStatus.style.color = todo.completed ? '#00b894' : '#667eea';
    
    // 기존 메모 내용 로드
    memoTextarea.value = todo.memo || '';
    updateCharCount();
    
    // 사이드바 열기
    memoSidebar.classList.add('open');
    memoOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMemoSidebar() {
    memoSidebar.classList.remove('open');
    memoOverlay.classList.remove('active');
    document.body.style.overflow = '';
    currentMemoTodoId = null;
}

function saveMemo() {
    if (!currentMemoTodoId) return;
    
    const todo = todos.find(t => t.id === currentMemoTodoId);
    if (todo) {
        todo.memo = memoTextarea.value;
        saveTodos();
        
        // 저장 완료 피드백
        const originalText = saveMemoBtn.textContent;
        saveMemoBtn.textContent = '저장됨!';
        saveMemoBtn.style.background = 'linear-gradient(135deg, #00b894 0%, #00a085 100%)';
        
        setTimeout(() => {
            saveMemoBtn.textContent = originalText;
            saveMemoBtn.style.background = 'linear-gradient(135deg, #00b894 0%, #00a085 100%)';
        }, 1500);
    }
}

function clearMemo() {
    if (confirm('메모를 모두 지우시겠습니까?')) {
        memoTextarea.value = '';
        updateCharCount();
    }
}

function updateCharCount() {
    const count = memoTextarea.value.length;
    charCount.textContent = count;
    
    // 글자 수에 따른 색상 변경
    if (count > 900) {
        charCount.style.color = '#e84393';
    } else if (count > 800) {
        charCount.style.color = '#fdcb6e';
    } else {
        charCount.style.color = 'rgba(45, 55, 72, 0.6)';
    }
}

// 키보드 단축키 추가
document.addEventListener('keydown', function(e) {
    // ESC 키로 메모장 닫기
    if (e.key === 'Escape') {
        if (memoSidebar.classList.contains('open')) {
            closeMemoSidebar();
        } else if (editModal.style.display === 'block') {
            closeEditModal();
        }
    }
    
    // Ctrl + S로 메모 저장
    if (e.ctrlKey && e.key === 's' && memoSidebar.classList.contains('open')) {
        e.preventDefault();
        saveMemo();
    }
});

// 발로란트 관련 함수들
function loadValorantData() {
    const savedData = localStorage.getItem('valorantData');
    if (savedData) {
        try {
            const data = JSON.parse(savedData);
            
            // 기본 정보 로드
            if (data.currentRank) currentRank.textContent = data.currentRank;
            if (data.mainAgent) mainAgent.textContent = data.mainAgent;
            if (data.targetRank) targetRank.textContent = data.targetRank;
            if (data.strategy) strategyTextarea.value = data.strategy;
            
            // 성과 기록 로드
            if (data.winRate !== undefined) winRate.textContent = data.winRate + '%';
            if (data.avgKills !== undefined) avgKills.textContent = data.avgKills;
            if (data.avgDeaths !== undefined) avgDeaths.textContent = data.avgDeaths;
            if (data.avgAssists !== undefined) avgAssists.textContent = data.avgAssists;
            
            // 연습 계획 체크박스 로드
            if (data.practice) {
                Object.keys(data.practice).forEach(key => {
                    const checkbox = document.getElementById(key);
                    if (checkbox) {
                        checkbox.checked = data.practice[key];
                    }
                });
            }
        } catch (error) {
            console.error('발로란트 데이터 로드 중 오류:', error);
        }
    }
}

function saveValorantDataFunction() {
    const data = {
        currentRank: currentRank.textContent,
        mainAgent: mainAgent.textContent,
        targetRank: targetRank.textContent,
        strategy: strategyTextarea.value,
        winRate: parseInt(winRate.textContent) || 0,
        avgKills: parseInt(avgKills.textContent) || 0,
        avgDeaths: parseInt(avgDeaths.textContent) || 0,
        avgAssists: parseInt(avgAssists.textContent) || 0,
        practice: {
            aimPractice: document.getElementById('aimPractice').checked,
            crosshairPractice: document.getElementById('crosshairPractice').checked,
            agentPractice: document.getElementById('agentPractice').checked,
            mapStudy: document.getElementById('mapStudy').checked
        }
    };
    
    localStorage.setItem('valorantData', JSON.stringify(data));
    
    // 저장 완료 피드백
    const originalText = saveValorantData.textContent;
    saveValorantData.textContent = '저장됨!';
    saveValorantData.style.background = 'linear-gradient(135deg, #00b894 0%, #00a085 100%)';
    
    setTimeout(() => {
        saveValorantData.textContent = originalText;
        saveValorantData.style.background = 'linear-gradient(135deg, #ff4655 0%, #ff6b7a 50%, #ff8a95 100%)';
    }, 1500);
}

function resetValorantDataFunction() {
    if (confirm('모든 발로란트 데이터를 초기화하시겠습니까?')) {
        // 기본값으로 리셋
        currentRank.textContent = '언랭크';
        mainAgent.textContent = '미설정';
        targetRank.textContent = '미설정';
        strategyTextarea.value = '';
        winRate.textContent = '0%';
        avgKills.textContent = '0';
        avgDeaths.textContent = '0';
        avgAssists.textContent = '0';
        
        // 체크박스 리셋
        document.getElementById('aimPractice').checked = false;
        document.getElementById('crosshairPractice').checked = false;
        document.getElementById('agentPractice').checked = false;
        document.getElementById('mapStudy').checked = false;
        
        // 로컬스토리지에서 삭제
        localStorage.removeItem('valorantData');
        
        alert('데이터가 초기화되었습니다!');
    }
}

// 발로란트 통계 편집 기능
function makeEditable(element, type) {
    element.addEventListener('dblclick', function() {
        const currentValue = this.textContent;
        const input = document.createElement('input');
        input.type = type === 'number' ? 'number' : 'text';
        input.value = currentValue;
        input.style.cssText = `
            background: rgba(255, 255, 255, 0.2);
            border: 2px solid rgba(255, 70, 85, 0.5);
            border-radius: 8px;
            padding: 5px 10px;
            color: #2d3748;
            font-weight: 700;
            font-size: 1.1rem;
            width: 100%;
        `;
        
        this.textContent = '';
        this.appendChild(input);
        input.focus();
        input.select();
        
        const saveValue = () => {
            this.textContent = input.value;
            saveValorantDataFunction();
        };
        
        input.addEventListener('blur', saveValue);
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                saveValue();
            }
        });
    });
}

// 전적검색 기능
function openTracker() {
    // 발로란트 트래커 사이트 목록
    const trackerSites = [
        {
            name: 'Tracker.gg',
            url: 'https://tracker.gg/valorant',
            description: '가장 인기 있는 발로란트 전적검색 사이트'
        },
        {
            name: 'Valorant Stats',
            url: 'https://valorantstats.gg',
            description: '상세한 통계와 분석 제공'
        },
        {
            name: 'Blitz.gg',
            url: 'https://blitz.gg/valorant',
            description: '실시간 전적과 추천 빌드'
        }
    ];

    // 트래커 선택 모달 생성
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        backdrop-filter: blur(10px);
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: rgba(255, 255, 255, 0.1);
        padding: 40px;
        border-radius: 25px;
        width: 90%;
        max-width: 600px;
        box-shadow: 0 25px 80px rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        text-align: center;
    `;

    modalContent.innerHTML = `
        <h3 style="
            background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 20px;
        ">🔍 발로란트 전적검색</h3>
        <p style="
            color: rgba(45, 55, 72, 0.8);
            font-size: 1.1rem;
            margin-bottom: 30px;
        ">전적검색 사이트를 선택하세요</p>
        <div style="display: flex; flex-direction: column; gap: 15px;">
            ${trackerSites.map(site => `
                <button class="tracker-site-btn" data-url="${site.url}" style="
                    padding: 20px;
                    background: rgba(255, 255, 255, 0.1);
                    border: 2px solid rgba(255, 255, 255, 0.2);
                    border-radius: 15px;
                    color: #2d3748;
                    font-size: 1.1rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    backdrop-filter: blur(10px);
                    text-align: left;
                ">
                    <div style="font-size: 1.3rem; margin-bottom: 5px;">${site.name}</div>
                    <div style="font-size: 0.9rem; color: rgba(45, 55, 72, 0.6); font-weight: 400;">${site.description}</div>
                </button>
            `).join('')}
        </div>
        <button id="closeTrackerModal" style="
            margin-top: 20px;
            padding: 12px 24px;
            background: rgba(232, 67, 147, 0.2);
            color: #e84393;
            border: 2px solid rgba(232, 67, 147, 0.3);
            border-radius: 12px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s ease;
        ">닫기</button>
    `;

    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // 사이트 버튼 이벤트
    modalContent.querySelectorAll('.tracker-site-btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(79, 172, 254, 0.2)';
            this.style.borderColor = 'rgba(79, 172, 254, 0.5)';
            this.style.transform = 'translateY(-2px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(255, 255, 255, 0.1)';
            this.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            this.style.transform = 'translateY(0)';
        });

        btn.addEventListener('click', function() {
            const url = this.getAttribute('data-url');
            window.open(url, '_blank');
            document.body.removeChild(modal);
        });
    });

    // 닫기 버튼 이벤트
    modalContent.querySelector('#closeTrackerModal').addEventListener('click', () => {
        document.body.removeChild(modal);
    });

    // 모달 외부 클릭 시 닫기
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

// 편집 가능한 요소들 설정
document.addEventListener('DOMContentLoaded', function() {
    makeEditable(currentRank);
    makeEditable(mainAgent);
    makeEditable(targetRank);
    makeEditable(winRate, 'number');
    makeEditable(avgKills, 'number');
    makeEditable(avgDeaths, 'number');
    makeEditable(avgAssists, 'number');
});

// 초기 렌더링
renderTodos();
