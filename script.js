let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = -1;

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function addNote() {
    const title = document.getElementById("titleInput").value.trim();
    const content = document.getElementById("noteInput").value.trim();

    if(title === "" || content === "") {
        alert("Please enter title and note!");
        return;
    }

    const date = new Date().toLocaleString();

    if(editIndex === -1) {
        notes.push({ title, content, date });
    } else {
        notes[editIndex] = { title, content, date };
        editIndex = -1;
    }

    saveNotes();
    displayNotes();

    document.getElementById("titleInput").value = "";
    document.getElementById("noteInput").value = "";
}

function displayNotes(filteredNotes = notes) {
    const container = document.getElementById("notesContainer");
    container.innerHTML = "";

    filteredNotes.forEach((note, index) => {
        const card = document.createElement("div");
        card.className = "note-card";

        card.innerHTML = `
            <div class="note-actions">
                <button onclick="editNote(${index})">✏</button>
                <button onclick="deleteNote(${index})">🗑</button>
            </div>
            <h3>${note.title}</h3>
            <small>${note.date}</small>
            <p>${note.content}</p>
        `;

        container.appendChild(card);
    });
}

function deleteNote(index) {
    if(confirm("Delete this note?")) {
        notes.splice(index, 1);
        saveNotes();
        displayNotes();
    }
}

function editNote(index) {
    const note = notes[index];
    document.getElementById("titleInput").value = note.title;
    document.getElementById("noteInput").value = note.content;
    editIndex = index;
}

function searchNotes() {
    const searchText = document.getElementById("searchInput").value.toLowerCase();
    const filtered = notes.filter(note =>
        note.title.toLowerCase().includes(searchText) ||
        note.content.toLowerCase().includes(searchText)
    );
    displayNotes(filtered);
}

displayNotes();
