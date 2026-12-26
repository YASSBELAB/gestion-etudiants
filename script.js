
const students = [
  { nom: "Alami", prenom: "Ahmed", email: "ahmed@example.com" },
  { nom: "Bennani", prenom: "Sara", email: "sara@example.com" }
];

function displayStudents() {
  const studentList = document.getElementById("student-list");
  studentList.innerHTML = "";

  students.forEach((student, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.nom}</td>
      <td>${student.prenom}</td>
      <td>
        <button type="button" class="delete-btn" data-index="${index}">
          Supprimer
        </button>
      </td>
    `;

    studentList.appendChild(row);
  });
}

// Ajouter un étudiant
document.getElementById("student-form").addEventListener("submit", function(event) {
  event.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const prenom = document.getElementById("prenom").value.trim();
  const email = document.getElementById("email").value.trim();

  students.push({ nom, prenom, email });

  displayStudents();
  this.reset();
});

// Supprimer un étudiant
document.getElementById("student-list").addEventListener("click", function(event) {
  if (event.target.classList.contains("delete-btn")) {
    const index = Number(event.target.dataset.index);

    students.splice(index, 1);

    displayStudents();
  }
});

displayStudents();
