const noteInput = document.getElementById('noteInput');
const addBtn = document.getElementById('addBtn');
const message = document.getElementById('message');
const totalNotes = document.getElementById('totalNotes');
const notesList = document.getElementById('notesList');

let notes = [];
let nextId = 1;

const saveNotesData = () => {
  localStorage.setItem('notes', JSON.stringify(notes));
  localStorage.setItem('nextId', nextId);
};

const loadNotesData = () => {
  const savedNotes = localStorage.getItem('notes');
  const savedNextId = localStorage.getItem('nextId');

  if (savedNotes !== null) {
    notes = JSON.parse(savedNotes);
  }

  if (savedNextId !== null) {
    nextId = Number(savedNextId);
  }
};

const render = () => {
  notesList.innerHTML = '';
  totalNotes.innerText = notes.length;

  if (notes.length === 0) {
    notesList.innerHTML = `<li class="empty-state">No notes yet. Add your first note.</li>`;
    return;
  }

  for (let i = 0; i < notes.length; i++) {
    const note = notes[i];

    const li = document.createElement('li');
    li.classList.add('note-item');

    li.innerHTML = `
      <span class="note-text">${note.text}</span>
      <button class="delete-btn" data-id="${note.id}">Delete</button>
    `;

    notesList.appendChild(li);
  }
};

addBtn.addEventListener('click', () => {
  const noteText = noteInput.value.trim();

  if (noteText === '') {
    message.innerText = 'Please enter a note first.';
    return;
  }

  const newNote = {
    id: nextId,
    text: noteText
  };

  notes.push(newNote);
  nextId++;

  saveNotesData();
  render();

  noteInput.value = '';
  message.innerText = '';
});

notesList.addEventListener('click', (event) => {
  if (!event.target.classList.contains('delete-btn')) {
    return;
  }

  const noteIdToDelete = Number(event.target.dataset.id);

  notes = notes.filter((note) => note.id !== noteIdToDelete);

  saveNotesData();
  render();
});

loadNotesData();
render();