/*
  File Name  fitness.js
  Project    plind.us
  Version    1.0.0
  Author     Peter Lindstrom
  Purpose    Parse CSVs containing fitness data.
  Copyright  2003-2026, Peter Lindstrom
  Link       https://github.com/plindstrom/plind.us
*/

// Get specified year from query string, if set
const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
let cycling_csv = "/fit-cycling-" + new Date().getFullYear() + ".csv";
let rowing_csv = "/fit-rowing-" + new Date().getFullYear() + ".csv";

if (urlParams.has('year')) {
  const year = urlParams.get('year');
  console.log("Fitness History Requested Year:  " + year);

  if (year == "2026") {
    cycling_csv = "/fit-cycling-" + year + ".csv";
    rowing_csv = "/fit-rowing-" + year + ".csv";
  }
}
console.log("Fitness History Final CSV Paths: " + cycling_csv + " and " + rowing_csv);

// Parse the Cycling CSV
Papa.parse(cycling_csv, {
  download: true,
  header: true,
  dynamicTyping: true,
  skipEmptyLines: true,
  complete: function(results) {
    var table = document.createElement("table");
    let tCount = 0;
    let tLength = 0;
    let tOutput = 0;
    let tSpeed = 0;
    let tDistance = 0;
    let tCalories = 0;

    // Header row
    var header = document.createElement("tr");
    results.meta.fields.forEach(function(field){
      var th = document.createElement('th');
      th.textContent = field;
      header.appendChild(th);
    });
    table.appendChild(header);

    // Data rows
    results.data.forEach(function(row){
      var tr = document.createElement("tr");
      tCount += 1;
      results.meta.fields.forEach(function(field){
        var td = document.createElement("td");
        // Save data for totals row
        switch (field) {
          case "Length (minutes)":
            td.textContent = row[field].toLocaleString();
            td.className = "number";
            tLength = tLength + row[field];
            break;
          case "Total Output (kJ)":
            td.textContent = row[field].toLocaleString(undefined, { minimumFractionDigits: 2 });
            td.className = "number";
            tOutput = tOutput + row[field];
            break;
          case "Avg. Speed (mph)":
            td.textContent = row[field].toLocaleString(undefined, { minimumFractionDigits: 2 });
            td.className = "number";
            tSpeed = tSpeed + row[field];
            break;
          case "Distance (mi)":
            td.textContent = row[field].toLocaleString(undefined, { minimumFractionDigits: 2 });
            td.className = "number";
            tDistance = tDistance + row[field];
            break;
          case "Calories Burned":
            td.textContent = row[field].toLocaleString(undefined, { minimumFractionDigits: 2 });
            td.className = "number";
            tCalories = tCalories + row[field];
            break;
          default:
            td.textContent = row[field];
        }
        tr.appendChild(td);
      });
      table.appendChild(tr);
    });

    // Totals row
    var totals = document.createElement("tr");
    results.meta.fields.forEach(function(field){
      var th = document.createElement("th");
      switch (field) {
        case "Date and Time (MT)":
          th.textContent = "Totals";
          break;
        case "Length (minutes)":
          th.textContent = tLength.toLocaleString();
          th.className = "number";
          break;
        case "Total Output (kJ)":
          th.textContent = tOutput.toLocaleString(undefined, { minimumFractionDigits: 2 });
          th.className = "number";
          break;
        case "Avg. Speed (mph)":
          th.textContent = (tCount ? tSpeed / tCount : 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          th.className = "number";
          break;
        case "Distance (mi)":
          th.textContent = tDistance.toLocaleString(undefined, { minimumFractionDigits: 2 });
          th.className = "number";
          break;
        case "Calories Burned":
          th.textContent = tCalories.toLocaleString(undefined, { minimumFractionDigits: 2 });
          th.className = "number";
          break;
        default:
          th.textContent = field;
      }
      totals.appendChild(th);
    });
    table.appendChild(totals);

    document.getElementById("cycling-table-history").appendChild(table);
  }
});

// Parse the Rowing CSV
Papa.parse(rowing_csv, {
  download: true,
  header: true,
  dynamicTyping: true,
  skipEmptyLines: true,
  complete: function(results) {
    var table = document.createElement("table");
    let tCount = 0;
    let tLength = 0;
    let tOutput = 0;
    let tSpeed = 0;
    let tDistance = 0;
    let tCalories = 0;

    // Header row
    var header = document.createElement("tr");
    results.meta.fields.forEach(function(field){
      var th = document.createElement('th');
      th.textContent = field;
      header.appendChild(th);
    });
    table.appendChild(header);

    // Data rows
    results.data.forEach(function(row){
      var tr = document.createElement("tr");
      tCount += 1;
      results.meta.fields.forEach(function(field){
        var td = document.createElement("td");
        // Save data for totals row
        switch (field) {
          case "Length (minutes)":
            td.textContent = row[field].toLocaleString();
            td.className = "number";
            tLength = tLength + row[field];
            break;
          case "Total Output (kJ)":
            td.textContent = row[field].toLocaleString(undefined, { minimumFractionDigits: 2 });
            td.className = "number";
            tOutput = tOutput + row[field];
            break;
          case "Avg. Speed (mph)":
            td.textContent = row[field].toLocaleString(undefined, { minimumFractionDigits: 2 });
            td.className = "number";
            tSpeed = tSpeed + row[field];
            break;
          case "Distance (m)":
            td.textContent = row[field].toLocaleString();
            td.className = "number";
            tDistance = tDistance + row[field];
            break;
          case "Calories Burned":
            td.textContent = row[field].toLocaleString(undefined, { minimumFractionDigits: 2 });
            td.className = "number";
            tCalories = tCalories + row[field];
            break;
          default:
            td.textContent = row[field];
        }
        tr.appendChild(td);
      });
      table.appendChild(tr);
    });

    // Totals row
    var totals = document.createElement("tr");
    results.meta.fields.forEach(function(field){
      var th = document.createElement("th");
      switch (field) {
        case "Date and Time (MT)":
          th.textContent = "Totals";
          break;
        case "Length (minutes)":
          th.textContent = tLength.toLocaleString();
          th.className = "number";
          break;
        case "Total Output (kJ)":
          th.textContent = tOutput.toLocaleString(undefined, { minimumFractionDigits: 2 });
          th.className = "number";
          break;
        case "Avg. Speed (mph)":
          th.textContent = (tCount ? tSpeed / tCount : 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          th.className = "number";
          break;
        case "Distance (m)":
          th.textContent = tDistance.toLocaleString(undefined, { minimumFractionDigits: 2 });
          th.className = "number";
          break;
        case "Calories Burned":
          th.textContent = tCalories.toLocaleString(undefined, { minimumFractionDigits: 2 });
          th.className = "number";
          break;
        default:
          th.textContent = field;
      }
      totals.appendChild(th);
    });
    table.appendChild(totals);

    document.getElementById("rowing-table-history").appendChild(table);
  }
});
