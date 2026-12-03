
import { sections } from "./sections"
import { Bi } from "./type"

export const nav ={
  projects: { pt: "Projetos", en: "Projects" },
  about: { pt: "Sobre", en: "About" },
  experience: { pt: "Experiência", en: "Experience" },
  education: { pt: "Formação", en: "Education" },
  stack: { pt: "Tecnologias", en: "Stack" },
  contact: { pt: "Contato", en: "Contact" },
}

export const hero = {
  eyebrow: { pt: "[ Backend Development · Software Development ]", en: "[ Backend Development · Software Development ]" },
  title: { pt: "Desenvolvimento de software com foco em Backend.", en: "Backend-Focused Software Development" },
  lead: {
    pt: "Sou Gabriel Dias Menezes, estudante de Ciência da Computação na FIAP, com foco em Desenvolvimento Backend. Busco transformar lógica e conhecimento técnico em sistemas eficientes, bem estruturados e capazes de resolver problemas reais.",
    en: "I’m Gabriel Dias Menezes, a Computer Science undergraduate at FIAP with a focus on Backend Engineering. I build clean, maintainable, and reliable server-side architectures designed to turn complex logic into scalable, real-world solutions.",
  },
  ctaProjects: { pt: "Ver projetos", en: "View projects" },
  ctaContact: { pt: "Falar comigo", en: "Get in touch" },
  credit: {
    pt: "FIAP · Ciência da Computação em andamento",
    en: "FIAP · Computer Science in progress",
  },
  scroll: { pt: "Role", en: "Scroll" },
  status: { pt: "Aberto a estágio em Backend", en: "Open to Backend internships" },
}

const project = {
  problem: { pt: "Problema", en: "Problem" },
  solution: { pt: "Solução", en: "Solution" },
  how: { pt: "Como funciona", en: "How it works" },
  role: { pt: "Minha participação", en: "My role" },
  stack: { pt: "Tecnologias", en: "Tech stack" },
  architecture: { pt: "Arquitetura", en: "Architecture" },
  decisions: { pt: "Decisões técnicas", en: "Technical decisions" },
  features: { pt: "Funcionalidades", en: "Features" },
  challenges: { pt: "Desafios e aprendizados", en: "Challenges and learnings" },
  improvements: { pt: "Próximos Passos", en: "Next Steps" },
  repo: { pt: "Ver repositório", en: "View repository" },
  expand: { pt: "Ver detalhes técnicos", en: "See technical details" },
  collapse: { pt: "Ocultar detalhes", en: "Hide details" },
  featured: { pt: "Projeto principal", en: "Main project" },
  noRepo: { pt: "Repositório ainda não público", en: "Repository not public yet" },
  why: { pt: "Por quê", en: "Why" },
}

const status= {
  done: { pt: "Implementado", en: "Implemented" },
  wip: { pt: "Em desenvolvimento", en: "In development" },
  planned: { pt: "Planejado", en: "Planned" },
  improve: { pt: "Melhoria", en: "Improvement" },
}

const kind = {
  personal: { pt: "Projeto pessoal", en: "Personal project" },
  academic: { pt: "Projeto acadêmico", en: "Academic project" },
  professional: { pt: "Profissional", en: "Professional" },
}

const footer = {
  cta: { pt: "Conhecimento em prática. Potencial em construção.", en: "Knowledge in practice. Potential in the making." },
  rights: { pt: "Todos os direitos reservados.", en: "All rights reserved." },
}

const marquee = [
    { pt: "Java", en: "Java" },
    { pt: "Spring Boot", en: "Spring Boot" },
    { pt: "APIs REST", en: "REST APIs" },
    { pt: "Modelagem de dados", en: "Data modeling" },
    { pt: "Regras de negócio", en: "Business rules" },
  ] as Bi[]


export const ui_content = {
  nav,
  hero,
  sections,
  project,
  status,
  kind,
  footer,
  marquee,
}