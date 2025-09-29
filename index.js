"use strict";

const jobs = [
  {
    titulo_puesto: "Desarrollador Full Stack Senior",
    nombre_empresa: "BCP - Banco de Crédito del Perú",
    cargo: "Senior Full Stack Developer",
    herramientas_tecnologicas: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Docker",
      "AWS",
      "Git",
    ],
    area_laboral: "Tecnología",
    ubicacion: "Lima",
    tipo_modalidad: "remoto",
  },
  {
    titulo_puesto: "Analista de Datos",
    nombre_empresa: "Ripley Perú",
    cargo: "Data Analyst",
    herramientas_tecnologicas: [
      "Python",
      "SQL",
      "Tableau",
      "Power BI",
      "Excel",
      "R",
    ],
    area_laboral: "Análisis de Datos",
    ubicacion: "Lima",
    tipo_modalidad: "presencial",
  },
  {
    titulo_puesto: "Ingeniero de Software",
    nombre_empresa: "Interbank",
    cargo: "Software Engineer",
    herramientas_tecnologicas: [
      "Java",
      "Spring Boot",
      "Oracle",
      "Jenkins",
      "Kubernetes",
      "Jira",
    ],
    area_laboral: "Desarrollo de Software",
    ubicacion: "Lima",
    tipo_modalidad: "remoto",
  },
  {
    titulo_puesto: "Especialista en Marketing Digital",
    nombre_empresa: "Saga Falabella",
    cargo: "Digital Marketing Specialist",
    herramientas_tecnologicas: [
      "Google Analytics",
      "Facebook Ads",
      "Google Ads",
      "Mailchimp",
      "Photoshop",
      "Hootsuite",
    ],
    area_laboral: "Marketing",
    ubicacion: "Lima",
    tipo_modalidad: "presencial",
  },
  {
    titulo_puesto: "Arquitecto de Soluciones Cloud",
    nombre_empresa: "Telefónica del Perú",
    cargo: "Cloud Solutions Architect",
    herramientas_tecnologicas: [
      "AWS",
      "Azure",
      "Terraform",
      "Docker",
      "Python",
      "Linux",
    ],
    area_laboral: "Infraestructura TI",
    ubicacion: "Lima",
    tipo_modalidad: "remoto",
  },
  {
    titulo_puesto: "Contador Senior",
    nombre_empresa: "Minera Yanacocha",
    cargo: "Senior Accountant",
    herramientas_tecnologicas: [
      "SAP",
      "Excel",
      "QuickBooks",
      "Power BI",
      "SQL",
    ],
    area_laboral: "Contabilidad",
    ubicacion: "Cajamarca",
    tipo_modalidad: "presencial",
  },
];

const divJobs = document.querySelector("#divJobs");
divJobs.innerHTML = "";

jobs.forEach((e) => {
  const cardJob = `<div class="card col-12 col-sm-6 col-md-4">
              <div class="card-body">
                <h5 class="card-title fw-bolder">${e.titulo_puesto}</h5>
                <p class="card-text">${e.nombre_empresa}</p>
                <div class="d-flex justify-content-between">
                  <p class="card-text">
                    <span
                      ><img
                        class="img-fluid"
                        style="height: 20px"
                        src="img/location-svgrepo-com.png"
                        alt=""
                        srcset=""
                    /></span>
                    ${e.ubicacion} |
                    <span>
                      <img
                        class="img-fluid"
                        style="height: 20px"
                        src="img/building-01-svgrepo-com.png"
                        alt=""
                        srcset=""
                      />
                    </span>
                    ${e.tipo_modalidad}
                  </p>
                  <a href="#" class="btn btn-dark">Postular</a>
                </div>
              </div>
            </div>`;

  divJobs.insertAdjacentHTML("beforeend", cardJob);
});
