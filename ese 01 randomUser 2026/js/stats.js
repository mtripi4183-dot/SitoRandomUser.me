"use strict"

import { exportDati } from "./salvaDb.js"

//fax simile

let DATI_GENERE;

let DATI_NAZIONALITA = [];

//X sicurezza
let data;

try {
  data = await exportDati()
  console.log(data)
  settaDati()
} catch (error) {
  alert(error)
}

function settaDati() {
  for (const key in data) {
    console.log(key)
    if (key == "dati2") {
      DATI_GENERE = data[key]
      console.log(data[key])
      console.log(DATI_GENERE)
    }
    else if (key == "dati1") {
      for (const recordNazioni of data[key]) {
        console.log(recordNazioni)
        DATI_NAZIONALITA.push(recordNazioni)
      }
    }
  }
  console.log(DATI_NAZIONALITA)
}

//aggiorna tendine

$("#inMale").prop("value", DATI_GENERE["uomini"])
$("#inFemale").prop("value", DATI_GENERE["donne"])

Chart.defaults.font.family = '"Inter", system-ui, sans-serif';
Chart.defaults.font.size = 13;
Chart.defaults.color = '#6f6f6f';

new Chart(document.getElementById('pieChart'), {
  type: 'doughnut',
  data: {
    labels: ['Uomini', 'Donne'],
    datasets: [{
      data: [DATI_GENERE.uomini, DATI_GENERE.donne],
      backgroundColor: ['#000000', '#d4d4d4'],
      borderColor: '#ffffff',
      borderWidth: 6,
      hoverOffset: 8
    }]
  },
  options: {
    maintainAspectRatio: false,
    cutout: '50%',
    plugins: {
      legend: { position: 'bottom', labels: { usePointStyle: true, padding: 18 } }
    }
  }
});

new Chart(document.getElementById('barChart'), {
  type: 'bar',
  data: {
    labels: DATI_NAZIONALITA.map(n => n.nome),
    datasets: [{
      label: 'Persone',
      data: DATI_NAZIONALITA.map(n => n.persone),
      backgroundColor: '#000000',
      hoverBackgroundColor: '#555555',
      borderRadius: 10,
      maxBarThickness: 56
    }]
  },
  options: {
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, border: { display: false } },
      y: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: '#ececec' }, border: { display: false } }
    }
  }
});

const totGenere = DATI_GENERE.uomini + DATI_GENERE.donne;
const totNaz = DATI_NAZIONALITA.reduce((somma, n) => somma + n.persone, 0);

const topNaz = DATI_NAZIONALITA.reduce((max, corrente) =>
  corrente.persone > max.persone ? corrente : max
);

document.getElementById('kpiTotal').textContent = totGenere || totNaz;
document.getElementById('kpiMale').textContent = totGenere ? Math.round(DATI_GENERE.uomini / totGenere * 100) + '%' : '0%';
document.getElementById('kpiFemale').textContent = totGenere ? Math.round(DATI_GENERE.donne / totGenere * 100) + '%' : '0%';
document.getElementById('kpiTop').textContent = topNaz.persone > 0 ? topNaz.nome : '–';