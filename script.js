// Переключение вкладок
const menuButtons = document.querySelectorAll('.menu-btn');
const tabContents = document.querySelectorAll('.tab-content');

menuButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabId = button.getAttribute('data-tab');

        // Убрать активный класс у всех кнопок и вкладок
        menuButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        // Добавить активный класс текущей кнопке и вкладке
        button.classList.add('active');
        document.getElementById(tabId).classList.add('active');

        // Обновить заголовок окна
        document.getElementById('windowTitle').textContent = button.textContent;
    });
});

// Перетаскивание главного окна
let isDragging = false;
let dragOffset = { x: 0, y: 0 };
const mainWindow = document.getElementById('mainWindow');
const windowTitleBar = document.getElementById('windowTitleBar');

windowTitleBar.addEventListener('mousedown', startDrag);

function startDrag(e) {
    isDragging = true;
    const rect = mainWindow.getBoundingClientRect();
    dragOffset.x = e.clientX - rect.left;
    dragOffset.y = e.clientY - rect.top;

    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', stopDrag);
}

function drag(e) {
    if (!isDragging) return;

    mainWindow.style.left = (e.clientX - dragOffset.x) + 'px';
    mainWindow.style.top = (e.clientY - dragOffset.y) + 'px';
    mainWindow.style.transform = 'none';
}

function stopDrag() {
    isDragging = false;
    document.removeEventListener('mousemove', drag);
    document.removeEventListener('mouseup', stopDrag);
}

// Перетаскиваемое текстовое окно
const draggableWindow = document.getElementById('draggableWindow');
const dragTitleBar = document.getElementById('dragTitleBar');
let isDraggingSmall = false;
let smallDragOffset = { x: 0, y: 0 };

// Открытие окна при двойном клике на иконке
document.querySelector('.desktop-icon').addEventListener('dblclick', () => {
    draggableWindow.style.display = 'block';
});

// Закрытие окна
document.getElementById('closeDraggable').addEventListener('click', () => {
    draggableWindow.style.display = 'none';
});

// Перетаскивание маленького окна
dragTitleBar.addEventListener('mousedown', (e) => {
    isDraggingSmall = true;
    const rect = draggableWindow.getBoundingClientRect();
    smallDragOffset.x = e.clientX - rect.left;
    smallDragOffset.y = e.clientY - rect.top;

    document.addEventListener('mousemove', dragSmall);
    document.addEventListener('mouseup', stopDragSmall);
});

function dragSmall(e) {
    if (!isDraggingSmall) return;

    draggableWindow.style.left = (e.clientX - smallDragOffset.x) + 'px';
    draggableWindow.style.top = (e.clientY - smallDragOffset.y) + 'px';
}

function stopDragSmall() {
    isDraggingSmall = false;
    document.removeEventListener('mousemove', dragSmall);
    document.removeEventListener('mouseup', stopDragSmall);
}

// Обработка клика по иконкам файлов
document.querySelectorAll('.folder-icon').forEach(icon => {
    icon.addEventListener('dblclick', () => {
        const link = icon.getAttribute('data-link');
        if (link) {
            window.open(link, '_blank');
        }
    });
});

// Кнопки управления окном (упрощённо)
document.querySelector('.control-btn.close').addEventListener('click', () => {
    if (confirm('Закрыть окно?')) {
        alert('Окно закрыто. В реальном проекте здесь будет логика закрытия/скрытия.');
    }
});