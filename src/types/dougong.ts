/**
 * 斗拱系统类型定义
 * DouGong System Type Definitions
 */

// 斗拱类型枚举
export enum DougongType {
  FIVE_PUZUO = 'five_puzuo',      // 五铺作斗拱
  SEVEN_PUZUO = 'seven_puzuo',    // 七铺作斗拱
  NINE_PUZUO = 'nine_puzuo',      // 九铺作斗拱
  TANG_STYLE = 'tang_style',      // 唐式斗拱（简洁有力）
  SONG_STYLE = 'song_style',      // 宋式斗拱（精美复杂）
  YUAN_STYLE = 'yuan_style',      // 元式斗拱
  MING_QING = 'ming_qing',        // 明清斗拱（装饰性强）
}

// 斗拱构件类型
export enum DougongComponentType {
  DOU = 'dou',                    // 斗（底座）
  GONG = 'gong',                  // 拱（横向）
  QIAO = 'qiao',                  // 翘（纵向）
  ANG = 'ang',                    // 昂（斜向）
  SHUAI = 'shuai',                // 耍头
  TUOFU = 'tuofu',                // 扶壁栱
}

// 单个斗拱构件信息
export interface DougongComponent {
  id: string;
  name: string;
  type: DougongComponentType;
  description: string;
  position: number; // 从上到下的层级
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
}

// 力学分析信息
export interface MechanicsInfo {
  loadPath: string[];             // 载荷传递路径
  stability: string;              // 稳定性分析
  loadBearing: string;            // 承载能力
  earthquakeResistance: string;   // 抗震性能
  keyStructuralFeatures: string[]; // 关键结构特点
}

// 斗拱历史信息
export interface DougongHistory {
  origin: string;                 // 起源
  evolution: string;              // 演变过程
  representative: string[];       // 代表性建筑
  culturalSignificance: string;   // 文化意义
}

// 斗拱信息
export interface DougongInfo {
  id: string;
  name: string;
  dynasty: string;                // 朝代
  type: DougongType;
  description: string;
  location: string;               // 典型应用建筑
  components: DougongComponent[]; // 组成构件
  mechanics: MechanicsInfo;       // 力学分析
  mortiseTenon: {
    hasMortiseTenon: boolean;
    types: string[];              // 使用的榫卯类型
    description: string;
  };
  history: DougongHistory;        // 历史文化
  images: string[];               // 图片引用
  tags: string[];                 // 标签
  createdAt?: string;
  updatedAt?: string;
}

// 可视化配置
export interface DougongVisualizationConfig {
  showComponents: boolean;        // 显示构件标注
  showForceVectors: boolean;      // 显示力向量
  showLoadPath: boolean;          // 显示载荷路径
  explodeView: boolean;           // 爆炸视图
  animationSpeed: number;         // 动画速度
}

// 交互状态
export interface DougongInteractionState {
  selectedComponent: string | null;
  hovering: boolean;
  rotating: boolean;
  zooming: boolean;
}
