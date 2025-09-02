const addBtn = document.getElementById("addBtn");
const main = document.getElementById("main");

const createNote = () => {
  const note = document.createElement("div");
  note.className = "note";
  note.innerHTML = `
    <textarea placeholder="Write something..."></textarea>
    <button class="delete">🗑</button>
  `;

  note.querySelector(".delete").addEventListener("click", () => note.remove());
  main.appendChild(note);
};

addBtn.addEventListener("click", createNote);
