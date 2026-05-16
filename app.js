// ------------------------------
// Mini-Project 1: To-Do List
// ------------------------------
let tasks = [];

const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('taskList');

function uid() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

function normalizeText(value) {
  return String(value ?? '').trim();
}

function addTask() {
  const text = normalizeText(input.value);
  if (!text) return;

  const task = {
    id: uid(),
    text
  };

  tasks.push(task);
  input.value = '';
  input.focus();
  renderTasks();
}

function renderTasks() {
  list.innerHTML = '';

  if (tasks.length === 0) {
    const p = document.createElement('p');
    p.className = 'smallMuted';
    p.textContent = 'No tasks yet. Add one above.';
    list.appendChild(p);
    return;
  }

  tasks.forEach(task => {
    const row = document.createElement('div');
    row.className = 'taskRow';

    const textEl = document.createElement('div');
    textEl.className = 'taskText';
    textEl.textContent = task.text;

    const actions = document.createElement('div');
    actions.className = 'actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'actionBtn primary';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => {
      const newText = prompt('Edit task:', task.text);
      if (newText === null) return;
      editTask(task.id, newText);
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'actionBtn danger';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
      deleteTask(task.id);
    });

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    row.appendChild(textEl);
    row.appendChild(actions);
    list.appendChild(row);
  });
}

function editTask(id, newText) {
  const text = normalizeText(newText);
  if (!text) return;

  tasks = tasks.map(task => (task.id === id ? { ...task, text } : task));
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

renderTasks();

// ------------------------------
// Mini-Project 2: Color Palette Generator
// ------------------------------
const generatePaletteBtn = document.getElementById('generatePaletteBtn');
const palette = document.getElementById('palette');

function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  // Use hex for display
  const toHex = (n) => n.toString(16).padStart(2, '0').toUpperCase();
  const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  return hex;
}

async function copyColor(color) {
  try {
    await navigator.clipboard.writeText(color);
    alert('Color copied!');
  } catch {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = color;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    alert('Color copied!');
  }
}

function createColorBox(color) {
  const box = document.createElement('div');
  box.className = 'colorBox';
  box.style.background = color;
  box.textContent = color.replace('#', '');
  box.addEventListener('click', () => copyColor(color));
  return box;
}

function renderPalette() {
  if (!palette) return;
  palette.innerHTML = '';

  for (let i = 0; i < 5; i++) {
    const color = getRandomColor();
    palette.appendChild(createColorBox(color));
  }
}

generatePaletteBtn.addEventListener('click', renderPalette);
renderPalette();

// ------------------------------
// Mini-Project 3: Table Generator
// ------------------------------
const generateTableBtn = document.getElementById('generateTableBtn');
const tableWrap = document.getElementById('tableWrap');

const tableData = [
  ['ID', 'Name', 'Role', 'Status'],
  ['1', 'John Doe', 'Developer', 'Active'],
  ['2', 'Jane Smith', 'Designer', 'Pending'],
  ['3', 'Bob Johnson', 'Manager', 'Active'],
  ['4', 'Alice Brown', 'QA Engineer', 'Pending']
];

function buildTable(data) {
  const table = document.createElement('table');
  table.className = 'data-table';

  data.forEach((rowData, rowIndex) => {
    const row = document.createElement('tr');

    rowData.forEach((text) => {
      const cell = document.createElement(rowIndex === 0 ? 'th' : 'td');
      cell.textContent = text;
      row.appendChild(cell);
    });

    table.appendChild(row);
  });

  return table;
}

function renderTable() {
  if (!tableWrap) return;
  tableWrap.innerHTML = '';
  tableWrap.appendChild(buildTable(tableData));
}

generateTableBtn.addEventListener('click', renderTable);
renderTable();


