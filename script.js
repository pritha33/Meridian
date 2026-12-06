const searchForm = document.getElementById("searchForm");
const countryInput = document.getElementById("countryInput");
const searchButton = document.getElementById("searchButton");
const messageArea = document.getElementById("messageArea");
const countryCard = document.getElementById("countryCard");

const fields = {
  flag: document.getElementById("countryFlag"),
  name: document.getElementById("countryName"),
  headingRegion: document.getElementById("countryRegion"),
  code: document.getElementById("countryCode"),
  capital: document.getElementById("capital"),
  region: document.getElementById("region"),
  subregion: document.getElementById("subregion"),
  population: document.getElementById("population"),
  currency: document.getElementById("currency"),
  languages: document.getElementById("languages")
};

function showMessage(title, description, isError = false) {
  countryCard.hidden = true;
  messageArea.innerHTML = "";

  const card = document.createElement("div");
  card.className = `status-card${isError ? " error" : ""}`;

  const symbol = document.createElement("span");
  symbol.className = "status-symbol";
  symbol.setAttribute("aria-hidden", "true");
  symbol.textContent = isError ? "!" : "⌛";

  const content = document.createElement("div");
  const heading = document.createElement("strong");
  heading.textContent = title;
  const paragraph = document.createElement("p");
  paragraph.textContent = description;

  content.append(heading, paragraph);
  card.append(symbol, content);
  messageArea.append(card);
}

function available(value) {
  if (value === null || value === undefined || value === "") {
    return "Not available";
  }
  return value;
}

function getCurrency(currencies) {
  if (!Array.isArray(currencies) || currencies.length === 0) {
    return "Not available";
  }

  return currencies.map((currency) => {
    const name = currency?.name || "Not available";
    const code = currency?.code || "Code unavailable";
    return `${name} (${code})`;
  }).join(", ");
}

function getLanguages(languages) {
  if (!Array.isArray(languages) || languages.length === 0) {
    return "Not available";
  }

  const names = languages
    .map((language) => language?.name)
    .filter(Boolean);

  return names.length ? names.join(", ") : "Not available";
}

function displayCountry(country) {
  const countryName = country.name || "Not available";

  fields.flag.src = country.flags?.svg || country.flags?.png || "";
  fields.flag.alt = `${countryName} flag`;
  fields.name.textContent = countryName;
  fields.headingRegion.textContent = [
    country.region,
    country.subregion
  ].filter(Boolean).join(" · ") || "Region not available";

  fields.code.textContent = available(country.alpha2Code);
  fields.capital.textContent = available(country.capital);
  fields.region.textContent = available(country.region);
  fields.subregion.textContent = available(country.subregion);
  fields.population.textContent = typeof country.population === "number"
    ? country.population.toLocaleString("en-US")
    : "Not available";
  fields.currency.textContent = getCurrency(country.currencies);
  fields.languages.textContent = getLanguages(country.languages);

  messageArea.innerHTML = "";
  countryCard.hidden = false;
}

async function searchCountry(countryName) {
  const country = countryName.trim();

  if (!country) {
    showMessage(
      "Please enter a country name",
      "Type a country name in the search box and try again.",
      true
    );
    countryInput.focus();
    return;
  }

  searchButton.disabled = true;
  searchButton.innerHTML = "<span>Searching</span><span aria-hidden=\"true\">…</span>";
  showMessage("Searching for " + country, "Please wait while we retrieve the country information.");

  try {
    const endpoint = `https://countries.dev/name/${encodeURIComponent(country)}`;
    const response = await fetch(endpoint, {
      method: "GET",
      headers: { "Accept": "application/json" }
    });

    if (response.status === 404) {
      showMessage(
        "Country not found",
        `We couldn't find "${country}". Check the spelling and try again.`,
        true
      );
      return;
    }

    if (!response.ok) {
      throw new Error(`API request failed with HTTP status ${response.status}.`);
    }

    const data = await response.json();

    if (!Array.isArray(data) || data.length === 0) {
      showMessage(
        "Country not found",
        `We couldn't find "${country}". Try another country name.`,
        true
      );
      return;
    }

    
    const normalizedSearch = country.toLowerCase();
    const selectedCountry = data.find(
      item => (item.name || "").toLowerCase() === normalizedSearch
    ) || data[0];

    displayCountry(selectedCountry);
  } catch (error) {
    console.error("Country search failed:", error);
    showMessage(
      "Unable to load country information",
      "The country data service could not be reached. Check your internet connection and try again. If you opened this page directly, try running it with VS Code Live Server.",
      true
    );
  } finally {
    searchButton.disabled = false;
    searchButton.innerHTML = "<span>Search</span><span aria-hidden=\"true\">→</span>";
  }
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchCountry(countryInput.value);
});

document.querySelectorAll(".quick-chip").forEach((button) => {
  button.addEventListener("click", () => {
    const country = button.dataset.country;
    countryInput.value = country;
    searchCountry(country);
  });
});
