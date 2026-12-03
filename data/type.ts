export type Bi = { pt: string; en: string }
export type Status = "done" | "wip" | "planned" | "improve"

export type ArchNode = { name: string; note: Bi }
export type ArchLayer = { title: Bi; nodes: ArchNode[] }

export type Project = {
  id: string
  name: string
  kind: "personal" | "academic" | "professional"
  status: Status
  statusNote?: Bi
  tagline: Bi
  repo?: string
  problem: Bi
  solution: Bi
  how: Bi[]
  role: Bi
  stack: string[]
  architecture: ArchLayer[]
  decisions: { what: Bi; why: Bi }[]
  features: { text: Bi; status: Status }[]
  challenges?: Bi[] // preencher com experiências reais (ver README de edição)
  improvements: Bi[]
}

export type Compact = {
  name: string
  kind: "personal" | "academic" | "professional"
  blurb: Bi
  stack: string[]
  repo: string
}
