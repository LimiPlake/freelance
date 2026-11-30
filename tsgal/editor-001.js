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
  document.getElementById("publish-task").onclick = publishTask;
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
async function publishTask() {
  const data = new FormData();

  const type = document.getElementById("task-type").value;
  const number = document.getElementById("task-number").value;
  const name = document.getElementById("task-name").value;
  const description = document.getElementById("task-description").value;

  if (!number.trim() || !name.trim() || !description.trim()) {
    alert("Please complete all required fields.");
    return;
  }

  data.append("type", type);
  data.append("number", number);
  data.append("name", name);
  data.append("description", description);

  if (type === "lilypond") {
    data.append("drive", document.getElementById("drive-link").value);

    for (const format of ["zip", "pdf", "mp3", "midi"]) {
      const file = document.getElementById(format + "-file").files[0];

      if (file) {
        data.append(format, file);
      }
    }
  }

  if (type === "website") {
    const link = document.getElementById("task-link").value;

    if (!link.trim()) {
      alert("Please enter the task link.");
      return;
    }

    data.append("link", link);
  }

  const button = document.getElementById("publish-task");
  button.disabled = true;
  button.textContent = "Publishing...";

  try {
    const response = await fetch("/publish", {
      method: "POST",
      body: data
    });

    if (!response.ok) {
      throw new Error(await response.text());
    }

    alert("Task published successfully!");
    location.reload();

  } catch (error) {
    alert("Publishing failed: " + error.message);
  } finally {
    button.disabled = false;
    button.textContent = "Publish Task";
  }
}
