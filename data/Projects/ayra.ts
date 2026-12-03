
import { Project } from "../type"

// STATUS
const statusNote = {
  pt: `Funcional · backend de um app de prevenção de desastres`,
  en: `Working · backend of a disaster-prevention app`,
}

// APRESENTAÇÃO
const tagline = {
  pt: `Backend de um aplicativo de prevenção de desastres naturais: usuários, áreas de risco, alertas e rotas seguras.`,
  en: `Backend of a natural-disaster prevention app: users, risk areas, alerts and safe routes.`,
}

// PROBLEMA
const problem = {
  pt: `
    Em um desastre natural, pessoas precisam saber rapidamente
    se estão em uma área de risco e para onde ir. O aplicativo
    móvel precisava de uma API que organizasse esses dados
    por localização.
  `,
  en: `
    In a natural disaster, people need to know quickly whether
    they are in a risk area and where to go. The mobile app
    needed an API organizing that data by location.
  `,
}

// SOLUÇÃO
const solution = {
  pt: `
    API REST em Java que cadastra usuários, expõe marcadores
    de mapa classificados por gravidade, alertas e, para cada
    alerta, rotas seguras, locais seguros e dicas de segurança.
  `,
  en: `
    A Java REST API that registers users and exposes
    severity-classified map markers, alerts and, for each
    alert, safe routes, safe locations and safety tips.
  `,
}

// FUNCIONAMENTO
const how: Project["how"] = [
  {
    pt: `O aplicativo móvel cadastra o usuário com sua coordenada e consome marcadores de mapa e alertas.`,
    en: `The mobile app registers the user with a coordinate and consumes map markers and alerts.`,
  },
  {
    pt: `
      Endpoints do tipo by-alert/{id} devolvem rotas seguras,
      locais seguros e dicas ligados a um alerta específico.
    `,
    en: `
      by-alert/{id} endpoints return safe routes, safe locations
      and tips tied to a specific alert.
    `,
  },
  {
    pt: `Autenticação com JWT; consultas filtráveis com JPA Specifications.`,
    en: `JWT authentication; filterable queries via JPA Specifications.`,
  },
]

// RESPONSABILIDADE
const role = {
  pt: `
    Desenvolvimento do backend em Java: entidades, endpoints REST,
    autenticação e persistência.
  `,
  en: `
    Java backend development: entities, REST endpoints,
    authentication and persistence.
  `,
}

// TECNOLOGIAS
const stack: Project["stack"] = [
  `Java 17`,
  `Spring Boot`,
  `Spring Security`,
  `JWT (java-jwt)`,
  `Spring Data JPA`,
  `Hibernate`,
  `Oracle`,
  `Swagger / OpenAPI`,
  `Postman`,
  `Maven`,
]

// ARQUITETURA
const architecture: Project["architecture"] = [
  {
    title: {
      pt: `Entrada`,
      en: `Entry`,
    },
    nodes: [
      {
        name: `AuthFilter + SecurityConfig`,
        note: {
          pt: `JWT e CORS`,
          en: `JWT and CORS`,
        },
      },
    ],
  },
  {
    title: {
      pt: `API`,
      en: `API`,
    },
    nodes: [
      {
        name: `Controllers`,
        note: {
          pt: `User, MapMarker, Alert, SafeRoutes, SafeLocation, SafeTip, Coordinates`,
          en: `User, MapMarker, Alert, SafeRoutes, SafeLocation, SafeTip, Coordinates`,
        },
      },
    ],
  },
  {
    title: {
      pt: `Dados`,
      en: `Data`,
    },
    nodes: [
      {
        name: `Repositories + Specifications`,
        note: {
          pt: `Spring Data JPA`,
          en: `Spring Data JPA`,
        },
      },
      {
        name: `Oracle`,
        note: {
          pt: `Persistência relacional`,
          en: `Relational persistence`,
        },
      },
    ],
  },
]

// DECISÕES TÉCNICAS
const decisions: Project["decisions"] = [
  {
    what: {
      pt: `Camadas controller, service, repository e model`,
      en: `controller, service, repository and model layers`,
    },
    why: {
      pt: `Separa a exposição HTTP da persistência e mantém cada entidade com seu próprio conjunto de endpoints.`,
      en: `Separates HTTP exposure from persistence and keeps each entity with its own endpoint set.`,
    },
  },
  {
    what: {
      pt: `Specifications para filtrar marcadores, alertas e coordenadas`,
      en: `Specifications to filter markers, alerts and coordinates`,
    },
    why: {
      pt: `Consultas dinâmicas por critérios opcionais, sem um método de repositório para cada combinação.`,
      en: `Dynamic queries over optional criteria, without a repository method for every combination.`,
    },
  },
  {
    what: {
      pt: `ddl-auto=none com scripts SQL de criação documentados`,
      en: `ddl-auto=none with documented SQL creation scripts`,
    },
    why: {
      pt: `O banco é o dono do esquema; o Hibernate não cria nem apaga tabelas.`,
      en: `The database owns the schema; Hibernate never creates or drops tables.`,
    },
  },
]

// FUNCIONALIDADES
const features: Project["features"] = [
  {
    text: {
      pt: `Cadastro e autenticação de usuários`,
      en: `User registration and authentication`,
    },
    status: `done`,
  },
  {
    text: {
      pt: `Marcadores de mapa com intensidade e raio`,
      en: `Map markers with intensity and radius`,
    },
    status: `done`,
  },
  {
    text: {
      pt: `Alertas e rotas seguras, locais seguros e dicas por alerta`,
      en: `Alerts plus safe routes, safe locations and tips per alert`,
    },
    status: `done`,
  },
  {
    text: {
      pt: `Testes dos endpoints via Postman`,
      en: `Endpoint testing through Postman`,
    },
    status: `done`,
  },
]

// MELHORIAS FUTURAS
const improvements: Project["improvements"] = [
  {
    pt: `Remover credenciais do application.properties e usar variáveis de ambiente.`,
    en: `Remove credentials from application.properties and use environment variables.`,
  },
  {
    pt: `Testes automatizados além dos testes manuais no Postman.`,
    en: `Automated tests beyond manual Postman checks.`,
  },
  {
    pt: `Alinhar o README com as tecnologias realmente usadas no código.`,
    en: `Align the README with the technologies actually used in the code.`,
  },
]

// PROJETO
export const ayra: Project = {
  id: `ayra`,
  name: `Ayra API`,
  kind: `academic`,
  status: `done`,
  statusNote,
  tagline,
  repo: `https://github.com/gabrieldiasmenezes/Ayra_Api`,
  problem,
  solution,
  how,
  role,
  stack,
  architecture,
  decisions,
  features,
  improvements,
}
