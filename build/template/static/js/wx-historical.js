/*
  File Name  wx-historical.css
  Project    plind.us
  Version    1.0.0
  Author     Peter Lindstrom
  Purpose    Parse CSV containing historical weather data.
  Copyright  2003-2026, Peter Lindstrom
  Link       https://github.com/plindstrom/plind.us
*/

// Set default variables
const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const validYears = new Set(['2026', '2025', '2024', '2023', '2022', '2021']);
let year = "";
let csv = "";
let rowCount = 0;
let sumTemperature = 0;
let minTemperature = 100;
let maxTemperature = 0;
let sumHumidity = 0;
let sumPrecipitation = 0;

// Check if a year is specified and valid; otherwise, use current year
if (urlParams.has('year') && validYears.has(urlParams.get('year'))) {
  year = urlParams.get('year');
  csv = "/wx-history-" + year + ".csv";
  console.log("Weather History Requested Year: " + year);
} else {
  year = new Date().getFullYear();
  csv = "/wx-history-" + year + ".csv";
  console.log("Weather History Requested Year: Not provided or invalid");
}
console.log("Weather History Final CSV Path: " + csv);

// Parse the CSV and populate web page content
Papa.parse(csv, {
  download: true,
  header: true,
  dynamicTyping: true,
  skipEmptyLines: true,
  complete: function (results) {
    var table = document.createElement("table");

    // Table header row
    var header = document.createElement("tr");
    results.meta.fields.forEach(function(field){
      var th = document.createElement('th');
      th.textContent = field;
      header.appendChild(th);
    });
    table.appendChild(header);

    // Table data rows
    results.data.forEach(function (row) {
      rowCount += 1;
      var tr = document.createElement("tr");
      results.meta.fields.forEach(function(field){
        var td = document.createElement("td");
        // Set cell content and save data for year summary
        switch (field) {
          case "Temperature (F)":
            td.textContent = row[field].toLocaleString(undefined, { minimumFractionDigits: 2 });
            td.className = "number";
            sumTemperature = sumTemperature + row[field];
            if (minTemperature > row[field]) {
              minTemperature = row[field];
            }
            if (maxTemperature < row[field]) {
              maxTemperature = row[field];
            }
            break;
          case "Humidity (%)":
            td.textContent = row[field].toLocaleString(undefined, { minimumFractionDigits: 2 });
            td.className = "number";
            sumHumidity = sumHumidity + row[field];
            break;
          case "Pressure (mb)":
            td.textContent = row[field].toLocaleString(undefined, { minimumFractionDigits: 2 });
            td.className = "number";
            break;
          case "Wind (MPH)":
            td.textContent = row[field].toLocaleString(undefined, { minimumFractionDigits: 2 });
            td.className = "number";
            break;
          case "Gust (MPH)":
            td.textContent = row[field].toLocaleString(undefined, { minimumFractionDigits: 2 });
            td.className = "number";
            break;
          case "Precip. (in)":
            td.textContent = row[field].toLocaleString(undefined, { minimumFractionDigits: 2 });
            td.className = "number";
            sumPrecipitation = sumPrecipitation + row[field];
            break;
          default:
            td.textContent = row[field];
        }
        tr.appendChild(td);
      });
      table.appendChild(tr);
    });
    document.getElementById("table-history").appendChild(table);

    // Year summary
    document.getElementById("value-year").textContent = year;
    document.getElementById("value-stat-temperature").textContent = (sumTemperature / rowCount).toLocaleString(undefined, { minimumFractionDigits: 2 });
    document.getElementById("value-stat-max-temperature").textContent = maxTemperature.toLocaleString(undefined, { minimumFractionDigits: 2 });
    document.getElementById("value-stat-min-temperature").textContent = minTemperature.toLocaleString(undefined, { minimumFractionDigits: 2 });
    document.getElementById("value-stat-precipitation").textContent = sumPrecipitation.toLocaleString(undefined, { minimumFractionDigits: 2 });
  }
});
