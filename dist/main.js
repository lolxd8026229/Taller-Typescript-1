import { series } from "./data.js";

var tbody = document.getElementById("series");

function render(seriesList) {
  var rows = "";
  var total = 0;

  seriesList.forEach(function (s) {
    total += Number(s.seasons || 0);
    var nameCell = s.link
      ? '<a href="' + s.link + '" target="_blank" rel="noopener">' + s.name + "</a>"
      : s.name;

    rows +=
      "<tr>" +
        "<td>" + s.id + "</td>" +
        "<td>" + nameCell + "</td>" +
        "<td>" + s.channel + "</td>" +
        "<td>" + s.seasons + "</td>" +
      "</tr>";
  });

  var avg = Math.round(total / seriesList.length);

  rows +=
    '<tr>' +
      '<td colspan="4"><strong>Seasons average: ' + avg + "</strong></td>" +
    "</tr>";

  tbody.innerHTML = rows;
}

// init
render(series);
