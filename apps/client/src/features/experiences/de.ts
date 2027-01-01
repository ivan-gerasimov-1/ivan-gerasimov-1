import type { TJobDescriptions } from "./types.ts";

export const descriptions: TJobDescriptions = {
	fundraiseUp: {
		country: "USA",
		position: "Fullstack-Entwickler",
		additional: "Teamleiter Entwicklung, technischer Leiter",
		description: "Spendenplattform für gemeinnützige Organisationen",
		summary:
			"Ich arbeitete im Team für den Checkout, das Kernprodukt von Fundraise Up mit drei Millionen täglich aktiven Nutzern Ende 2022. Innerhalb von anderthalb Jahren stieg ich vom Entwickler zum Leiter eines fünfköpfigen Teams auf. Ich entwarf die Frontend-Architektur, plante die Umsetzung neuer Funktionen, schrieb die technische Dokumentation und führte das Team.",
		achievements: [
			"Ich leitete die Internationalisierung des gesamten Technologie-Stacks. Dazu entwarf ich die Architektur für Frontend und Backend, koordinierte vier Entwicklungsteams und führte einen Prozess ein, um neue Übersetzungen laufend in die Produktivumgebung auszuliefern. Das Unternehmen begann, Märkte außerhalb der USA und Kanadas zu erschließen.",
			"Ich entwarf eine Local-First-Architektur und stellte das Produkt von Vue auf React um. Nach dem erfolgreichen MVP übernahm ich die Leitung des Teams, das die Entwicklung und Einführung abschloss und anschließend für das Kernprodukt verantwortlich war. Dank Clean Architecture konnten wir die Geschäftslogik vollständig von der Benutzeroberfläche trennen. Das machte die Anwendung stabiler und beschleunigte die Releases.",
			"Auf Basis der herausgelösten Checkout-Logik brachte ich mit nur wenigen Anpassungen ein neues Produkt auf den Markt. Kunden konnten nun zwischen verschiedenen Checkout-Varianten wählen, ohne dass die Entwicklung komplexer wurde oder länger dauerte.",
		],
		skills: `
				#react #testing-library #css-modules #sass #vue #vuex #storybook #webpack
				#node.js #koa #nestjs #mongodb #clickhouse #sentry #stripe
				#ddd #clean-architecture
			`,
	},
	connio: {
		country: "Kanada",
		position: "Frontend-Entwickler",
		additional: "",
		description: "IoT-Plattform für vernetzte Produkte und Industrieanlagen",
		summary:
			"Ich begann als UI-Entwickler für ein einzelnes Projekt und übernahm nach und nach die gesamte Frontend-Entwicklung einschließlich Node.js. Ich arbeitete unter der Leitung eines leitenden UI-Entwicklers und führte auch selbst ein Team aus drei Entwicklern. Im letzten Jahr stimmte ich mich direkt mit dem Gründer und CTO über die Benutzeroberfläche und die Weiterentwicklung des Produkts ab.",
		achievements: [
			"Ich senkte den Speicherbedarf der Hauptanwendung von mehreren Gigabyte auf wenige Hundert Megabyte.",
			"Ich konzipierte und realisierte weitere Projekte, die auf die Geschäftsanforderungen einzelner Kunden zugeschnitten waren.",
			"Ich entwickelte eine Erweiterung für VS Code, die zentrale Funktionen der Hauptanwendung integrierte und die Arbeitsabläufe der Kunden deutlich vereinfachte.",
		],
		skills: `
				#react #react-router #redux #redux-thunk #react-hook-form #css-modules
				#sass #node.js #angularjs #vue #express.js #koa #vscode-extension
				#node-red #docker
			`,
	},
	arm: {
		country: "Vereinigtes Königreich",
		position: "Frontend-Entwickler",
		additional: "",
		description: "eSIM-Plattform für Unternehmen zur Verwaltung großer Bestände vernetzter Geräte",
		summary:
			"Als leitender Entwickler erarbeitete ich gemeinsam mit den Entwicklungs- und Managementteams von ARM die Benutzeroberfläche für Kigen, eine neue Plattform zur eSIM-Verwaltung in Unternehmen.",
		achievements: [
			"Ich entwarf die Grundstruktur der Anwendung und entwickelte ein MVP für Präsentationen. Damit konnten wir die Finanzierung sichern und das Projekt fortführen.",
			"Ich koordinierte die Arbeit von drei UI-Entwicklern.",
			"Innerhalb eines Jahres veröffentlichte ich mehrere Versionen, bis die Benutzeroberfläche den Anforderungen der internen Kunden von ARM entsprach.",
		],
		skills: `
				#react #react-router #redux-saga #styled-components #node.js #koa
				#web-sockets
			`,
	},
	efResearch: {
		country: "Kanada",
		position: "Frontend-Entwickler",
		additional: "",
		description:
			"Softwareunternehmen für maßgeschneiderte Web- und Mobilanwendungen in verschiedenen Branchen",
		summary:
			"Ich entwickelte Benutzeroberflächen für verschiedene Projekte, vor allem mit AngularJS, React Native und Cordova. Dabei passte ich die Oberflächen an die jeweilige Plattform und die Geschäftsanforderungen der Kunden an.",
		achievements: [
			"Mobile App mit React Native für die Reaktion auf betriebliche Vorfälle",
			"Dashboard für die Canadian Cricket League zur Organisation von Teams und Veranstaltungen",
			"Dashboard für ein Ölhandelsunternehmen",
			"Cordova-App für den Außendienst mit Fotodokumentation von Objekten, Standortbestimmung und Zeiterfassung",
		],
		skills: `
				#angularjs #react #react-native #css-modules #sass #redux #webpack
				#node.js #cordova
			`,
	},
	postcardAndTag: {
		country: "Singapur",
		position: "Frontend-Entwickler",
		additional: "",
		description: "Anbieter von Webanwendungen für die Reise- und Hotelbranche",
		summary:
			"Ich begann meine Laufbahn als UI-Entwickler mit Schwerpunkt auf HTML und CSS. Nach und nach überarbeitete ich bestehenden JavaScript-Code und entwickelte schließlich neue Funktionen mit AngularJS und teilweise auch mit React.",
		achievements: [
			"Ich verbesserte die Qualität des HTML-Markups durch eine klarere Struktur.",
			"Ich integrierte den Analysedienst Mixpanel.",
			"Ich konzipierte und entwickelte ein Modul für Hotelbuchungen.",
			"Ich optimierte den Build-Prozess mit Gulp.js und verkürzte die Build-Zeit von anderthalb Minuten auf wenige Dutzend Sekunden.",
		],
		skills: `
				#angularjs #gulp #react #webpack #html #css #less
			`,
	},
};
