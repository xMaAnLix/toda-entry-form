document.getElementById("entryForm").addEventListener("submit", function(e) {
  e.preventDefault(); // para hindi mag-refresh ang page

  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData.entries());

  // Ipakita ang result sa page
  document.getElementById("output").innerHTML = `
    <h3>Submitted Data:</h3>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Address:</strong> ${data.address}</p>
    <p><strong>Age:</strong> ${data.age}</p>
    <p><strong>Birthday:</strong> ${data.birthday}</p>
    <p><strong>Mobile:</strong> ${data.mobile}</p>
  `;
});
