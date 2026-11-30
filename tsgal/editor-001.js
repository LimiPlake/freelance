const editor = document.getElementById("task-editor");
const addButton = document.getElementById("add-task");

addButton.onclick = function () {
  editor.innerHTML = `
    <h2>Add Task</h2>

    <label>Task type:</label>
    <select id="task-type">
      <option value="lilypond">LilyPond Score</option>
      <option value="website">Website</option>
      <option value="lesson">Lesson</option>
    </select>

    <br><br>

    <label>Task number(s):</label>
    <input id="task-number" type="text" placeholder="10-12">

    <br><br>

    <label>Task name:</label>
    <input id="task-name" type="text">

    <br><br>

    <label>Task description:</label><br>
    <textarea id="task-description"></textarea>

    <br><br>

    <div id="extra-fields"></div>

    <button id="publish-task">Publish Task</button>
    <button id="cancel-task">Cancel</button>
  `;

  document.getElementById("task-type").onchange = updateFields;

  document.getElementById("cancel-task").onclick = function () {
    location.reload();
  };

  updateFields();
};

function updateFields() {
  const type = document.getElementById("task-type").value;
  const fields = document.getElementById("extra-fields");

  if (type === "lilypond") {
    fields.innerHTML = `
      <label>Google Drive folder link:</label>
      <input id="drive-link" type="url">

      <br><br>

      <label>ZIP Archive:</label>
      <input id="zip-file" type="file" accept=".zip">

      <br><br>

      <label>PDF:</label>
      <input id="pdf-file" type="file" accept=".pdf">

      <br><br>

      <label>MP3:</label>
      <input id="mp3-file" type="file" accept=".mp3">

      <br><br>

      <label>MIDI:</label>
      <input id="midi-file" type="file" accept=".mid,.midi">

      <br><br>
    `;
  } else if (type === "website") {
    fields.innerHTML = `
      <label>Task link:</label>
      <input id="task-link" type="url">

      <br><br>
    `;
  } else {
    fields.innerHTML = "";
  }
}
