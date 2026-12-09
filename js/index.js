"use strict";

import { salvaDati, exportDati } from "./salvaDb.js"

/// <reference types="jquery" />

//variabili program

let cont = 0;
let selezionato = 1;
let currentView = "name"
let people;

//livello globale
let nPersoneDaGenerare = Number($("#rngResults").attr("value"))
let gender = $('input[name="gender"]:checked').val();
console.log(gender)
let selnaz = ""
let seed = ""
let isLego = false

//Dati stats
const DATI_GENERE = {
	uomini: 0,
	donne: 0
};

const DATI_NAZIONALITA = [
];

//inizializzazione database || prendere i dati //STESSE DEL STATS

let data;

try {
	data = await exportDati()
	console.log(data)
	settaDati()
} catch (error) {
	alert(error)
}

function settaDati() {
	if (data == null) {
		return
	}
	for (const key in data) {
		console.log(key)
		if (key == "dati2") {
			DATI_GENERE.uomini = data[key].uomini
			DATI_GENERE.donne = data[key].donne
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

console.log(nPersoneDaGenerare)

//variabili statistiche


const NAZIONALITA = [
	{ "code": "tutte", "name": "🌍 Tutte" },
	{ "code": "au", "name": "🇦🇺 Australia" },
	{ "code": "br", "name": "🇧🇷 Brasile" },
	{ "code": "ca", "name": "🇨🇦 Canada" },
	{ "code": "ch", "name": "🇨🇭 Svizzera" },
	{ "code": "de", "name": "🇩🇪 Germania" },
	{ "code": "dk", "name": "🇩🇰 Danimarca" },
	{ "code": "es", "name": "🇪🇸 Spagna" },
	{ "code": "fi", "name": "🇫🇮 Finlandia" },
	{ "code": "fr", "name": "🇫🇷 Francia" },
	{ "code": "gb", "name": "🇬🇧 Regno Unito" },
	{ "code": "ie", "name": "🇮🇪 Irlanda" },
	{ "code": "in", "name": "🇮🇳 India" },
	{ "code": "ir", "name": "🇮🇷 Iran" },
	{ "code": "mx", "name": "🇲🇽 Messico" },
	{ "code": "nl", "name": "🇳🇱 Paesi Bassi" },
	{ "code": "no", "name": "🇳🇴 Norvegia" },
	{ "code": "nz", "name": "🇳🇿 Nuova Zelanda" },
	{ "code": "rs", "name": "🇷🇸 Serbia" },
	{ "code": "tr", "name": "🇹🇷 Turchia" },
	{ "code": "ua", "name": "🇺🇦 Ucraina" },
	{ "code": "us", "name": "🇺🇸 Stati Uniti" }
];

//function custom

ricaricaLst()

InizializzaPersone()

async function InizializzaPersone() {
	cont = 0
	let url = "https://randomuser.me/api"

	let params;

	if (isLego == false) {
		params = { "results": nPersoneDaGenerare, "gender": gender, "nat": selnaz, "seed": seed }
	}
	else {
		params = { "results": nPersoneDaGenerare, "gender": gender, "lego": "" }
	}

	try {
		const response = await axios.get(url, { params });

		people = response.data
		people = people.results
		console.log(people)

		inizializzaPagina()
		trovaDati()
	} catch (error) {
		alert(error);
		// window.location.href = "errore.html"
	}
}

function trovaDati() {
	for (const persona of people) {
		console.log(persona.gender)
		if (persona.gender == "female") {
			DATI_GENERE["donne"]++
		}
		else {
			DATI_GENERE["uomini"]++
		}

		//gestione se è lego
		if (isLego == true) {
			let nazione = persona.nat
			let voceNazione = DATI_NAZIONALITA.find((p) => p.nome == nazione)
			if (!voceNazione) {
				DATI_NAZIONALITA.push({ "nome": nazione, "persone": 1 })
				console.log(nazione)
			}
			else {
				voceNazione.persone++
			}
		}
		else {
			let nazione = persona.location.country

			let voceNazione = DATI_NAZIONALITA.find((p) => p.nome == nazione)

			if (!voceNazione) {
				DATI_NAZIONALITA.push({ "nome": nazione, "persone": 1 })
				console.log(nazione)
			}
			else {
				voceNazione.persone++
			}
		}
	}

	//salvataggio dati db
	salvaDati(DATI_NAZIONALITA, DATI_GENERE)
}
function ricaricaLst() {
	$("#selNat").remove()

	$("#natList").append($("<select>", {
		id: "selNat",
		class: "form-select"
	}));
	NAZIONALITA.forEach((naz, i) => {
		$("#selNat").append($("<option>", {
			id: `opt-${i}`,
			value: naz.code,
		}));
		$(`#opt-${i}`).text(naz.name)
	});
}

function inizializzaPagina() {
	for (const persona of people) {
		// console.log(persona)
		const person = people.find((p, index) => index + 1 == selezionato)
		if (person) {
			$("#avatar").attr("src", `${person.picture.large}`);
			switch (currentView) {
				case "name":
					$("#fieldLabel").text("Ciao, mi chiamo")
					$("#fieldValue").text(`${person.name.first}`)
					break
				case "dob":
					$("#fieldLabel").text("Il mio compleanno è il")
					$("#fieldValue").text(`${(person.dob.date).slice(8, 10)} / ${(person.dob.date).slice(5, 7)} / ${(person.dob.date).slice(0, 4)}`)
					break
				case "address":
					$("#fieldLabel").text("Il mio indirizzo è")
					$("#fieldValue").text(`${person.location.street.number} ${person.location.street.name}`)
					break
				case "email":
					$("#fieldLabel").text("La mia email è")
					$("#fieldValue").text(`${person[currentView]}`)
					break
				case "phone":
					$("#fieldLabel").text("Il mio numero è")
					$("#fieldValue").text(`${person.phone}`)
					break
				case "password":
					$("#fieldLabel").text("La mia password è")
					$("#fieldValue").text(`${person.login.password}`)
					break
			}
			$("#counter").text(selezionato)
		}
	}

	//salvataggio dati db
	salvaDati(DATI_NAZIONALITA, DATI_GENERE)
}

function reset() {
	//genere reset
	$('input[name="gender"]:checked').prop("checked", false)
	$("#gAll").prop("checked", true)
	gender = ""

	//nazione
	$("#selNat").prop("selectedIndex", 0)
	selnaz = ""

	//seed
	$("#seed").val("")
	seed = ""

	//numero persone
	$("#outResults").val(10)
	nPersoneDaGenerare = 10
	$("#rngResults").val(10)
	InizializzaPersone()
}

//END

//gestione dei pulsanti eventi di click

$("#btnReload").on("click", InizializzaPersone)

$(".field-tab").on("click", function () {
	Btnfield(this)
});

$("#btnPrev").on("click", function () {
	if (selezionato == 1) {
		selezionato = nPersoneDaGenerare;
		inizializzaPagina()
	}
	else {
		selezionato--;
		inizializzaPagina()
	}
})

$("#btnNext").on("click", function () {
	if (selezionato == nPersoneDaGenerare) {
		selezionato = 1;
		inizializzaPagina()
	}
	else {
		selezionato++;
		inizializzaPagina()
	}
})

$("#btnLast").on("click", function () {
	if (selezionato == nPersoneDaGenerare) {
		return
	}
	else {
		selezionato = nPersoneDaGenerare;
		inizializzaPagina()
	}
})

$("#btnFirst").on("click", function () {
	if (selezionato == 1) {
		return
	}
	else {
		selezionato = 1;
		inizializzaPagina()
	}
})

$("#btnApply").on("click", function () {
	InizializzaPersone()
})

const rbGender = $('input[name="gender"]');

rbGender.on("change", function () {
	gender = $(this).val()
	console.log($(this).val());
});

$("#selNat").on("change", function () {
	selnaz = $(this).val() === "tutte" ? "" : $(this).val();
});

$("#seed").on("input", function () {
	seed = $("#seed").val()
})

$("#rngResults").on("input", function () {
	$("#outResults").val($(this).val());
	nPersoneDaGenerare = Number($(this).val())
});


function Btnfield(_this) {
	$(".field-tab.active").removeClass("active")
	$(_this).addClass("active")
	currentView = $(_this).data("field")
	console.log(currentView)
	$("#fieldValue").empty()
	inizializzaPagina(people.results)
}

$("#btnReset").on("click", reset)

//combinazione Segreta + Gestione Islego

const combinazioneSegreta = ["ArrowUp", "ArrowUp", "ArrowUp", "ArrowDown"];

let tastiPremuti = [];

$(document).on("keydown", (evento) => {

	tastiPremuti.push(evento.key);

	if (tastiPremuti.length > combinazioneSegreta.length) {
		tastiPremuti.shift();
	}

	if (tastiPremuti.join("") === combinazioneSegreta.join("")) {
		attivaEventoSegreto();
		tastiPremuti = [];
	}
});

function attivaEventoSegreto() {

	isLego == false ? isLego = true : isLego = false

	InizializzaPersone()
}
//END