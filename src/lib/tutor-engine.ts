import type { ConceptId } from './learning-progress';

export interface TutorChoice {
  id: string;
  label: string;
}

export interface TutorChoiceStep {
  kind: 'choice';
  id: string;
  concept: ConceptId;
  eyebrow: string;
  prompt: string;
  choices: TutorChoice[];
  correctChoice: string;
  explain: string;
  hint: string;
  xp: number;
}

export interface TutorTextStep {
  kind: 'text';
  id: string;
  concept: ConceptId;
  eyebrow: string;
  prompt: string;
  placeholder: string;
  rubric: string;
  hints: string[];
  xp: number;
}

export type TutorStep = TutorChoiceStep | TutorTextStep;

export interface TutorEvaluation {
  correct: boolean;
  feedback: string;
  hint?: string;
}

export const TUTOR_STEPS: TutorStep[] = [
  {
    kind: 'choice',
    id: 'tutor-q1',
    concept: 'rise_thrust',
    eyebrow: '预测 · 1 / 4',
    prompt: '跨径与总重保持不变，把拱矢从 7.23 m 降到 6.50 m。拱脚水平推力 H 会怎样变化？',
    choices: [
      { id: 'larger', label: 'H 增大' },
      { id: 'smaller', label: 'H 减小' },
      { id: 'same', label: 'H 不变' },
      { id: 'unsure', label: '要看实际石块才能确定' },
    ],
    correctChoice: 'larger',
    explain: '等代模型中 H = qL²/(8f)。总重和跨径不变时，f 变小，分母变小，H 因而增大。拱更“坦”，桥台越需要抵抗向外推力。',
    hint: '先看公式 H/(qL) = L/(8f)：f 在分子还是分母？',
    xp: 20,
  },
  {
    kind: 'choice',
    id: 'tutor-q2',
    concept: 'mass_scaling',
    eyebrow: '诊断 · 2 / 4',
    prompt: '净跨、拱矢和质量分布不变，全桥质量增加 10%。模型中的 H、单侧 V 与拱脚合力 N 会怎样变化？',
    choices: [
      { id: 'all-tenth', label: 'H、V、N 都约增加 10%' },
      { id: 'only-v', label: '只有 V 增加，H 不变' },
      { id: 'hypotenuse', label: '都增加，但 N 的增幅更大' },
      { id: 'unchanged', label: '反力只由几何决定，不会改变' },
    ],
    correctChoice: 'all-tenth',
    explain: 'W = Mg，q = W/L。质量进入每一项荷载与反力的同一线性比例；N = √(H²+V²) 也随同一比例放大。几何决定力的“分配比例”，重量决定力的“量”。',
    hint: '质量只出现在 W 和 q 的哪里？如果 H、V 同乘一个倍数，N 会怎样？',
    xp: 20,
  },
  {
    kind: 'choice',
    id: 'tutor-q3',
    concept: 'model_limits',
    eyebrow: '辨界 · 3 / 4',
    prompt: '下面哪一句是这个等代三铰拱模型可以直接支持的结论？',
    choices: [
      { id: 'capacity', label: '赵州桥现在的最大承载力是 17.57 MN' },
      { id: 'trend', label: '在相同跨径与总重的均布等代下，拱越坦，水平推力越大' },
      { id: 'stress', label: '已经精确算出每一块拱石的应力峰值' },
      { id: 'seismic', label: '可以据此判断地震时一定安全' },
    ],
    correctChoice: 'trend',
    explain: '模型能解释自重与反力的量级和矢跨比的趋势；它没有模拟砌缝滑移、材料本构、温度、地震、洪水与桥台—地基相互作用。',
    hint: '注意模型没有包含哪些真实结构细节；再区分“反力趋势”与“安全鉴定”。',
    xp: 25,
  },
  {
    kind: 'text',
    id: 'tutor-q4',
    concept: 'rise_thrust',
    eyebrow: '迁移 · 4 / 4',
    prompt: '请用自己的话向同学解释：为什么把拱做得更坦，桥台受到的水平推力反而会增大？',
    placeholder: '试着把“拱矢 f”“水平推力 H”“分母”或“力臂/坡形”联系起来……',
    rubric: '回答需要同时出现“拱矢/坦/陡/f”和“水平推力/H”，并说明“增大/分母变小/反比”的关系。',
    hints: [
      '先说哪个量变小了：拱矢 f 变小。',
      '再看分母：H = qL²/(8f)，f 在分母，所以总重与跨径不变时 H 会怎样？',
      '把它说完整：拱变坦 → f 变小 → 分母 8f 变小 → 水平推力 H 增大。',
    ],
    xp: 30,
  },
];

