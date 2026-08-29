import type { Group } from "./kit";
import { startSections } from "./start";
import { scalarSections } from "./scalars";
import { stringSections } from "./strings";
import { enumSections } from "./enums";
import { modifierSections } from "./modifiers";
import { structureSections } from "./structures";
import { unionSections } from "./unions";
import { flowSections } from "./flow";
import { extraSections } from "./extras";

export type { Group, Section } from "./kit";

export const GROUPS: Group[] = [
  { id: "start", label: "导读", sections: startSections },
  { id: "scalars", label: "基础类型", sections: scalarSections },
  { id: "strings", label: "字符串", sections: stringSections },
  { id: "enums", label: "文字量与枚举", sections: enumSections },
  { id: "modifiers", label: "可选与未知", sections: modifierSections },
  { id: "structures", label: "结构与集合", sections: structureSections },
  { id: "unions", label: "联合与交叉", sections: unionSections },
  { id: "flow", label: "校验与变换", sections: flowSections },
  { id: "extras", label: "实例与其他", sections: extraSections },
];

export const ALL_SECTION_IDS: string[] = GROUPS.flatMap((g) =>
  g.sections.map((s) => s.id),
);
