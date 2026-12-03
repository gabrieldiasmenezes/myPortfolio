import { Bi } from "../type"

const paragraphs = [
{
    pt: `
    Sou formado em Análise e Desenvolvimento de Sistemas e estudante de Ciência da Computação na FIAP. 
    Minha trajetória é direcionada ao desenvolvimento Backend, com foco na construção de aplicações, 
    desenvolvimento de APIs e soluções que conectam tecnologia às necessidades reais.
    `,
    en: `
    With a degree in Systems Analysis and Development and a B.Sc. in Computer Science underway at FIAP, 
    I focus on Backend Engineering—building resilient applications, developing APIs, and delivering solutions 
    aligned with real-world requirements.
`,
},
{
    pt: `
    Nos projetos que desenvolvo, busco ir além de fazer o código funcionar: procuro compreender o problema, 
    estruturar soluções, implementar regras de negócio e tomar decisões técnicas que contribuam para sistemas 
    organizados e confiáveis.
`,
    en: `
    My development mindset goes beyond writing functional code: I prioritize problem discovery, clean system 
    design, accurate business logic implementation, and intentional architectural choices that ensure long-term 
    organization and reliability.
`,
},
{
    pt: `
    Tenho interesse em aprofundar meus conhecimentos em programação, orientação a objetos, bancos de dados e 
    arquitetura de software. Quero construir minha carreira ao lado de profissionais experientes, contribuindo 
    com a equipe enquanto evoluo como desenvolvedor.
`,
    en: `
    Driven by continuous improvement in core programming, OOP, database modeling, and software architecture, 
    I am looking to contribute to collaborative engineering teams where I can deliver impactful code and learn 
    from seasoned professionals.
`,
},
  ] as Bi[]


const facts=[
{ 
    k: { pt: "Foco", en: "Focus" }, 
    v: { pt: "Backend Development", en: "Backend Development" } 
},
{ 
    k: { pt: "Linguagem", en: "Language" }, 
    v: { pt: "Java", en: "Java" } 
},
{ 
    k: { pt: "Ecossistema", en: "Ecosystem" }, 
    v: { pt: "Spring Boot", en: "Spring Boot" } 
},
{ 
    k: { pt: "Caminho", en: "Direction" }, 
    v: { pt: "Engenharia → Arquitetura de Software", en: "Engineering → Software Architecture" } 
},
]
export const about_content = {
  paragraphs,
  facts
}