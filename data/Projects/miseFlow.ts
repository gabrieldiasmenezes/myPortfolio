
import { Project } from "../type"

// STATUS
const statusNote = {
  pt: `Em desenvolvimento · concepção e planejamento arquitetural`,
  en: `In development · concept and architecture planning`,
}

// APRESENTAÇÃO
const tagline = {
  pt: `Plataforma de gestão de reservas que mantém o estado operacional do restaurante confiável e apoia decisões do gestor.`,
  en: `A reservation-management platform that keeps a restaurant's operational state reliable and supports manager decisions.`,
}

// PROBLEMA
const problem = {
  pt: `
    Restaurantes precisam confiar no estado das reservas para
    operar bem, e o gestor precisa de apoio para decidir
    com base nesses dados.
  `,
  en: `
    Restaurants need to trust the state of their reservations
    to operate well, and managers need support to decide
    based on that data.
  `,
}

// SOLUÇÃO
const solution = {
  pt: `
    Aplicação Full Stack com arquitetura modular, começando
    por um único restaurante e uma estrutura preparada para
    expansão. Possibilidade futura de apoio de uma IA supervisionada.
  `,
  en: `
    A Full Stack application with a modular architecture,
    starting with a single restaurant and a structure ready
    to expand. Possible future support from a supervised AI.
  `,
}

// FUNCIONAMENTO
const how: Project["how"] = [
  {
    pt: `
      Primeira versão (V1) direcionada a um único restaurante,
      com foco em regras de negócio, confiabilidade operacional
      e experiência do usuário.
    `,
    en: `
      First version (V1) targets a single restaurant,
      focused on business rules, operational reliability
      and user experience.
    `,
  },
]

// RESPONSABILIDADE
const role = {
  pt: `
    Concepção do produto, modelagem do problema,
    planejamento arquitetural e desenvolvimento.
  `,
  en: `
    Product concept, problem modeling,
    architecture planning and development.
  `,
}

// TECNOLOGIAS
const stack: Project["stack"] = [
  `Full Stack`,
  `Arquitetura modular`,
]

// ARQUITETURA
const architecture: Project["architecture"] = []

// DECISÕES TÉCNICAS
const decisions: Project["decisions"] = [
  {
    what: {
      pt: `V1 para um único restaurante`,
      en: `V1 for a single restaurant`,
    },
    why: {
      pt: `Reduz o escopo inicial e permite validar regras de negócio antes de pensar em multiplicar o produto.`,
      en: `Shrinks the initial scope and allows validating business rules before thinking about scaling the product.`,
    },
  },
  {
    what: {
      pt: `Arquitetura modular`,
      en: `Modular architecture`,
    },
    why: {
      pt: `Prepara a estrutura para futura expansão sem reescrever a base.`,
      en: `Prepares the structure for future expansion without rewriting the base.`,
    },
  },
]

// FUNCIONALIDADES
const features: Project["features"] = [
  {
    text: {
      pt: `Conceito do produto e escopo da V1`,
      en: `Product concept and V1 scope`,
    },
    status: `done`,
  },
  {
    text: {
      pt: `Implementação demonstrável (backend e front-end)`,
      en: `Demonstrable implementation (backend and front end)`,
    },
    status: `wip`,
  },
  {
    text: {
      pt: `Apoio ao gestor com IA supervisionada`,
      en: `Manager support with supervised AI`,
    },
    status: `planned`,
  },
  {
    text: {
      pt: `Suporte a mais de um restaurante`,
      en: `Support for more than one restaurant`,
    },
    status: `planned`,
  },
]

// MELHORIAS FUTURAS
const improvements: Project["improvements"] = []

// PROJETO
export const miseflow: Project = {
  id: `miseflow`,
  name: `MiseFlow`,
  kind: `personal`,
  status: `wip`,
  statusNote,
  tagline,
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
