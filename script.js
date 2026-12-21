
const searchBtn = document.getElementById("searchBtn");
const countryInput = document.getElementById("countryCode");
const result = document.getElementById("result");
const message = document.getElementById("message");

searchBtn.addEventListener("click", findCountry);

async function findCountry() {

  const code = countryInput.value.trim().toUpperCase();

  if (code.length !== 2) {
    message.textContent = "Enter a valid 2-letter country code.";
    result.innerHTML = "";
    return;
  }

  message.textContent = "Loading...";
  result.innerHTML = "";

  try {

    const response = await fetch(
      `https://countries.dev/alpha/${code}`
    );

    if (!response.ok) {
      throw new Error("Country not found!");
    }

    const data = await response.json();

    displayCountry(data);

    message.textContent = "Country found successfully!";

  } catch (error) {

    message.textContent = error.message;

  }
}

function displayCountry(data) {

  const name = data.name?.common || data.name || "Unknown";
  const capital = Array.isArray(data.capital)
    ? data.capital.join(", ")
    : data.capital || "Unknown";

  const region = data.region || "Unknown";
  const population = data.population
    ? Number(data.population).toLocaleString()
    : "Unknown";

  result.innerHTML = `
    <div class="country-card">
      <h2>${name}</h2>
      <p><strong>Capital:</strong> ${capital}</p>
      <p><strong>Region:</strong> ${region}</p>
      <p><strong>Population:</strong> ${population}</p>
      <p><strong>Country Code:</strong> ${data.cca2 || data.code || "Unknown"}</p>
    </div>
  `;
}

countryInput.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    findCountry();
  }
});
