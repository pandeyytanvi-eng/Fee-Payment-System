const apiUrl = "http://localhost:3000/fee";

// ✅ Fetch all fee records
async function fetchFees() {
  const res = await fetch(`${apiUrl}/all`);
  const data = await res.json();

  const tbody = document.querySelector("#feeTable tbody");
  tbody.innerHTML = "";

  data.forEach(fee => {
    const row = `
      <tr>
        <td>${fee.studentName}</td>
        <td>${fee.rollNumber}</td>
        <td>${fee.course}</td>
        <td>${fee.totalAmount}</td>
        <td>${fee.amountPaid}</td>
        <td>${fee.dueDate}</td>
        <td>${fee.status}</td>
        <td>
          <button onclick="editFee(${fee.id})">Edit</button>
          <button onclick="deleteFee(${fee.id})">Delete</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

// ✅ Add or Update Fee Record
document.getElementById("feeForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("recordId").value;

  const data = {
    studentName: document.getElementById("studentName").value,
    rollNumber: document.getElementById("rollNumber").value,
    course: document.getElementById("course").value,
    totalAmount: document.getElementById("totalAmount").value,
    amountPaid: document.getElementById("amountPaid").value,
    dueDate: document.getElementById("dueDate").value,
    status: document.getElementById("status").value,
  };

  if (id) {
    // 🔁 UPDATE
    await fetch(`${apiUrl}/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    alert("Record updated!");
  } else {
    // ➕ ADD
    await fetch(`${apiUrl}/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    alert("Record added!");
  }

  document.getElementById("feeForm").reset();
  document.getElementById("recordId").value = "";
  document.getElementById("submitBtn").innerText = "Add Record";

  fetchFees();
});

// ✅ Edit Fee Record
async function editFee(id) {
  const res = await fetch(`${apiUrl}/all`);
  const data = await res.json();

  const fee = data.find(f => f.id === id);

  document.getElementById("recordId").value = id;
  document.getElementById("studentName").value = fee.studentName;
  document.getElementById("rollNumber").value = fee.rollNumber;
  document.getElementById("course").value = fee.course;
  document.getElementById("totalAmount").value = fee.totalAmount;
  document.getElementById("amountPaid").value = fee.amountPaid;
  document.getElementById("dueDate").value = fee.dueDate;
  document.getElementById("status").value = fee.status;

  document.getElementById("submitBtn").innerText = "Update Record";
}

// ✅ Delete Fee Record
async function deleteFee(id) {
  if (!confirm("Are you sure you want to delete this record?")) return;

  await fetch(`${apiUrl}/delete/${id}`, {
    method: "DELETE"
  });

  alert("Record deleted!");
  fetchFees();
}

// ✅ Initial load
fetchFees();