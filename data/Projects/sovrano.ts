import { Project } from "../type"


const statusNote={ 
    pt: `Funcional · código na branch de refatoração`, 
    en: `Working · code on the refactoring branch`
}

const tagline = {
    pt: `API REST de reservas de restaurante com fila de espera por prioridade e regras automáticas de no-show.`,
    en: `Restaurant reservation REST API with a priority waitlist and automated no-show rules.`,
  }
const problem={
    pt: `
        Reservas que não comparecem (no-show) deixam mesas ociosas e tornam a operação do restaurante difícil de prever. 
        Confirmar, cancelar e decidir quem ocupa uma mesa liberada, tudo manualmente, é lento e sujeito a erro.
    `,
    en: `
        No-show reservations leave tables idle and make a restaurant's operation hard to predict. Confirming, cancelling 
        and deciding who takes a freed table by hand is slow and error-prone.
    `,
}

const solution = {
    pt: `
        Uma API em Java/Spring Boot que centraliza o ciclo de vida da reserva (pendente, confirmada, concluída, cancelada), 
        organiza uma fila de espera com prioridade e automatiza, por job agendado, o tratamento de atrasos e no-shows.
    `,
    en: `
        A Java/Spring Boot API that centralizes the reservation lifecycle (pending, confirmed, completed, cancelled), runs a 
        priority waitlist and automates late arrivals and no-shows through a scheduled job.
    `,
}

const how = [
  {
    pt: `O cliente autentica em /login e recebe um token JWT. Rotas /me servem o cliente; as demais são administrativas.`,
    en: `The customer authenticates at /login and receives a JWT. /me routes serve customers; the rest are admin routes.`,
  },
  {
    pt: `
      Ao criar ou atualizar uma reserva, um conjunto de validações confere data futura, horário de funcionamento, bloqueios 
      (blackout), capacidade e disponibilidade da mesa.
    `,
    en: `
      When a reservation is created or updated, a set of validations checks future date, opening hours, blackout periods, 
      table capacity and availability.
    `,
  },
  {
    pt: `
      Se uma reserva é cancelada, o próximo da fila é promovido: a entrada vira NOTIFIED, uma reserva PENDING temporária é criada 
      e o cliente recebe um e-mail com link de confirmação.
    `,
    en: `
      When a reservation is cancelled, the next person in line is promoted: the entry becomes NOTIFIED, a temporary PENDING reservation 
      is created and the customer receives an e-mail with a confirmation link.
    `,
  },
  {
    pt: `
      A cada 10 minutos, um scheduler cancela reservas pendentes a menos de 1h do horário e confirmadas com mais de 30 min de atraso. 
      Cada no-show soma ao contador do usuário; com 3, a conta é bloqueada por 30 dias e as reservas ativas são canceladas.
    `,
    en: `
      Every 10 minutes a scheduler cancels pending reservations less than 1h before their time and confirmed ones more than 30 min late. 
      Each no-show adds to the user's counter; at 3, the account is blocked for 30 days and active reservations are cancelled.
    `,
  },
]

const role = {
  pt: `
    Desenvolvimento do backend: modelagem das entidades, regras de negócio, autenticação e autorização, persistência, notificações 
    por e-mail e documentação da API.
  `,
  en: `
    Backend development: entity modeling, business rules, authentication and authorization, persistence, e-mail notifications and 
    API documentation.
  `,
}

const stack =[
  `Java 17`, 
  `Spring Boot 3`, 
  `Spring Security`, 
  `JWT (java-jwt)`, 
  `Spring Data JPA`,
  `Hibernate`,
  `PostgreSQL`, 
  `Docker Compose`,
  `MailHog`, 
  `Swagger / OpenAPI`, 
  `Bean Validation`, 
  `Maven`,
]


const architecture = [
  {
    title: { pt: `Entrada`, en: `Entry` },
    nodes: [
      { 
        name: `AuthFilter + SecurityConfig`, 
        note: { 
          pt: `JWT stateless, papéis CUSTOMER / ADMIN / BLOCK`, 
          en: `Stateless JWT, roles CUSTOMER / ADMIN / BLOCK` 
        } 
      },
    ],
  },
  {
    title: { pt: `API`, en: `API` },
    nodes: [
      { 
        name: `Controllers`, 
        note: { 
          pt: `Auth, reservas (cliente/admin), fila, mesas, usuários, blackouts`, 
          en: `Auth, reservations (customer/admin), waitlist, tables, users, blackouts` 
        } 
      },
    ],
  },
  {
    title: { pt: `Domínio`, en: `Domain` },
    nodes: [
      { 
        name: `Services`, 
        note: { 
          pt: `Reservas, fila, notificações, token`, 
          en: `Reservations, waitlist, notifications, token` 
        } 
      },
      { 
        name: `ReservationValidate`, 
        note: { 
          pt: `Regras de negócio centralizadas`, 
          en: `Centralized business rules`
         } 
      },
      { 
        name: `ReservationScheduler`, 
        note: { 
          pt: `@Scheduled a cada 10 min`, 
          en: `@Scheduled every 10 min` 
        } 
      },
    ],
  },
  {
    title: { pt: `Dados e integrações`, en: `Data and integrations` },
    nodes: [
      { 
        name: `Repositories + Specifications`, 
        note: { 
          pt: `Spring Data JPA`, 
          en: `Spring Data JPA` 
        } 
      },
      { 
        name: `PostgreSQL`, 
        note: { pt: `Persistência`, en: `Persistence` } 
      },
      { 
        name: `SMTP (MailHog em dev)`, 
        note: { 
          pt: `E-mails de fila e confirmação`, 
          en: `Waitlist and confirmation e-mails` 
        } 
      },
    ],
  },
]


