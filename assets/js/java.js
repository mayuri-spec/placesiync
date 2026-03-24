function showDashboard() {
  document.getElementById("dashboard").scrollIntoView();
}

// Your companies (EDIT THIS)
const companies = [
  { name: "TCS", cgpa: 6, backlog: 1 },
  { name: "Infosys", cgpa: 7, backlog: 0 },
  { name: "Wipro", cgpa: 6.5, backlog: 2 }
];

function checkEligibility() {
  const cgpa = document.getElementById("cgpa").value;
  const backlog = document.getElementById("backlog").value;

  const container = document.getElementById("companies");
  container.innerHTML = "";

  companies.forEach(company => {
    let eligible = (cgpa >= company.cgpa && backlog <= company.backlog);

    const div = document.createElement("div");
    div.className = "company";

    div.innerHTML = `
      <h3>${company.name}</h3>
      <p>CGPA Required: ${company.cgpa}</p>
      <p>Backlog Allowed: ${company.backlog}</p>
      <p style="color:${eligible ? 'lightgreen' : 'red'}">
        ${eligible ? 'Eligible' : 'Not Eligible'}
      </p>
    `;

    container.appendChild(div);
  });

  document.getElementById("result").innerText = "Eligibility Checked!";
}