import type { TJobDescriptions } from "./types.ts";

export const descriptions: TJobDescriptions = {
	fundraiseUp: {
		country: "États-Unis",
		position: "Ingénieur full stack",
		additional: "Responsable d’équipe de développement, référent technique",
		description: "Plateforme de collecte de dons pour les organismes à but non lucratif",
		summary: `J’ai rejoint l’équipe chargée du formulaire de don, le produit phare de l’entreprise, qui comptait trois millions d’utilisateurs actifs par jour fin 2022. En un an et demi, je suis passé de développeur à responsable d’une équipe de cinq personnes. J’ai conçu l’architecture front-end de l’application, planifié le développement des nouvelles fonctionnalités, rédigé la documentation technique et encadré l’équipe.`,
		achievements: [
			`J’ai piloté l’internationalisation de l’ensemble des logiciels de l’entreprise. J’ai conçu l’architecture côté client et côté serveur, coordonné quatre équipes de développement et mis en place la livraison continue des nouvelles traductions en production. L’entreprise a alors commencé à s’implanter sur de nouveaux marchés au-delà des États-Unis et du Canada.`,
			`J’ai conçu une architecture privilégiant le traitement local des données (local-first) et fait migrer le produit de Vue vers React. Après le succès de la première version (MVP), j’ai pris la tête de l’équipe qui a achevé le développement et assuré le déploiement. Elle est ensuite devenue l’équipe chargée du produit phare. Les principes de la Clean Architecture nous ont permis de séparer entièrement la logique métier de l’interface, de stabiliser le produit et d’accélérer les mises en production.`,
			`J’ai lancé un nouveau produit en réutilisant, presque sans modification, la logique métier extraite du formulaire de don. Les clients pouvaient ainsi choisir entre plusieurs versions du formulaire sans que le développement soit plus complexe ni plus long.`,
		],
		skills: `
				#react #testing-library #css-modules #sass #vue #vuex #storybook #webpack
				#node.js #koa #nestjs #mongodb #clickhouse #sentry #stripe
				#ddd #clean-architecture
			`,
	},
	connio: {
		country: "Canada",
		position: "Ingénieur front-end",
		additional: "",
		description: "Plateforme IoT pour les objets connectés et les systèmes industriels",
		summary: `Recruté pour développer l’interface d’un projet précis, j’ai progressivement pris en charge l’ensemble du développement front-end, y compris les travaux sous Node.js. J’ai travaillé sous la direction du responsable des interfaces et j’ai moi-même encadré trois développeurs. La dernière année, j’ai travaillé directement avec le fondateur et le directeur technique, en participant aux réflexions sur l’interface et sur l’évolution du produit dans son ensemble.`,
		achievements: [
			`J’ai optimisé l’application principale pour ramener sa consommation de mémoire de plusieurs gigaoctets à quelques centaines de mégaoctets.`,
			`J’ai conçu et lancé des projets complémentaires adaptés aux besoins métier de chaque client.`,
			`J’ai développé une extension pour VS Code qui reprenait les fonctions essentielles de l’application principale et simplifiait considérablement le travail quotidien des clients.`,
		],
		skills: `
				#react #react-router #redux #redux-thunk #react-hook-form #css-modules
				#sass #node.js #angularjs #vue #express.js #koa #vscode-extension
				#node-red #docker
			`,
	},
	arm: {
		country: "Royaume-Uni",
		position: "Ingénieur front-end",
		additional: "",
		description:
			"Plateforme eSIM destinée aux entreprises qui gèrent de grands parcs d’appareils connectés",
		summary: `En tant que développeur principal, j’ai collaboré avec les équipes de développement et de direction d’ARM pour créer l’interface de Kigen, une nouvelle plateforme de gestion des eSIM en entreprise.`,
		achievements: [
			`J’ai posé les bases de l’application et réalisé une première version fonctionnelle (MVP) pour les démonstrations. Elle a permis d’obtenir le financement nécessaire à la poursuite du projet.`,
			`J’ai coordonné le travail de trois développeurs d’interfaces.`,
			`En un an, j’ai livré plusieurs versions successives pour que l’interface réponde aux exigences des clients internes d’ARM.`,
		],
		skills: `
				#react #react-router #redux-saga #styled-components #node.js #koa
				#web-sockets
			`,
	},
	efResearch: {
		country: "Canada",
		position: "Ingénieur front-end",
		additional: "",
		description:
			"Société d’ingénierie spécialisée dans le développement sur mesure d’applications web et mobiles pour divers secteurs",
		summary: `J’ai développé des interfaces utilisateur pour plusieurs projets, principalement avec AngularJS, React Native et Cordova. J’ai adapté chaque interface aux différentes plateformes et aux besoins métier des clients.`,
		achievements: [
			`Une application mobile en React Native pour gérer les interventions en cas d’incident en entreprise`,
			`Un tableau de bord pour aider la Canadian Cricket League à gérer ses équipes et à organiser ses événements`,
			`Un tableau de bord pour une société de négoce pétrolier`,
			`Une application Cordova pour les équipes de terrain (prise de photos d’objets, géolocalisation et suivi du temps de travail)`,
		],
		skills: `
				#angularjs #react #react-native #css-modules #sass #redux #webpack
				#node.js #cordova
			`,
	},
	postcardAndTag: {
		country: "Singapour",
		position: "Ingénieur front-end",
		additional: "",
		description: "Éditeur de services web pour le tourisme et l’hôtellerie",
		summary: `J’ai débuté comme développeur d’interfaces en travaillant principalement sur l’intégration HTML et CSS. Je suis progressivement passé à la refonte du code JavaScript existant, puis au développement de nouvelles fonctionnalités avec AngularJS et, dans une moindre mesure, React.`,
		achievements: [
			`J’ai amélioré la qualité du code HTML en structurant mieux le balisage.`,
			`J’ai intégré le service d’analyse Mixpanel au projet.`,
			`J’ai conçu et développé un module de réservation d’hôtels.`,
			`J’ai optimisé le processus de compilation avec Gulp.js, ramenant sa durée d’une minute et demie à quelques dizaines de secondes.`,
		],
		skills: `
				#angularjs #gulp #react #webpack #html #css #less
			`,
	},
};
