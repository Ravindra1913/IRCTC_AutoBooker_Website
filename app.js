// 🔹 CHANGE THIS to your Render API base URL
const API_BASE_URL = "https://irctc-autobooker-web.onrender.com";

// Call this when the page loads
document.addEventListener("DOMContentLoaded", () => {
  fetchData();
});

function fetchData() {
  fetch(`${API_BASE_URL}/`, {
    method: "GET",
    headers: {
      "Accept": "application/json"
    }
  })
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      console.log("API Response:", data);
      displayData(data);
    })
    .catch(error => {
      console.error("Error calling API:", error);
      showError(error.message);
    });
}

function displayData(data) {
  const container = document.getElementById("result");

  container.innerHTML = `
    <h3>API Response</h3>
    <pre>${JSON.stringify(data, null, 2)}</pre>
  `;
}

function showError(message) {
  const container = document.getElementById("result");

  container.innerHTML = `
    <p style="color:red;">Error: ${message}</p>
  `;
}
