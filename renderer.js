window.addEventListener("DOMContentLoaded", () => {

  const discardBtn = document.querySelector(".discard");
  const createBtn = document.querySelector(".create");
  const tableBody = document.querySelector(".table-body");

  let editRow = null; // to track row being edited

  /* ========= DISCORD ========= */
  discardBtn.addEventListener("click", clearForm);

  function clearForm() {
    document.querySelectorAll("input").forEach(input => input.value = "");
    document.querySelectorAll("select").forEach(select => select.selectedIndex = 0);
    editRow = null;
    createBtn.textContent = "Create";
  }

  /* ========= CREATE / UPDATE ========= */
  createBtn.addEventListener("click", () => {

    const inputs = document.querySelectorAll("input");
    const selects = document.querySelectorAll("select");

    const firstName = inputs[0].value;
    const lastName  = inputs[1].value;
    const email     = inputs[2].value;
    const mobile    = inputs[3].value;

    const gender = selects[0].value;
    const state  = selects[1].value;
    const city   = selects[2].value;

    if (!firstName || !email || !mobile) {
      alert("Please fill all required fields");
      return;
    }

    // UPDATE EXISTING ROW
    if (editRow) {
      editRow.cells[0].textContent = firstName + " " + lastName;
      editRow.cells[1].textContent = gender;
      editRow.cells[2].textContent = email;
      editRow.cells[3].textContent = mobile;
      editRow.cells[4].textContent = state;
      editRow.cells[5].textContent = city;

      clearForm();
      return;
    }

    // CREATE NEW ROW
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${firstName} ${lastName}</td>
      <td>${gender}</td>
      <td>${email}</td>
      <td>${mobile}</td>
      <td>${state}</td>
      <td>${city}</td>
      <td><button class="edit-btn">Edit</button></td>
    `;

    tableBody.appendChild(row);
    clearForm();
  });

  /* ========= EDIT BUTTON ========= */
  tableBody.addEventListener("click", (e) => {

    if (e.target.classList.contains("edit-btn")) {
      editRow = e.target.closest("tr");

      const cells = editRow.cells;
      const nameParts = cells[0].textContent.split(" ");

      document.querySelectorAll("input")[0].value = nameParts[0];
      document.querySelectorAll("input")[1].value = nameParts[1] || "";
      document.querySelectorAll("input")[2].value = cells[2].textContent;
      document.querySelectorAll("input")[3].value = cells[3].textContent;

      document.querySelectorAll("select")[0].value = cells[1].textContent;
      document.querySelectorAll("select")[1].value = cells[4].textContent;
      document.querySelectorAll("select")[2].value = cells[5].textContent;

      createBtn.textContent = "Update";
    }

    // ---------- ADD MORE ROLES ----------
document.querySelector(".add-role").onclick = () => {
  const container = document.querySelector(".roles-container");
  const row = container.querySelector(".role-row");
  const clone = row.cloneNode(true);

  // Clear input/select values
  clone.querySelectorAll("input").forEach(i => i.value = "");
  clone.querySelectorAll("select").forEach(s => s.selectedIndex = 0);

  container.appendChild(clone);
};

  });

  

});