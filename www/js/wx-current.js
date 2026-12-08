/*
  File Name  wx-current.css
  Project    plind.us
  Version    1.0.0
  Author     Peter Lindstrom
  Purpose    Parse CSV containing current weather data.
  Copyright  2003-2026, Peter Lindstrom
  Link       https://github.com/plindstrom/plind.us
*/

Papa.parse("/wx-current.csv", {
  download: true,
  header: true,
  complete: function(results) {
    const fieldMap = {
      'value-recorded': ['Date'],
      'value-temperature': ['Temperature (F)'],
      'value-wind': ['Wind (MPH)'],
      'value-gust': ['Gust (MPH)'],
      'value-humidity': ['Humidity'],
      'value-precipitation': ['Precipitation']
    };

    Object.entries(fieldMap).forEach(([elementId, dataKey]) => {
      const el = document.getElementById(elementId);
      if (el) el.textContent = results.data[0][dataKey];
    });
  }
});
