
const input = document.getElementById('noteInput');
const addBtn = document.getElementById('addBtn');
const board = document.getElementById('board');
const clearAll = document.getElementById('clearAll');
const countSpan = document.getElementById('count');

let notes = [];

function load(){
  const raw = localStorage.getItem('my_notes_v1');
  notes = raw ? JSON.parse(raw) : [];
  render();
}
function save(){
  localStorage.setItem('my_notes_v1', JSON.stringify(notes));
}
function render(){
  board.innerHTML = '';
  notes.forEach((n, idx) => {
    const div = document.createElement('div');
    div.className = 'note' + (n.done ? ' done' : '');
    div.innerHTML = `
      <div class="actions">
        <button class="edit">Edit</button>
        <button class="del">X</button>
      </div>
      <div class="text" data-idx="${idx}">${escapeHTML(n.text)}</div>
    `;
    
    div.querySelector('.text').addEventListener('click', () => {
      notes[idx].done = !notes[idx].done;
      save(); render();
    });
   
    div.querySelector('.del').addEventListener('click', () => {
      if(!confirm('Delete this note?')) return;
      notes.splice(idx,1); save(); render();
    });
  
    div.querySelector('.edit').addEventListener('click', () => {
      const current = notes[idx].text;
      const newText = prompt('Edit note', current);
      if(newText === null) return;
      notes[idx].text = newText.trim();
      save(); render();
    });
    board.appendChild(div);
  });
  countSpan.textContent = `${notes.length} note(s)`;
}

// helper to avoid injection while showing text
function escapeHTML(s){
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

addBtn.addEventListener('click', ()=>{
  const v = input.value.trim();
  if(!v) return alert('Write something');
  notes.unshift({text:v, done:false});
  input.value = '';
  save(); render();
});

input.addEventListener('keydown', e => { if(e.key === 'Enter') addBtn.click(); });

clearAll.addEventListener('click', ()=>{
  if(!confirm('Clear all notes?')) return;
  notes = []; save(); render();
});

load();
