import type { TJobDescriptions } from "./types.ts";

export const descriptions: TJobDescriptions = {
	fundraiseUp: {
		country: "Estados Unidos",
		position: "Ingeniero full stack",
		additional: "Responsable del equipo de ingeniería y líder técnico",
		description: "Plataforma de recaudación de fondos para organizaciones sin ánimo de lucro",
		summary: `Formé parte del equipo responsable del proceso de donación, el producto principal de la empresa, que a finales de 2022 tenía tres millones de usuarios activos al día. En año y medio pasé de desarrollador a dirigir un equipo de cinco personas. Diseñé la arquitectura del frontend, planifiqué la implementación de nuevas funcionalidades, redacté documentación técnica y gestioné el equipo.`,
		achievements: [
			`Dirigí la internacionalización de toda la plataforma tecnológica de la empresa. Diseñé la arquitectura del frontend y del backend, coordiné a cuatro equipos de desarrollo y establecí un proceso de entrega continua para publicar nuevas traducciones en producción. La empresa empezó a expandirse a otros mercados más allá de Estados Unidos y Canadá`,
			`Diseñé una arquitectura que daba prioridad al trabajo en local y migré el producto de Vue a React. Tras el éxito del producto mínimo viable, pasé a dirigir el equipo que completó el desarrollo y la implantación y que después asumió el desarrollo del producto principal. La arquitectura limpia permitió separar por completo la lógica de negocio de la interfaz, lo que mejoró la estabilidad y agilizó los lanzamientos`,
			`Lancé un nuevo producto reutilizando, con cambios mínimos, la lógica de negocio que habíamos extraído del proceso de donación. Así, los clientes podían elegir entre distintas versiones del formulario de donación sin que aumentaran la complejidad ni el tiempo de desarrollo`,
		],
		skills: `
				#react #testing-library #css-modules #sass #vue #vuex #storybook #webpack
				#node.js #koa #nestjs #mongodb #clickhouse #sentry #stripe
				#ddd #clean-architecture
			`,
	},
	connio: {
		country: "Canadá",
		position: "Ingeniero frontend",
		additional: "",
		description: "Plataforma de IoT para productos conectados y sistemas industriales",
		summary: `Me incorporé como desarrollador de interfaces para un proyecto concreto y poco a poco asumí todo el desarrollo frontend, incluido el trabajo con Node.js. Trabajé bajo la supervisión del responsable de interfaces y también dirigí un equipo de tres desarrolladores. El último año trabajé directamente con el fundador y director de tecnología y participé en los debates sobre la interfaz y la evolución del producto en su conjunto.`,
		achievements: [
			`Optimicé la aplicación principal de la empresa y reduje el consumo de memoria de varios gigabytes a unos cientos de megabytes`,
			`Diseñé y puse en marcha otros proyectos de la empresa adaptados a las necesidades de negocio de cada cliente`,
			`Desarrollé una extensión de VS Code que integraba las funciones esenciales de la aplicación principal y simplificaba considerablemente el trabajo de los clientes`,
		],
		skills: `
				#react #react-router #redux #redux-thunk #react-hook-form #css-modules
				#sass #node.js #angularjs #vue #express.js #koa #vscode-extension
				#node-red #docker
			`,
	},
	arm: {
		country: "Reino Unido",
		position: "Ingeniero frontend",
		additional: "",
		description:
			"Plataforma empresarial de eSIM para gestionar dispositivos conectados a gran escala",
		summary: `Como responsable de desarrollo, colaboré con los equipos de desarrollo y dirección de ARM para crear la interfaz de Kigen, una nueva plataforma de gestión de eSIM para empresas.`,
		achievements: [
			`Diseñé la base de la aplicación y creé un producto mínimo viable para las presentaciones, lo que permitió obtener financiación y seguir desarrollando el proyecto`,
			`Coordiné el trabajo de tres desarrolladores de interfaces`,
			`A lo largo de un año entregué varias versiones hasta que la interfaz cumplió los requisitos de los clientes internos de ARM`,
		],
		skills: `
				#react #react-router #redux-saga #styled-components #node.js #koa
				#web-sockets
			`,
	},
	efResearch: {
		country: "Canadá",
		position: "Ingeniero frontend",
		additional: "",
		description:
			"Empresa de ingeniería que desarrolla soluciones web y móviles a medida para distintos sectores",
		summary: `Me dediqué al desarrollo de interfaces de usuario para distintos proyectos. Trabajé principalmente con AngularJS, React Native y Cordova. Adapté las interfaces a las distintas plataformas y a las necesidades de negocio de cada cliente.`,
		achievements: [
			`Aplicación móvil en React Native para gestionar la respuesta a incidentes en una empresa`,
			`Panel de control para la Canadian Cricket League que facilitaba la organización de equipos y eventos`,
			`Panel de control para una empresa de compraventa de petróleo`,
			`Aplicación en Cordova para el personal de campo con funciones de fotografía de objetos, geolocalización y registro de horas`,
		],
		skills: `
				#angularjs #react #react-native #css-modules #sass #redux #webpack
				#node.js #cordova
			`,
	},
	postcardAndTag: {
		country: "Singapur",
		position: "Ingeniero frontend",
		additional: "",
		description:
			"Empresa de producto especializada en experiencias web para los sectores turístico y hotelero",
		summary: `Empecé mi carrera como desarrollador de interfaces, centrado en la maquetación con HTML y CSS. Poco a poco pasé a refactorizar código JavaScript heredado y después a desarrollar nuevas funcionalidades con AngularJS y, en menor medida, con React.`,
		achievements: [
			`Mejoré la calidad del código HTML del proyecto al darle una estructura más clara`,
			`Integré el servicio de analítica Mixpanel en el proyecto`,
			`Diseñé y desarrollé un módulo de reservas hoteleras`,
			`Optimicé el proceso de compilación con Gulp.js y reduje su duración de un minuto y medio a unas decenas de segundos`,
		],
		skills: `
				#angularjs #gulp #react #webpack #html #css #less
			`,
	},
};
