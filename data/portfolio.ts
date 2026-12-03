// Conteúdo do portfólio (PT/EN). Tudo aqui deve poder ser confirmado no código
// dos repositórios ou foi informado pelo próprio Gabriel. Nada de números inventados.

import { about_content } from "./Journey/about";
import { education_content } from "./Journey/education";
import { experience_content } from "./Journey/experience";
import { ayra } from "./Projects/ayra";
import { complementary_content } from "./Projects/complementary";
import { miseflow } from "./Projects/miseFlow";
import { sovrano } from "./Projects/sovrano";
import { stack_content } from "./stack";
import { Bi, Project } from "./type";
import { ui_content } from "./ui";
export const ui = ui_content

/* ------------------------------------------------------------------ */
/* Sobre, experiência, formação                                        */
/* ------------------------------------------------------------------ */

export const about = about_content

export const experience = experience_content

export const education = education_content

/* ------------------------------------------------------------------ */
/* Tecnologias (sem indicadores de proficiência)                       */
/* ------------------------------------------------------------------ */

export const stack = stack_content

/* ------------------------------------------------------------------ */
/* Projetos                                                            */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  sovrano,
  ayra,
  miseflow,
]

export type Compact = {
  name: string
  kind: "personal" | "academic" | "professional"
  blurb: Bi
  stack: string[]
  repo: string
}

export const complementary: Compact[] = complementary_content
