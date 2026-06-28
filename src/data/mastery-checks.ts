/**
 * 掌握确认 + 诊断 + 补救（PRD 第 9 节）—— 产品的第二根脊柱
 * ============================================================
 * 不评分、不排名。五层确认（识别/解释/操作/预测/迁移）；每条诊断规则把
 * "错误现象 → 概念缺口 → 该回到哪个模块"连起来，做到"发现没理解的部分并补救"。
 * remediation 取值是知识点的 slug（见 knowledge-units.ts）。
 */
import type { MasteryCheck } from "@/types/knowledge";

export const MASTERY_CHECKS: Record<string, MasteryCheck[]> = {
  // ============ 官能团识别 ============
  "functional-group-recognition": [
    {
      id: "fg-l1",
      knowledgeId: "functional-group-recognition",
      level: "识别",
      type: "click-target",
      prompt: "在给定分子中，点出所有官能团（杂原子、双键、极性键所在处）。",
      diagnosisRules: [
        { condition: "把普通的 C–C / C–H 也圈成官能团", message: "碳骨架大多是'看客'。官能团总伴随杂原子、π 键或明显极性。", remediation: "functional-groups" },
      ],
    },
    {
      id: "fg-l2",
      knowledgeId: "functional-group-recognition",
      level: "解释",
      type: "explain",
      prompt: "为什么决定反应行为的是官能团，而不是整条碳链？",
      diagnosisRules: [
        { condition: "说不清'同类分子行为相似'与官能团的关系", message: "同类分子行为相似，正因为它们共享同一个活性局部——官能团。", remediation: "functional-groups" },
      ],
    },
    {
      id: "fg-l3",
      knowledgeId: "functional-group-recognition",
      level: "操作",
      type: "predict",
      prompt: "对每个标出的官能团，判断它更可能富电子还是缺电子。",
      diagnosisRules: [
        { condition: "无法判断富/缺电子", message: "看它有没有孤对/π（富电子），或有没有极性的 δ+ 端（缺电子）。", remediation: "electronegativity" },
      ],
    },
    {
      id: "fg-l4",
      knowledgeId: "functional-group-recognition",
      level: "预测",
      type: "predict",
      prompt: "根据官能团是富电子还是缺电子，预判它会去进攻别人，还是被进攻。",
      diagnosisRules: [
        { condition: "把富电子的官能团判成'被进攻'", message: "富电子 → 亲核（去进攻）；缺电子 → 亲电（被进攻）。", remediation: "nucleophile-electrophile" },
      ],
    },
    {
      id: "fg-l5",
      knowledgeId: "functional-group-recognition",
      level: "迁移",
      type: "transfer",
      prompt: "给一个陌生分子，独立扫描出全部官能团并各预判一句反应角色。",
      diagnosisRules: [
        { condition: "只会在见过的分子上识别", message: "目标是把'扫描+预判'用到任何分子上，而不是记住某几个分子。", remediation: "functional-groups" },
      ],
    },
  ],

  // ============ 电负性与极性键 ============
  electronegativity: [
    {
      id: "en-l1",
      knowledgeId: "electronegativity",
      level: "识别",
      type: "click-target",
      prompt: "在 C–O、C–Cl、C–C、C–H 中，点出有明显极性的键。",
      diagnosisRules: [
        { condition: "把 C–H 也选成强极性", message: "C(2.5) 与 H(2.1) 很接近，C–H 几乎无极性。", remediation: "electronegativity" },
      ],
    },
    {
      id: "en-l2",
      knowledgeId: "electronegativity",
      level: "解释",
      type: "explain",
      prompt: "解释为什么 C=O 的碳带部分正电。",
      diagnosisRules: [
        { condition: "只说'碳带正电'没说电负性", message: "根源是氧电负性更大、把电子拉过去——要说出因果。", remediation: "electronegativity" },
      ],
    },
    {
      id: "en-l3",
      knowledgeId: "electronegativity",
      level: "操作",
      type: "predict",
      prompt: "在 C–Cl 上标出 δ+ 与 δ−。",
      diagnosisRules: [
        { condition: "δ 方向标反", message: "电负性大的氯是 δ−，碳是 δ+。", remediation: "electronegativity" },
      ],
    },
    {
      id: "en-l4",
      knowledgeId: "electronegativity",
      level: "预测",
      type: "predict",
      prompt: "判断 C–Mg 键里碳是 δ+ 还是 δ−，并说明它能当什么角色。",
      diagnosisRules: [
        { condition: "默认碳总是 δ+", message: "碳(2.5) 比镁(1.3) 电负性大 → 碳是 δ−，反而能当亲核试剂。", remediation: "electronegativity" },
      ],
    },
    {
      id: "en-l5",
      knowledgeId: "electronegativity",
      level: "迁移",
      type: "transfer",
      prompt: "用电负性解释：为什么三氯乙酸比乙酸酸性强得多？",
      diagnosisRules: [
        { condition: "说不出诱导效应/共轭碱稳定", message: "Cl 沿 σ 键把负电荷拉走一点，稳定了共轭碱 → 酸性更强。", remediation: "acid-base-pka" },
      ],
    },
  ],

  // ============ 亲核 / 亲电 ============
  "nucleophile-electrophile": [
    {
      id: "ne-l1",
      knowledgeId: "nucleophile-electrophile",
      level: "识别",
      type: "click-target",
      prompt: "在一组试剂中点出亲核试剂（带负电/孤对/π 的）。",
      diagnosisRules: [
        { condition: "把缺电子物种当亲核试剂", message: "亲核=富电子（给电子）；缺电子的是亲电试剂。", remediation: "nucleophile-electrophile" },
      ],
    },
    {
      id: "ne-l2",
      knowledgeId: "nucleophile-electrophile",
      level: "解释",
      type: "explain",
      prompt: "为什么'富电子'总是去找'缺电子'？",
      diagnosisRules: [
        { condition: "只会背结论说不出理由", message: "电子从能量高、电子多处流向缺电子处，体系能量降低 → 反应有利。", remediation: "nucleophile-electrophile" },
      ],
    },
    {
      id: "ne-l3",
      knowledgeId: "nucleophile-electrophile",
      level: "操作",
      type: "predict",
      prompt: "对 OH⁻ + CH₃Br，指出谁亲核、谁亲电、亲电位点在哪。",
      diagnosisRules: [
        { condition: "找错亲电位点", message: "亲电位点是 δ+ 的碳（连着 Br 那个），不是 Br。", remediation: "nucleophile-electrophile" },
      ],
    },
    {
      id: "ne-l4",
      knowledgeId: "nucleophile-electrophile",
      level: "预测",
      type: "predict",
      prompt: "NH₃ + BH₃ 中，电子会从哪流向哪？",
      diagnosisRules: [
        { condition: "方向判反", message: "N 有孤对（亲核）→ B 有空轨道（亲电）。", remediation: "nucleophile-electrophile" },
      ],
    },
    {
      id: "ne-l5",
      knowledgeId: "nucleophile-electrophile",
      level: "迁移",
      type: "transfer",
      prompt: "用 HOMO/LUMO 解释：为什么有的亲核-亲电搭配反应特别好？",
      diagnosisRules: [
        { condition: "不知道 HOMO/LUMO 能量匹配", message: "亲核 HOMO 高、亲电 LUMO 低且二者接近、能重叠 → 反应好。", remediation: "nucleophile-electrophile" },
      ],
    },
  ],

  // ============ 弯曲箭头 ============
  "curved-arrows": [
    {
      id: "ca-l1",
      knowledgeId: "curved-arrows",
      level: "识别",
      type: "click-target",
      prompt: "在一张机理图里，区分直箭头（反应路径）与弯箭头（电子流动）。",
      diagnosisRules: [
        { condition: "混淆两种箭头", message: "直箭头表示反应路径，弯箭头表示一对电子的移动。", remediation: "curved-arrows" },
      ],
    },
    {
      id: "ca-l2",
      knowledgeId: "curved-arrows",
      level: "解释",
      type: "explain",
      prompt: "弯箭头的起点和终点各代表什么？",
      diagnosisRules: [
        { condition: "说起点是'原子'", message: "起点是电子来源（孤对/键/负电），不是原子本身。", remediation: "curved-arrows" },
      ],
    },
    {
      id: "ca-l3",
      knowledgeId: "curved-arrows",
      level: "操作",
      type: "drag-arrow",
      prompt: "画出 Cl⁻ 进攻 H⁺ 的箭头。",
      diagnosisRules: [
        { condition: "箭头从 H⁺（正电）出发", message: "电子绝不从正电中心出发；应从 Cl⁻ 的孤对出发指向 H。", remediation: "curved-arrows" },
      ],
    },
    {
      id: "ca-l4",
      knowledgeId: "curved-arrows",
      level: "预测",
      type: "predict",
      prompt: "判断：一根箭头让某原子超过 8 电子时，必须同时发生什么？",
      diagnosisRules: [
        { condition: "让碳出现 5 根键", message: "必须有第二根箭头让一对旧电子让位，守住八隅体。", remediation: "curved-arrows" },
      ],
    },
    {
      id: "ca-l5",
      knowledgeId: "curved-arrows",
      level: "迁移",
      type: "transfer",
      prompt: "解释羰基加成第一步为何必须画两根箭头。",
      diagnosisRules: [
        { condition: "只画进攻箭头", message: "碳不能 5 根键 → π 电子必须退给氧，这第二根是守恒逼出来的。", remediation: "curved-arrows" },
      ],
    },
  ],

  // ============ 羰基亲核加成 ============
  "carbonyl-nucleophilic-addition": [
    {
      id: "carbonyl-l1-identify",
      knowledgeId: "carbonyl-nucleophilic-addition",
      level: "识别",
      type: "click-target",
      prompt: "请在分子中点出羰基（C=O）。",
      diagnosisRules: [
        { condition: "点到了 C–C 或 C–H 等普通键", message: "你还没稳定认出 C=O——它是这一切的起点。", remediation: "functional-groups" },
        { condition: "只点了氧、漏掉碳", message: "羰基是 C 和 O 一起，反应中心是那个碳，别只看氧。", remediation: "functional-groups" },
      ],
    },
    {
      id: "carbonyl-l2-explain",
      knowledgeId: "carbonyl-nucleophilic-addition",
      level: "解释",
      type: "explain",
      prompt: "为什么羰基碳容易被亲核试剂进攻？用'因为…所以…'说出逻辑链。",
      diagnosisRules: [
        { condition: "答案里没有提到电负性 / 极性", message: "你说了'碳带正电'，但没说为什么。根源在氧抢电子——回去把因果补上。", remediation: "electronegativity" },
        { condition: "说不清'缺电子→被富电子进攻'的对应关系", message: "缺电子的地方为什么会被进攻？这正是亲核/亲电的核心。", remediation: "nucleophile-electrophile" },
      ],
    },
    {
      id: "carbonyl-l3-operate",
      knowledgeId: "carbonyl-nucleophilic-addition",
      level: "操作",
      type: "drag-arrow",
      prompt: "画出第一步的电子箭头：亲核试剂进攻 + C=O 的 π 电子去向。",
      diagnosisRules: [
        { condition: "箭头从羰基碳（正电中心）出发", message: "箭头只能从'电子'出发，绝不从正电中心冒出来。", remediation: "curved-arrows" },
        { condition: "只画了进攻箭头，漏了 π 电子退向氧", message: "碳不能有 5 根键——别忘了让 π 电子退给氧。", remediation: "curved-arrows" },
      ],
    },
    {
      id: "carbonyl-l4-predict",
      knowledgeId: "carbonyl-nucleophilic-addition",
      level: "预测",
      type: "predict",
      prompt: "醛 + CN⁻，加成后 CN 会连到哪个原子？最终长出什么官能团？",
      diagnosisRules: [
        { condition: "把 CN 接到了氧上", message: "进攻的是缺电子的碳，不是氧。回到机理那一步重推一遍。", remediation: "carbonyl-nucleophilic-addition" },
      ],
    },
    {
      id: "carbonyl-l5-transfer",
      knowledgeId: "carbonyl-nucleophilic-addition",
      level: "迁移",
      type: "transfer",
      prompt: "把 CN⁻ 换成 R–MgBr 或 H⁻，还会发生类似进攻吗？为什么？",
      diagnosisRules: [
        { condition: "回答'不知道 / 这是另一个反应要单独记'", message: "若新试剂也富电子、碳也还缺电子，模型就不变。过不了这关，说明还在'背'而不是'懂'。", remediation: "nucleophile-electrophile" },
      ],
    },
  ],

  // ============ 烯烃亲电加成 ============
  "alkene-electrophilic-addition": [
    {
      id: "alkene-l1",
      knowledgeId: "alkene-electrophilic-addition",
      level: "识别",
      type: "click-target",
      prompt: "点出分子中的碳碳双键 C=C。",
      diagnosisRules: [
        { condition: "把 C=O 当成 C=C", message: "注意区分：C=C 两端都是碳；C=O 一端是氧，行为正相反。", remediation: "functional-groups" },
      ],
    },
    {
      id: "alkene-l2",
      knowledgeId: "alkene-electrophilic-addition",
      level: "解释",
      type: "explain",
      prompt: "为什么烯烃在反应里是'进攻方'（亲核试剂），而羰基的碳是'被进攻方'？",
      diagnosisRules: [
        { condition: "认为烯烃也有缺电子碳被进攻", message: "C=C 不极化，π 是暴露的富电子 → 烯烃是亲核试剂，方向和羰基相反。", remediation: "nucleophile-electrophile" },
      ],
    },
    {
      id: "alkene-l3",
      knowledgeId: "alkene-electrophilic-addition",
      level: "操作",
      type: "drag-arrow",
      prompt: "画出烯烃 + H–Br 第一步：π 进攻 H，生成碳正离子。",
      diagnosisRules: [
        { condition: "让 Br 先加上去", message: "第一步是富电子的 π 进攻 δ+ 的 H；Br⁻ 之后才补碳正离子。", remediation: "curved-arrows" },
      ],
    },
    {
      id: "alkene-l4",
      knowledgeId: "alkene-electrophilic-addition",
      level: "预测",
      type: "predict",
      prompt: "丙烯 + HBr，Br 最终接在哪个碳上？",
      diagnosisRules: [
        { condition: "凭'马氏口诀'作答但说不出理由", message: "别背口诀——比较两种碳正离子谁更稳定，反应走更稳定的那条。", remediation: "alkene-electrophilic-addition" },
      ],
    },
    {
      id: "alkene-l5",
      knowledgeId: "alkene-electrophilic-addition",
      level: "迁移",
      type: "transfer",
      prompt: "用碳正离子稳定性解释马氏规则的方向，并预测一个新烯烃的加成产物。",
      diagnosisRules: [
        { condition: "离开口诀就不会判断", message: "抓住'生成更稳定碳正离子'这条，任何不对称烯烃都能推。", remediation: "alkene-electrophilic-addition" },
      ],
    },
  ],

  // ============ 酸碱与 pKa ============
  "acid-base-pka": [
    {
      id: "pka-l1",
      knowledgeId: "acid-base-pka",
      level: "识别",
      type: "click-target",
      prompt: "在乙酸分子中，点出会以 H⁺ 形式离去的那个氢。",
      diagnosisRules: [
        { condition: "点了甲基上的 C–H", message: "酸性氢是 O–H 上的；C–H 几乎不电离。", remediation: "acid-base-pka" },
      ],
    },
    {
      id: "pka-l2",
      knowledgeId: "acid-base-pka",
      level: "解释",
      type: "explain",
      prompt: "为什么乙酸比乙醇酸性强？",
      diagnosisRules: [
        { condition: "只比较 O–H 键、不看共轭碱", message: "酸性由'失去 H 后'的共轭碱稳定性决定：乙酸根负电离域到两个氧，更稳定。", remediation: "acid-base-pka" },
      ],
    },
    {
      id: "pka-l3",
      knowledgeId: "acid-base-pka",
      level: "操作",
      type: "drag-arrow",
      prompt: "画出碱用孤对夺取酸上质子的箭头（质子转移）。",
      diagnosisRules: [
        { condition: "箭头从 H 出发", message: "箭头从碱的孤对出发指向 H；原 A–H 电子退给 A。", remediation: "curved-arrows" },
      ],
    },
    {
      id: "pka-l4",
      knowledgeId: "acid-base-pka",
      level: "预测",
      type: "predict",
      prompt: "不查表，给 乙醇/水/乙酸/苯酚 按酸性排序。",
      diagnosisRules: [
        { condition: "顺序与共轭碱稳定性不一致", message: "比共轭碱稳定性：乙酸根>苯氧根>氢氧根≈乙氧根，酸性同序。", remediation: "acid-base-pka" },
      ],
    },
    {
      id: "pka-l5",
      knowledgeId: "acid-base-pka",
      level: "迁移",
      type: "transfer",
      prompt: "为什么乙炔 C–H 比烷烃 C–H 酸得多？用共轭碱稳定性解释。",
      diagnosisRules: [
        { condition: "想不到杂化的影响", message: "负电荷待在 sp 杂化碳上比 sp³ 上更稳定（s 成分高、更靠近核）。", remediation: "acid-base-pka" },
      ],
    },
  ],

  // ============ SN1 / SN2 ============
  "sn1-sn2": [
    {
      id: "sn-l1",
      knowledgeId: "sn1-sn2",
      level: "识别",
      type: "click-target",
      prompt: "在卤代烃中，点出中心碳、离去基团，并判断它是几级碳。",
      diagnosisRules: [
        { condition: "数错中心碳上连的碳数", message: "看中心碳直接连了几个碳：1/2/3 个 = 一/二/三级。", remediation: "sn1-sn2" },
      ],
    },
    {
      id: "sn-l2",
      knowledgeId: "sn1-sn2",
      level: "解释",
      type: "explain",
      prompt: "为什么取代基越多，越不利 SN2、却越有利 SN1？",
      diagnosisRules: [
        { condition: "只记结论说不出两种相反影响", message: "取代基多 → 背面更挤（阻碍 SN2）+ 碳正离子更稳定（促进 SN1）。", remediation: "sn1-sn2" },
      ],
    },
    {
      id: "sn-l3",
      knowledgeId: "sn1-sn2",
      level: "操作",
      type: "drag-arrow",
      prompt: "画出 SN2：亲核试剂从背面进攻、离去基团同时离去。",
      diagnosisRules: [
        { condition: "从正面（离去基团同侧）进攻", message: "SN2 必须背面进攻，才能与 C–X 的 σ* 最大重叠、导致构型翻转。", remediation: "sn1-sn2" },
      ],
    },
    {
      id: "sn-l4",
      knowledgeId: "sn1-sn2",
      level: "预测",
      type: "predict",
      prompt: "用旋光纯底物做 SN2，产物构型会怎样？SN1 又如何？",
      diagnosisRules: [
        { condition: "认为 SN2 构型保持", message: "SN2 背面进攻 → 构型翻转；SN1 经平面碳正离子 → 外消旋。", remediation: "sn1-sn2" },
      ],
    },
    {
      id: "sn-l5",
      knowledgeId: "sn1-sn2",
      level: "迁移",
      type: "transfer",
      prompt: "判断 CH₃Br 与 (CH₃)₃C–Br 各自更倾向哪条机理，并说理由。",
      diagnosisRules: [
        { condition: "靠'一级走SN2/三级走SN1'死记", message: "用'位阻 vs 碳正离子稳定性'推：甲基不挤且碳正离子极不稳→SN2；三级很挤且碳正离子稳→SN1。", remediation: "sn1-sn2" },
      ],
    },
  ],
};

export function getMasteryChecks(knowledgeId: string): MasteryCheck[] {
  return MASTERY_CHECKS[knowledgeId] ?? [];
}
