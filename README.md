# Meridian - Country Finder

This project demonstrates how to connect a front-end website to a public REST API using the JavaScript `fetch()` method. Enter a country name or select a popular-country shortcut, and the app retrieves live country data from the countries.dev API.

The displayed country profile includes:

- Country name and flag
- Two-letter country code
- Capital city
- Region and subregion
- Population
- Currency name and code
- Official language names

The interface also provides loading, empty-input, country-not-found, and API-error states.

## Features

- Country-name search
- Quick-search buttons for Japan, Egypt, Canada, and Bangladesh
- Live country data from a public API
- Responsive desktop and mobile layout
- Loading and error feedback
- Population formatting with locale-aware numbers
- Accessible labels and live-region result updates
- Reduced-motion support

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Fetch API
- countries.dev REST API
- Google Fonts

## API Endpoint

The app sends a GET request to:

```text
https://countries.dev/name/{country-name}
```

Example:

```text
https://countries.dev/name/Japan
```

The country name is URL-encoded before it is added to the request.

## Project Structure

```text
web_project_/
|-- index.html    # Main page structure
|-- style.css     # Page styling and responsive layout
|-- script.js     # API request and country-data rendering
`-- README.md     # Project documentation
```

## How to Run

Because the project uses `fetch()` and is intended to run in a browser, use a local web server.

### VS Code Live Server

1. Open the project folder in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

### Python Local Server

From the project directory, run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Usage

1. Enter a country name in the search field.
2. Click **Search** or press Enter.
3. Review the returned country profile.
4. Alternatively, select a popular-country button.

## Data Source

Country data is provided by [countries.dev](https://countries.dev/).

## Possible Improvements

- Add country search suggestions
- Show a map or regional statistics
- Cache recent searches
- Support additional languages
- Add automated tests
