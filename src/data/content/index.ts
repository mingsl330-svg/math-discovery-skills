/** 知识点教学内容注册表：knowledgeId → UnitContent */
import type { UnitContent } from "@/types/content";
import { functionalGroupContent } from "./functional-group-recognition";
import { electronegativityContent } from "./electronegativity";
import { nucleophileElectrophileContent } from "./nucleophile-electrophile";
import { curvedArrowsContent } from "./curved-arrows";
import { carbonylContent } from "./carbonyl-nucleophilic-addition";
import { alkeneContent } from "./alkene-electrophilic-addition";
import { acidBaseContent } from "./acid-base-pka";
import { sn1sn2Content } from "./sn1-sn2";

export const UNIT_CONTENT: Record<string, UnitContent> = {
  "functional-group-recognition": functionalGroupContent,
  electronegativity: electronegativityContent,
  "nucleophile-electrophile": nucleophileElectrophileContent,
  "curved-arrows": curvedArrowsContent,
  "carbonyl-nucleophilic-addition": carbonylContent,
  "alkene-electrophilic-addition": alkeneContent,
  "acid-base-pka": acidBaseContent,
  "sn1-sn2": sn1sn2Content,
};

export function getUnitContent(knowledgeId: string): UnitContent | undefined {
  return UNIT_CONTENT[knowledgeId];
}