export function evaluateChoice(step: TutorChoiceStep, choiceId: string): TutorEvaluation {
  if (choiceId === step.correctChoice) {
    return { correct: true, feedback: `判断正确。${step.explain}` };
  }
  const specific: Record<string, string> = {
    smaller: '你把“更坦”误解成了“更省力”。在总重与跨径固定时，f 减小会让水平推力增大。',
    same: '总重没有变，但力的方向分配由拱形控制；f 位于 H 的分母中。',
    unsure: '真实古桥当然更复杂，但当前模型故意只隔离一个变量：矢跨比如何改变反力。',
    'only-v': 'V = qL/2，确实随重量增加；但 H = qL²/(8f) 也含有同一个 q。',
    hypotenuse: 'H 与 V 都按同一比例放大，因此勾股合成 N 也按同一比例放大，不会额外放大。',
    unchanged: '几何决定力的比例，重量决定力的绝对量。质量增加时，所有反力分量同比例增长。',
    capacity: '17.57 MN 是水平推力 H，不是最大允许承载力；模型没有材料强度与破坏准则。',
    stress: '模型只求整体反力，不包含截面尺寸、砌石本构与接触状态，不能给出逐块应力。',
    seismic: '等代三铰静力模型没有地震动输入、延性、滑移或摇摆机制。',
  };
  return {
    correct: false,
    feedback: specific[choiceId] ?? '这个判断还没有抓住当前模型唯一变化的参数。',
    hint: step.hint,
  };
}

export function evaluateTransfer(text: string, step: TutorTextStep): TutorEvaluation {
  const normalized = text.trim().toLowerCase();
  if (normalized.length < 12) {
    return {
      correct: false,
      feedback: '再写具体一点：至少说明哪个几何量变小，以及它让水平推力怎样变化。',
      hint: step.hints[0],
    };
  }

  const mentionsGeometry = /(拱矢|矢高|更坦|变坦|坦拱|f值|rise)/i.test(normalized);
  const mentionsThrust = /(水平推力|推力|向外推|h值|h\s*(变大|增大|增加))/i.test(normalized);
  const mentionsRelation = /(分母|反比|越大|变大|增大|增加|变小|减小)/.test(normalized);
  const hasMisconception = /(坦.*推力.*(减小|变小|降低)|推力.*(与|和).*(拱矢|矢高).*无关)/.test(normalized);

  if (mentionsGeometry && mentionsThrust && mentionsRelation && !hasMisconception) {
    return {
      correct: true,
      feedback: '解释成立：拱变坦意味着 f 变小，而 f 位于 H = qL²/(8f) 的分母；跨径和总重不变时，水平推力 H 增大。你还说清了“几何分配力、重量决定量”。',
    };
  }

  if (hasMisconception) {
    return {
      correct: false,
      feedback: '你的表述把关系方向说反了。总重与跨径不变时，拱越坦，f 越小，H 反而越大。',
      hint: step.hints[1],
    };
  }

  if (mentionsGeometry || mentionsThrust) {
    return {
      correct: false,
      feedback: '已经提到关键量，但因果关系还不完整。请同时写出“拱矢 f 如何变化”以及“水平推力 H 如何变化”。',
      hint: step.hints[1],
    };
  }

  return {
    correct: false,
    feedback: '先用一句因果链回答：哪个量变小 → 公式中的哪一部分变化 → 哪个力怎样变化。',
    hint: step.hints[0],
  };
}
