const notes = [];

const form = document.getElementById("noteForm");
const noteInput = document.getElementById("noteInput");
const noteList = document.getElementById("noteList");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const noteText = noteInput.value;
  notes.push(noteText);

  displayNotes();
  noteInput.value = "";
});

function displayNotes() {
  noteList.innerHTML = "";

  notes.forEach((note) => {
    const div = document.createElement("div");
    div.className = "note";
    div.textContent = note;
    noteList.appendChild(div);
  });
}
