function saveLead(event) {
  event.preventDefault();

  const lead = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    source: document.getElementById("source").value,
    message: document.getElementById("message").value,
    status: "New"
  };

  let leads = JSON.parse(localStorage.getItem("leads")) || [];
  leads.push(lead);
  localStorage.setItem("leads", JSON.stringify(leads));

  alert("Thank you! Your details have been submitted.");

  event.target.reset();
}