const decisions = [
  {
    what: { 
      pt: `Autenticação stateless com JWT e filtro próprio`, 
      en: `Stateless JWT authentication with a custom filter` 
    },
    why: {
      pt: `A API é pensada para um front-end separado (CORS configurado) e não guarda sessão no servidor.`,
      en: `The API targets a separate front end (CORS configured) and keeps no server-side session.`,
    },
  },
  {
    what: { 
      pt: `Rotas separadas por papel (/reservations/me × /reservations)`,
      en: `Role-separated routes (/reservations/me × /reservations)` 
    },
    why: {
      pt: `A autorização fica declarativa em um único lugar (SecurityConfig) e cada papel tem seu próprio conjunto de endpoints.`,
      en: `Authorization stays declarative in a single place (SecurityConfig) and each role gets its own endpoint set.`,
    },
  },
  {
    what: { 
      pt: `Fila de espera ordenada por prioridade (legal, depois VIP, depois chegada)`, 
      en: `Waitlist ordered by priority (legal, then VIP, then arrival)`
    },
    why: {
      pt: `Quando uma mesa libera, a decisão de quem entra é uma regra explícita e testável, não um critério manual.`,
      en: `When a table frees up, who gets it is an explicit, testable rule rather than a manual call.`,
    },
  },
  {
    what: { 
      pt: `Regras de no-show em job agendado`, 
      en: `No-show rules in a scheduled job` 
    },
    why: {
      pt: `Mantém o estado das reservas consistente sem depender de ação humana ou de uma chamada de cliente.`,
      en: `Keeps reservation state consistent without relying on human action or a client call.`,
    },
  },
  {
    what: { 
      pt: `Validações de reserva concentradas em uma classe`, 
      en: `Reservation validations centralized in one class` 
    },
    why: {
      pt: `Criar e atualizar compartilham exatamente as mesmas regras, evitando divergência entre os dois fluxos.`,
      en: `Create and update share exactly the same rules, avoiding drift between the two flows.`,
    },
  },
  {
    what: { 
      pt: `JPA Specifications para filtros de reservas`, 
      en: `JPA Specifications for reservation filters` 
    },
    why: {
      pt: `Filtros combináveis (usuário, data, faixa de horário, nº de pessoas) sem multiplicar métodos no repositório.`,
      en: `Combinable filters (user, date, time range, party size) without multiplying repository methods.`,
    },
  },
  {
    what: { 
      pt: `Docker Compose com PostgreSQL e MailHog`, 
      en: `Docker Compose with PostgreSQL and MailHog` 
    },
    why: {
      pt: `Ambiente reproduzível com um comando, e e-mails visíveis em uma UI local sem depender de SMTP real.`,
      en: `A one-command reproducible environment, with e-mails visible in a local UI and no real SMTP needed.`,
    },
  },
]


const features: Project["features"] = [
  {
    text: {
      pt: `Login e autorização por papéis com JWT`,
      en: `Login and role-based authorization with JWT`,
    },
    status: `done`,
  },
  {
    text: {
      pt: `Reservas: criar, atualizar, confirmar, cancelar e concluir (cliente e admin)`,
      en: `Reservations: create, update, confirm, cancel and complete (customer and admin)`,
    },
    status: `done`,
  },
  {
    text: {
      pt: `Fila de espera: entrar, ver posição, notificar, expirar`,
      en: `Waitlist: join, check position, notify, expire`,
    },
    status: `done`,
  },
  {
    text: {
      pt: `Notificações por e-mail (posição na fila e confirmação)`,
      en: `E-mail notifications (waitlist position and confirmation)`,
    },
    status: `done`,
  },
  {
    text: {
      pt: `Bloqueio automático após 3 no-shows`,
      en: `Automatic block after 3 no-shows`,
    },
    status: `done`,
  },
  {
    text: {
      pt: `Admin: mesas, horários de bloqueio e visão da fila`,
      en: `Admin: tables, blackout periods and waitlist view`,
    },
    status: `done`,
  },
  {
    text: {
      pt: `Documentação com Swagger / OpenAPI`,
      en: `Documentation with Swagger / OpenAPI`,
    },
    status: `done`,
  },
];

const improvements = [
  {
    pt: `Qualidade e confiabilidade: ampliar a cobertura de testes automatizados para validar regras de reservas, cancelamentos e fila de espera.`,
    en: `Quality and reliability: expand automated test coverage to validate reservation, cancellation, and waitlist rules.`
  },
  {
    pt: `Evolução do banco de dados: implementar migrações versionadas com Flyway para garantir maior controle sobre a evolução do schema.`,
    en: `Database evolution: implement versioned migrations with Flyway for greater control over schema changes.`
  },
  {
    pt: `Segurança e configuração: externalizar credenciais e segredos, além de configurar políticas de CORS específicas por ambiente.`,
    en: `Security and configuration: externalize credentials and secrets, and configure environment-specific CORS policies.`
  },
  {
    pt: `Otimização da fila de espera: aprimorar o processamento e carregamento de dados para reduzir consultas repetidas ao banco.`,
    en: `Waitlist optimization: improve data processing and loading to reduce repeated database queries.`
  }
]

export const sovrano : Project= {
  id: `sovrano`,
  name: `Sovrano API`,
  kind: `personal`,
  status: `done`,
  statusNote,
  tagline,
  repo: `https://github.com/gabrieldiasmenezes/sovrano-api/tree/refatoracao`,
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