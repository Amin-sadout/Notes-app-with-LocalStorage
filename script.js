const noteInput = document.getElementById('noteInput');
const addBtn = document.getElementById('addBtn');
const message = document.getElementById('message');
const totalNotes = document.getElementById('totalNotes');
const notesList = document.getElementById('notesList');
const cancelBtn = document.getElementById('cancelBtn');
const searchInput = document.getElementById('searchInput');
const themeBtn = document.getElementById('themeBtn');


let notes = [];
let nextId = 1;
let editingId = null;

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
  };

  const newNote = searchInput.value.toLowerCase().trim()

  const filteredNotes = notes.filter((note) => {
    return note.text.toLowerCase().includes(newNote)
  });

    if (filteredNotes.length === 0) {
    notesList.innerHTML = `<li>no matching notes found.</li>`
    return;
  }

  for (let i = 0; i < filteredNotes.length; i++) {
    const note = filteredNotes[i];

    const li = document.createElement('li');
    li.classList.add('note-item');

    li.innerHTML = `
  <span class="note-text">${note.text}</span>
  <div class="note-actions">
    <button class="edit-btn" data-id="${note.id}">Edit</button>
    <button class="delete-btn" data-id="${note.id}">Delete</button>
  </div>
`;;
notesList.appendChild(li);
  }
  
};

addBtn.addEventListener('click', () => {
  const noteText = noteInput.value.trim();

  if (noteText === '') {
    message.innerText = 'Please enter a note first.';
    return;
  }

  if (editingId === null) {

  const newNote = {
    id: nextId,
    text: noteText
  };

  notes.push(newNote);
  nextId++;
   saveNotesData();
  render(); 
}

  else {
 for ( let i = 0; i < notes.length; i++) {
  if(notes[i].id === editingId) {

    notes[i].text = noteText;
    noteInput.value = '';
    editingId = null;
  cancelBtn.classList.add('hidden')
addBtn.innerText = 'Add Note' }};
 saveNotesData();
  render(); 
  }
 
  
  noteInput.value = '';
  message.innerText = '';

 

});

cancelBtn.addEventListener('click', () => {
  noteInput.value = '';
  cancelBtn.classList.add('hidden');
  addBtn.innerText = 'Add Note'
  editingId = null;
})

notesList.addEventListener('click', (event) => {
  if (event.target.classList.contains('delete-btn')) {
    const noteIdToDelete = Number(event.target.dataset.id);

  notes = notes.filter((note) => note.id !== noteIdToDelete);
  }
  else if (event.target.classList.contains('edit-btn')) { 
    cancelBtn.classList.remove('hidden')
    const clickedId = Number(event.target.dataset.id);
     editingId = clickedId; 
    for (let i = 0; i < notes.length; i++) { 
    if (notes[i].id === clickedId) 
      { noteInput.value = notes[i].text; } 
      addBtn.innerText = 'update Note';
  };}
  else {
    return;
  }

  saveNotesData();
  render();

});

noteInput.addEventListener('keydown', (event) => {
  
  if (event.key === 'Enter') {
  event.preventDefault();
  addBtn.click();
  };});

  searchInput.addEventListener('input', () => {
    render();
  })

  const loadTheme = () => {
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
  }
};

const toggleTheme = () => {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
};

themeBtn.addEventListener('click', toggleTheme);

loadNotesData();
loadTheme();
render();