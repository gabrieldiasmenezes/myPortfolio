import { Bi } from "../type"

const note={
    pt: `
        Atuação na prospecção e no enriquecimento da base de dados empresarial, com foco na identificação, 
        pesquisa e validação de informações que apoiam as atividades da equipe comercial.
    `,
    en: `
        Executed B2B lead prospecting and corporate database enrichment, ensuring data accuracy through 
        systematic research, validation, and structuring of business records to drive sales team efficiency.
    `,
}

const items= [
    {
      pt: `Prospecção e enriquecimento da base empresarial, com pesquisa e validação de informações estratégicas.`,
      en: `Prospecting and enrichment of the business database through research and validation of strategic information.`
    },
    {
      pt: `
        Desenvolvimento de automação em Python integrada a APIs para consulta de dados cadastrais, reduzindo meses de 
        pesquisa manual e custos com ferramentas de IA.
        `,
      en: `
        Developed Python automation integrated with APIs to retrieve company data, reducing months of manual research 
        and AI tool costs.
        `
    },
    {
      pt: `
        Desenvolvimento de ferramenta com Serper API que automatizou a pesquisa de 2.000 empresas em 7 minutos, com 
        potencial de redução superior a 99% no tempo de execução em comparação à pesquisa manual.
      `,
      en: `
        Developed a Serper API tool that automated searches for 2,000 companies in 7 minutes, with the potential to 
        reduce execution time by over 99% compared to manual research.
        `
    },
    {
      pt: `Solução apresentada à equipe e incorporada ao processo operacional da empresa.`,
      en: `Solution presented to the team and adopted into the company's operational workflow.`
    },
    {
      pt: `Reconhecido pela rápida aprendizagem, adaptação a sistemas e autonomia na execução de processos.`,
      en: `Recognized by management for rapid learning, adaptability to systems, and autonomy in process execution.`
    }
] as Bi[]


export const experience_content = {
  company: `Sales Impact`,
  role: { pt: `Jovem Aprendiz de Pré-Vendas`, en: `Pre-Sales Apprentice` },
  period: { pt: `Atual`, en: `Current` },
  note,
  items
}