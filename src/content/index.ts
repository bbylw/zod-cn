import type { Group } from "./kit";
import { startSections } from "./start";
import { updateSections } from "./updates";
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
  {
    id: "start",
    label: "导读",
    desc: "五分钟了解 Zod：定义 schema、解析数据、处理错误、推断类型，以及 4.5 / 4.6 的编译与布尔快检。",
    sections: startSections,
  },
  {
    id: "updates",
    label: "4.6 更新",
    desc: "跟随上游发布节奏：Zod 4.6 系列的新能力、性能变化与升级注意事项。",
    sections: updateSections,
  },
  {
    id: "scalars",
    label: "基础类型",
    desc: "原始类型、数字、整数、BigInt、布尔与日期。",
    sections: scalarSections,
  },
  {
    id: "strings",
    label: "字符串",
    desc: "字符串约束、内建格式校验器（含 IBAN 与货币代码），以及模板字面量。",
    sections: stringSections,
  },
  {
    id: "enums",
    label: "文字量与枚举",
    desc: "精确字面量、枚举、字符串布尔。",
    sections: enumSections,
  },
  {
    id: "modifiers",
    label: "可选与未知",
    desc: "可选、严格可选、可空，以及 any / unknown / never 等特殊类型。",
    sections: modifierSections,
  },
  {
    id: "structures",
    label: "结构与集合",
    desc: "对象、递归、数组、元组、记录、Map / Set 与文件。",
    sections: structureSections,
  },
  {
    id: "unions",
    label: "联合与交叉",
    desc: "联合、异或、可辨识联合与交叉类型。",
    sections: unionSections,
  },
  {
    id: "flow",
    label: "校验与变换",
    desc: "细化、转换、管道、编解码、默认值与兜底。",
    sections: flowSections,
  },
  {
    id: "extras",
    label: "实例与进阶",
    desc: "实例与属性校验、外部解析器、JSON Schema 导入、Zod Mini、品牌类型等。",
    sections: extraSections,
  },
];

export const ALL_SECTION_IDS: string[] = GROUPS.flatMap((g) =>
  g.sections.map((s) => s.id),
);
