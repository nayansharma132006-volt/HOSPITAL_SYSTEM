let patients = JSON.parse(localStorage.getItem("patients")) || [];

window.onload = function () {
    displayPatients();
};

function addPatient() {
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value;
    const disease = document.getElementById("disease").value;
    const admitDate = document.getElementById("admitDate").value;

    if (name === "" || age === "" || gender === "" || disease === "" || admitDate === "") {
        alert("Please fill all fields!");
        return;
    }

    const patient = {
        id: Date.now(),
        name,
        age,
        gender,
        disease,
        admitDate
    };

    patients.push(patient);
    localStorage.setItem("patients", JSON.stringify(patients));

    clearForm();
    displayPatients();
}

function displayPatients() {
    const table = document.getElementById("patientTable");
    table.innerHTML = "";

    patients.forEach(patient => {
        table.innerHTML += `
            <tr>
                <td>${patient.name}</td>
                <td>${patient.age}</td>
                <td>${patient.gender}</td>
                <td>${patient.disease}</td>
                <td>${patient.admitDate}</td>
                <td>
                    <button class="action-btn" onclick="editPatient(${patient.id})">Edit</button>
                    <button class="action-btn" onclick="deletePatient(${patient.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deletePatient(id) {
    patients = patients.filter(patient => patient.id !== id);
    localStorage.setItem("patients", JSON.stringify(patients));
    displayPatients();
}

function editPatient(id) {
    const patient = patients.find(p => p.id === id);

    document.getElementById("name").value = patient.name;
    document.getElementById("age").value = patient.age;
    document.getElementById("gender").value = patient.gender;
    document.getElementById("disease").value = patient.disease;
    document.getElementById("admitDate").value = patient.admitDate;

    deletePatient(id);
}

function searchPatient() {
    const searchValue = document.getElementById("search").value.toLowerCase();
    const rows = document.querySelectorAll("#patientTable tr");

    rows.forEach(row => {
        const name = row.children[0].textContent.toLowerCase();
        row.style.display = name.includes(searchValue) ? "" : "none";
    });
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("gender").value = "";
    document.getElementById("disease").value = "";
    document.getElementById("admitDate").value = "";
}
