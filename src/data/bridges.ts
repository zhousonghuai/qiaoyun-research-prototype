import { BridgeInfo } from '@/types/bridge';
import { validateBridgeData, safeGetBridgeData } from '@/lib/data-validation';

// 原始桥梁数据
const rawBridges: BridgeInfo[] = [
  {
    id: 'zhaozhou',
    name: '赵州桥',
    dynasty: '隋朝',
    year: '公元595-605年',
    location: '河北省赵县',
    description: '赵州桥，又名安济桥，是世界上现存最古老、跨度最大的单孔敞肩坦弧石拱桥。由隋代工匠李春设计建造，距今已有1400多年历史。其独特的敞肩拱结构，既减轻了桥身自重，又节省了材料，还能增加泄洪能力，充分体现了中国古代工匠的智慧。',
    structure: {
      type: 'arch',
      material: 'stone',
      length: 50.82,
      width: 9.6,
      height: 7.23,
      spanCount: 1,
      spanLength: 37.02,
      components: [
        {
          id: 'arch_main',
          name: '主拱',
          type: 'arch',
          description: '单孔圆弧拱，矢跨比为1:5，拱顶厚度小于拱脚，体现了合理的力学设计',
          material: '石灰岩',
          dimensions: {
            length: 37.02,
            height: 7.23,
          },
        },
        {
          id: 'small_arch_1',
          name: '小拱（东侧）',
          type: 'arch',
          description: '敞肩拱设计，减轻桥身重量，增加泄洪能力',
          material: '石灰岩',
          dimensions: {
            length: 3.8,
            height: 2.85,
          },
        },
        {
          id: 'small_arch_2',
          name: '小拱（西侧）',
          type: 'arch',
          description: '敞肩拱设计，减轻桥身重量，增加泄洪能力',
          material: '石灰岩',
          dimensions: {
            length: 2.85,
            height: 1.95,
          },
        },
        {
          id: 'foundation',
          name: '桥基',
          type: 'foundation',
          description: '采用五层石料砌筑的基础，深埋地下，承载力强',
          material: '石灰岩',
          dimensions: {
            height: 2.5,
          },
        },
      ],
    },
    mechanics: {
      // 量化字段仅为保持旧类型兼容而置空；唯一可引用的计算结果来自 verified-models.json。
      loadBearing: { maxLoad: 0, distributedLoad: 0, pointLoad: 0, safetyFactor: 0, forceFlow: [] },
      stress: { maxStress: 0, criticalPoints: [], stressFlow: [] },
      stability: {
        overallStability: 0,
        antiOverturning: 0,
        antiSliding: 0,
        settlement: 0,
        deformation: { maxDeflection: 0, deflectionPoints: [] },
      },
      materials: [],
    },
    mortiseTenon: {
      type: 'straight',
      description: '赵州桥作为石拱桥，主要采用石块堆砌和拱顶石嵌合技术。虽然传统木质榫卯在石桥中较少使用，但石构件之间的咬合与木榫卯原理相通，通过精密的石材切割和几何咬合实现结构稳定。',
      applications: [
        {
          location: '拱顶石',
          description: '主拱顶部关键石块，采用楔形设计，将两侧拱圈紧紧锁住',
          purpose: '将拱圈的压缩力转化为横向锁紧力，防止拱圈散开'
        },
        {
          location: '小拱与大拱连接',
          description: '四个小拱与大拱圈之间的石块交错咬合',
          purpose: '减轻大拱自重，分散荷载，增强整体稳定性'
        },
        {
          location: '桥墩分水尖',
          description: '桥墩迎水面采用的尖形石块嵌合',
          purpose: '减少水流冲击，保护桥墩基础'
        }
      ],
      features: [
        '拱顶石楔形锁紧，无需金属连接件',
        '石块几何咬合，类似木结构榫卯原理',
        '大小拱交错布局，形成稳固的拱圈系统',
        '28道拱圈并列，通过腰铁和榫石连接'
      ]
    },
    images: {
      main: '/bridges/zhaozhou.svg',
      structure: '/bridges/zhaozhou.svg',
    },
    features: [
      '世界首创敞肩拱结构',
      '跨度37.02米，千年前世界第一',
      '矢跨比仅1:5，拱形平坦',
      '28道独立拱圈并列砌筑',
      '历经千年，10次水灾、8次战火屹立不倒',
    ],
    culturalValue: '赵州桥是中国古代建筑的杰出代表，展现了隋代高超的建桥技术和力学智慧。其敞肩拱设计比欧洲早出现近800年，是世界桥梁史上的奇迹。',
    coldKnowledge: '赵州桥的拱圈由28道独立石拱圈并列砌筑而成——为什么是28道？对应天上的28星宿。每道拱圈都可以独立维修，这种"分条并列"的砌筑法是中国古代工匠的独创。拱圈之间用"腰铁"（一种铁质连接件）和榫石连接，既保证了整体性，又方便了维修。',
  },
  {
    id: 'lugou',
    name: '卢沟桥',
    dynasty: '金朝',
    year: '公元1189-1192年',
    location: '北京市丰台区',
    description: '卢沟桥，又名马可波罗桥，是北京地区现存最古老的石造联拱桥。全桥11孔，全长266.5米，桥身两侧石雕护栏各有140根望柱，柱头上雕刻石狮共501只，千姿百态，栩栩如生。1937年7月7日，"卢沟桥事变"在此爆发，揭开了全面抗日战争的序幕。',
    structure: {
      type: 'arch',
      material: 'stone',
      length: 266.5,
      width: 7.5,
      height: 10.6,
      spanCount: 11,
      spanLength: 21.5,
      components: [
        {
          id: 'arches',
          name: '十一孔联拱',
          type: 'arch',
          description: '十一孔连续拱结构，每孔跨度约21.5米',
          material: '花岗岩',
          dimensions: {
            length: 21.5,
            height: 10.6,
          },
        },
        {
          id: 'piers',
          name: '桥墩',
          type: 'pier',
          description: '十座船形桥墩，前端呈尖形以分水',
          material: '花岗岩',
          dimensions: {
            length: 8,
            width: 5,
            height: 10.6,
          },
        },
        {
          id: 'deck',
          name: '桥面',
          type: 'deck',
          description: '宽阔的桥面，可通行车马',
          material: '花岗岩',
          dimensions: {
            length: 266.5,
            width: 7.5,
          },
        },
        {
          id: 'railings',
          name: '护栏',
          type: 'railing',
          description: '精美石雕护栏，140根望柱，501只石狮',
          material: '汉白玉',
          dimensions: {
            height: 1.4,
          },
        },
      ],
    },
    mechanics: {
      // 量化字段仅为保持旧类型兼容而置空；唯一可引用的计算结果来自 verified-models.json。
      loadBearing: { maxLoad: 0, distributedLoad: 0, pointLoad: 0, safetyFactor: 0, forceFlow: [] },
      stress: { maxStress: 0, criticalPoints: [], stressFlow: [] },
      stability: {
        overallStability: 0,
        antiOverturning: 0,
        antiSliding: 0,
        settlement: 0,
        deformation: { maxDeflection: 0, deflectionPoints: [] },
      },
      materials: [],
    },
    mortiseTenon: {
      type: 'mixed',
      description: '卢沟桥作为多孔联拱石桥，采用了精密的石块咬合技术。11个拱圈通过拱顶石锁紧，桥墩采用分水尖设计，石构件之间通过几何形状互补实现稳定连接。石狮雕刻与栏杆连接也体现了精细的榫卯思想。',
      applications: [
        {
          location: '拱圈连接',
          description: '11个连续拱圈通过拱顶石相互锁紧',
          purpose: '形成连续的拱形结构，均匀传递荷载'
        },
        {
          location: '桥墩分水尖',
          description: '桥墩迎水面的尖形石块交错咬合',
          purpose: '分解水流冲击力，保护桥墩稳定性'
        },
        {
          location: '栏杆柱基',
          description: '石栏杆柱与桥面的榫槽嵌合',
          purpose: '固定栏杆位置，提供行人安全防护'
        }
      ],
      features: [
        '连续拱圈通过拱顶石相互锁紧',
        '桥墩分水尖采用梯形石块交错排列',
        '石栏杆立柱底部采用榫槽嵌入桥面',
        '石构件之间用石灰糯米浆填充加固'
      ]
    },
    images: {
      main: '/bridges/lugou.svg',
      structure: '/bridges/lugou.svg',
    },
    features: [
      '十一孔联拱结构，规模宏大',
      '501只石狮雕刻，千姿百态',
      '船形桥墩，有效分水减流',
      '北京地区现存最古老石桥',
      '七七事变发生地，历史见证',
    ],
    culturalValue: '卢沟桥是中国古代石拱桥的杰作，其精美的石雕艺术和坚固的结构设计充分展现了金代的工艺水平。作为抗日战争的重要历史见证，它承载着深厚的民族记忆。',
    coldKnowledge: '卢沟桥上的石狮子数不清——这是北京的一句老话！实际上，1962年文物部门仔细清点结果是501只（含华表上的）。但最神奇的是，这些狮子没有一只完全相同的，形态从蹲坐、俯卧到嬉戏、打闹，甚至还有背上驮着小狮子的母狮，堪称中国古代石雕的"狮子博物馆"。',
  },
  {
    id: 'luoyang',
    name: '洛阳桥',
    dynasty: '宋朝',
    year: '公元1053-1059年',
    location: '福建省泉州市',
    description: '洛阳桥，原名万安桥，是中国第一座跨海梁式石桥。由宋代名臣蔡襄主持建造，采用"筏型基础"和"种蛎固基法"，在桥梁工程史上具有开创性意义。全桥834米，47孔，展现了宋代高超的海洋工程技术。',
    structure: {
      type: 'beam',
      material: 'stone',
      length: 834,
      width: 7,
      height: 7.3,
      spanCount: 47,
      spanLength: 17.5,
      components: [
        {
          id: 'piers',
          name: '桥墩',
          type: 'pier',
          description: '船形桥墩，筏型基础，种蛎固基',
          material: '花岗岩',
          dimensions: {
            length: 12,
            width: 8,
            height: 7.3,
          },
        },
        {
          id: 'beams',
          name: '石梁',
          type: 'deck',
          description: '巨型石梁，单块重达数十吨',
          material: '花岗岩',
          dimensions: {
            length: 17.5,
            width: 0.9,
            height: 1.2,
          },
        },
        {
          id: 'foundation',
          name: '筏型基础',
          type: 'foundation',
          description: '抛石筑基，种植牡蛎加固',
          material: '花岗岩、牡蛎',
          dimensions: {
            height: 3,
          },
        },
      ],
    },
    mechanics: {
      // 量化字段仅为保持旧类型兼容而置空；唯一可引用的计算结果来自 verified-models.json。
      loadBearing: { maxLoad: 0, distributedLoad: 0, pointLoad: 0, safetyFactor: 0, forceFlow: [] },
      stress: { maxStress: 0, criticalPoints: [], stressFlow: [] },
      stability: {
        overallStability: 0,
        antiOverturning: 0,
        antiSliding: 0,
        settlement: 0,
        deformation: { maxDeflection: 0, deflectionPoints: [] },
      },
      materials: [],
    },
    mortiseTenon: {
      type: 'lap',
      description: '洛阳桥作为梁式石桥，主要采用石梁搭接技术。石梁两端搭在桥墩上，通过几何咬合和摩擦力实现稳定。筏型基础的石块之间也采用交错排列，形成稳固的桥墩结构。牡蛎附着进一步加固了石块连接。',
      applications: [
        {
          location: '石梁搭接',
          description: '石梁两端搭在桥墩顶部石块上',
          purpose: '通过重力摩擦和几何咬合传递荷载'
        },
        {
          location: '筏型基础',
          description: '多层石块交错排列构成筏型基础',
          purpose: '分散桥墩压力，防止地基沉降'
        },
        {
          location: '桥墩石块咬合',
          description: '桥墩石块之间采用错缝搭接',
          purpose: '增强桥墩整体性和抗侧推能力'
        }
      ],
      features: [
        '石梁搭接长度不少于梁长的四分之一',
        '筏型基础采用多层石块交错排列',
        '桥墩石块之间用石灰糯米浆填充',
        '牡蛎附着形成天然生物胶结加固'
      ]
    },
    images: {
      main: '/bridges/luoyang.svg',
      structure: '/bridges/luoyang.svg',
    },
    features: [
      '中国第一座跨海梁式石桥',
      '首创筏型基础技术',
      '发明种蛎固基法',
      '长834米，历时7年建成',
      '蔡襄亲自督建，书碑传世',
    ],
    culturalValue: '洛阳桥是中国古代海洋工程的里程碑，其筏型基础和种蛎固基法开创了跨海建桥的新纪元。这座桥充分体现了宋代工程技术的先进性和创新精神。',
    coldKnowledge: '洛阳桥用"种蛎固基法"来加固桥基——在海中抛石筑成基础后，让牡蛎（海蛎子）在石头上自然生长繁殖，牡蛎的壳会分泌一种胶质，将散落的石块牢牢粘合在一起，形成一座"生物混凝土"桥基。这种方法比现代化学灌浆技术早了近1000年，堪称中国古代"仿生工程"的典范。',
  },
  {
    id: 'anping',
    name: '安平桥',
    dynasty: '宋朝',
    year: '公元1138-1152年',
    location: '福建省晋江市',
    description: '安平桥，又名五里桥，是中国现存最长的古代石梁桥，全长2070米，享有"天下无桥长此桥"的美誉。由南宋僧人祖派主持建造，跨越安海湾，连接晋江和南安，是中国古代桥梁史上的杰作。',
    structure: {
      type: 'beam',
      material: 'stone',
      length: 2070,
      width: 3.8,
      height: 5.5,
      spanCount: 361,
      spanLength: 5.8,
      components: [
        {
          id: 'piers',
          name: '桥墩',
          type: 'pier',
          description: '361座桥墩，包括方形墩、船形墩、双头墩等多种形式',
          material: '花岗岩',
          dimensions: {
            length: 4,
            width: 3,
            height: 5.5,
          },
        },
        {
          id: 'beams',
          name: '石梁',
          type: 'deck',
          description: '每孔3-5根石梁并排，最长石梁达11米',
          material: '花岗岩',
          dimensions: {
            length: 11,
            width: 0.6,
            height: 0.8,
          },
        },
        {
          id: 'pavilions',
          name: '亭台',
          type: 'other',
          description: '桥上建有5座亭台，供行人休憩',
          material: '木材、花岗岩',
          dimensions: {
            length: 6,
            width: 6,
            height: 5,
          },
        },
        {
          id: 'water_gate',
          name: '水心亭',
          type: 'other',
          description: '桥中央的水心亭，标示桥的中央位置',
          material: '木材、花岗岩',
          dimensions: {
            height: 6,
          },
        },
      ],
    },
    mechanics: {
      // 量化字段仅为保持旧类型兼容而置空；唯一可引用的计算结果来自 verified-models.json。
      loadBearing: { maxLoad: 0, distributedLoad: 0, pointLoad: 0, safetyFactor: 0, forceFlow: [] },
      stress: { maxStress: 0, criticalPoints: [], stressFlow: [] },
      stability: {
        overallStability: 0,
        antiOverturning: 0,
        antiSliding: 0,
        settlement: 0,
        deformation: { maxDeflection: 0, deflectionPoints: [] },
      },
      materials: [],
    },
    mortiseTenon: {
      type: 'lap',
      description: '安平桥作为超长梁式石桥，采用大量的石梁搭接技术。361座桥墩形态各异，包括方形、船形等，石梁与桥墩之间通过搭接和咬合实现稳定。桥上的5座亭台采用了木石结合的榫卯结构，体现了传统建筑技艺。',
      applications: [
        {
          location: '石梁搭接',
          description: '石梁两端搭在桥墩顶部，搭接长度不小于梁长的1/4',
          purpose: '通过重力摩擦和几何咬合传递荷载'
        },
        {
          location: '桥墩石块咬合',
          description: '桥墩石块之间采用错缝搭接和石灰糯米浆填充',
          purpose: '增强桥墩整体性和抗侧推能力'
        },
        {
          location: '亭台木结构',
          description: '桥上亭台的柱梁采用传统木榫卯连接',
          purpose: '形成稳固的框架结构，承受风载和行人荷载'
        }
      ],
      features: [
        '石梁搭接长度不少于梁长的四分之一',
        '361座桥墩采用方形和船形等多种形式',
        '桥墩石块之间用石灰糯米浆填充加固',
        '亭台采用传统木榫卯结构，与石基础结合'
      ]
    },
    images: {
      main: '/bridges/anping.svg',
    },
    features: [
      '中国现存最长的古代石梁桥',
      '全长2070米，享有"天下无桥长此桥"美誉',
      '361座桥墩，结构变化丰富',
      '桥上建有5座亭台，方便行人休憩',
      '历经800余年，仍在使用',
    ],
    culturalValue: '安平桥是中国古代长桥建设的典范，其建造技术和工程规模在当时世界范围内都处于领先地位。这座桥不仅是交通要道，也是当地人民生活的重要组成部分，体现了中国古代"修桥铺路，积德行善"的传统文化理念。',
    coldKnowledge: '安平桥是中古世界最长的石桥——全长2255米，桥面由3000多块巨型花岗岩石板铺成，每块石板重达数吨。这些石板是从隔海相望的金门岛开采运来的！在没有现代机械的宋代，工匠们利用"潮汐法"——涨潮时用船运石，退潮时落石到位，巧妙地解决了巨石运输难题。',
  },
  {
    id: 'guangji',
    name: '广济桥',
    dynasty: '宋朝',
    year: '公元1171-1201年',
    location: '广东省潮州市',
    description: '广济桥，又名湘子桥，是世界上最早的启闭式桥梁，集拱桥、梁桥、浮桥于一体。桥中段由18只梭船连接而成，可开合以通航大型船只。桥上还有楼阁、亭台等建筑，被誉为"世界上最早的启闭式桥梁"。',
    structure: {
      type: 'combination',
      material: 'mixed',
      length: 518,
      width: 11,
      height: 12,
      spanCount: 21,
      spanLength: 24,
      components: [
        {
          id: 'arch_bridge',
          name: '东段拱桥',
          type: 'arch',
          description: '东段12孔拱桥，跨度较大',
          material: '花岗岩',
          dimensions: {
            length: 288,
            height: 12,
          },
        },
        {
          id: 'beam_bridge',
          name: '西段梁桥',
          type: 'beam',
          description: '西段8孔梁桥，跨度较小',
          material: '花岗岩',
          dimensions: {
            length: 200,
            height: 8,
          },
        },
        {
          id: 'floating_bridge',
          name: '浮桥',
          type: 'suspension',
          description: '中间18只梭船连接而成，可开合',
          material: '木材、金属',
          dimensions: {
            length: 100,
            width: 11,
          },
        },
        {
          id: 'pavilions',
          name: '桥上建筑',
          type: 'other',
          description: '24座亭台楼阁，风格各异',
          material: '木材、花岗岩',
          dimensions: {
            height: 8,
          },
        },
      ],
    },
    mechanics: {
      // 量化字段仅为保持旧类型兼容而置空；唯一可引用的计算结果来自 verified-models.json。
      loadBearing: { maxLoad: 0, distributedLoad: 0, pointLoad: 0, safetyFactor: 0, forceFlow: [] },
      stress: { maxStress: 0, criticalPoints: [], stressFlow: [] },
      stability: {
        overallStability: 0,
        antiOverturning: 0,
        antiSliding: 0,
        settlement: 0,
        deformation: { maxDeflection: 0, deflectionPoints: [] },
      },
      materials: [],
    },
    mortiseTenon: {
      type: 'mixed',
      description: '广济桥作为世界上最早的启闭式桥梁，采用了多种榫卯技术。东西两段石拱和石梁部分采用石块咬合，中段浮桥的18只梭船通过铁链连接。桥上楼阁和亭台采用传统木榫卯结构，实现了石、木、浮三桥合一的奇迹。',
      applications: [
        {
          location: '石拱连接',
          description: '东段石拱通过拱顶石相互锁紧',
          purpose: '形成连续拱形结构，传递荷载'
        },
        {
          location: '石梁搭接',
          description: '西段石梁两端搭在桥墩上',
          purpose: '通过重力摩擦和几何咬合传递荷载'
        },
        {
          location: '浮船连接',
          description: '18只梭船通过铁链和榫槽连接',
          purpose: '形成可开合的浮桥，适应通航需求'
        },
        {
          location: '楼阁木结构',
          description: '桥上楼阁的柱梁采用传统木榫卯',
          purpose: '形成稳固的框架结构，承载自重和活荷载'
        }
      ],
      features: [
        '东段石拱采用拱顶石锁紧技术',
        '西段石梁采用搭接技术',
        '中段浮船通过铁链和榫槽连接',
        '桥上楼阁采用传统木榫卯结构',
        '启闭机构采用铰链和滑轨系统'
      ]
    },
    images: {
      main: '/bridges/guangji.svg',
    },
    features: [
      '世界上最早的启闭式桥梁',
      '集拱桥、梁桥、浮桥于一体',
      '18只梭船可开合通航',
      '桥上24座亭台楼阁',
      '被誉为"十八梭船二十四洲"',
    ],
    culturalValue: '广济桥是中国古代桥梁技术的集大成者，其独特的启闭式设计体现了中国古代工程师的智慧和创新精神。这座桥不仅是交通工程，更是建筑艺术的杰作，展现了岭南文化的独特魅力。',
    coldKnowledge: '广济桥是世界上最早的"开关式"桥梁——桥中间有18艘木船组成的浮桥，白天合拢供人通行，夜晚开启让船只通过。这座桥也被称为"过河拆桥"的鼻祖：每天早晚各一次"拆桥"和"合桥"的仪式，持续了800多年，堪称中国古代的"升降桥"。',
  },
  {
    id: 'shiqikong',
    name: '十七孔桥',
    dynasty: '清朝',
    year: '公元1750年',
    location: '北京市海淀区颐和园',
    description: '十七孔桥是北京颐和园昆明湖上的长桥，全长150米，宽8米，由17个桥孔组成。桥栏望柱上雕刻着544只石狮子，形态各异，栩栩如生。它是清代园林桥梁的杰作，与昆明湖的山水景色融为一体。',
    structure: {
      type: 'arch',
      material: 'stone',
      length: 150,
      width: 8,
      height: 10,
      spanCount: 17,
      spanLength: 8,
      components: [
        {
          id: 'arches',
          name: '十七孔拱',
          type: 'arch',
          description: '17个拱孔，中心孔最大，两侧递减',
          material: '汉白玉、青石',
          dimensions: {
            length: 8,
            height: 10,
          },
        },
        {
          id: 'deck',
          name: '桥面',
          type: 'deck',
          description: '平缓的桥面，连接湖岸',
          material: '汉白玉',
          dimensions: {
            length: 150,
            width: 8,
          },
        },
        {
          id: 'railings',
          name: '石狮护栏',
          type: 'railing',
          description: '544只石狮子，形态各异',
          material: '汉白玉',
          dimensions: {
            height: 1.2,
          },
        },
        {
          id: 'gateway',
          name: '桥楼',
          type: 'other',
          description: '桥头的重檐亭阁',
          material: '木材、瓦片',
          dimensions: {
            height: 6,
          },
        },
      ],
    },
    mechanics: {
      // 量化字段仅为保持旧类型兼容而置空；唯一可引用的计算结果来自 verified-models.json。
      loadBearing: { maxLoad: 0, distributedLoad: 0, pointLoad: 0, safetyFactor: 0, forceFlow: [] },
      stress: { maxStress: 0, criticalPoints: [], stressFlow: [] },
      stability: {
        overallStability: 0,
        antiOverturning: 0,
        antiSliding: 0,
        settlement: 0,
        deformation: { maxDeflection: 0, deflectionPoints: [] },
      },
      materials: [],
    },
    mortiseTenon: {
      type: 'straight',
      description: '十七孔桥作为清代园林桥梁，采用精美的汉白玉石构件。17个拱圈通过拱顶石锁紧，石构件之间通过精密的几何咬合实现稳定。544只石狮子雕刻精美，与桥身的连接也体现了精细的榫卯思想。桥头重檐亭阁采用传统木榫卯结构。',
      applications: [
        {
          location: '拱圈连接',
          description: '17个拱圈通过拱顶石相互锁紧',
          purpose: '形成连续的拱形结构，传递荷载'
        },
        {
          location: '石狮栏杆',
          description: '石狮子与栏杆柱的榫槽嵌合',
          purpose: '固定栏杆位置，形成精美的护栏系统'
        },
        {
          location: '桥楼木结构',
          description: '桥头重檐亭阁的柱梁采用木榫卯',
          purpose: '形成稳固的框架结构，承载自重和装饰功能'
        }
      ],
      features: [
        '17个拱圈通过拱顶石相互锁紧',
        '汉白玉石构件之间采用精密几何咬合',
        '石狮子与栏杆柱采用榫槽连接',
        '桥头亭阁采用传统木榫卯结构',
        '整体雕刻精美，体现了皇家园林的华贵'
      ]
    },
    images: {
      main: '/bridges/shiqikong.svg',
    },
    features: [
      '清代园林桥梁杰作',
      '17个拱孔，设计精巧',
      '544只石狮子，形态各异',
      '汉白玉栏杆，洁白如玉',
      '与颐和园山水融为一体',
    ],
    culturalValue: '十七孔桥是中国园林桥梁的代表作品，其精美的石雕艺术和优雅的造型展现了清代园林艺术的高超水平。桥上的544只石狮子每只都各不相同，是中国石雕艺术的瑰宝。',
    coldKnowledge: '十七孔桥的"金光穿洞"奇观——每年冬至前后，夕阳西下时，落日的光线恰好穿过所有17个桥洞，在桥洞内壁形成一道金色的光带，宛如17颗明珠串联。这个现象并非巧合，而是古代工匠精确计算了冬至日太阳高度角和桥的方向角，堪称中国古代"建筑光学"的杰作。',
  },
  {
    id: 'feihong',
    name: '飞虹桥',
    dynasty: '宋朝',
    year: '公元1127年',
    location: '福建省寿宁县',
    description: '飞虹桥是中国古代木拱廊桥的杰出代表，采用独特的编梁木拱结构，不使用一根铁钉，完全依靠木材的榫卯结构连接。桥上建有廊屋，既保护木结构又为行人提供遮风避雨之所。',
    structure: {
      type: 'arch',
      material: 'wood',
      length: 82,
      width: 6,
      height: 9,
      spanCount: 1,
      spanLength: 35,
      components: [
        {
          id: 'timber_arch',
          name: '编梁木拱',
          type: 'arch',
          description: '三层编梁交叉结构，无铁钉连接',
          material: '杉木',
          dimensions: {
            length: 35,
            height: 9,
          },
        },
        {
          id: 'deck',
          name: '桥面',
          type: 'deck',
          description: '木制桥面，铺设木板',
          material: '松木',
          dimensions: {
            length: 82,
            width: 6,
          },
        },
        {
          id: 'corridor',
          name: '廊屋',
          type: 'other',
          description: '桥上廊屋，遮风避雨',
          material: '杉木、瓦片',
          dimensions: {
            length: 82,
            width: 6,
            height: 5,
          },
        },
        {
          id: 'abutments',
          name: '桥台',
          type: 'foundation',
          description: '石砌桥台，支撑木拱',
          material: '花岗岩',
          dimensions: {
            height: 4,
          },
        },
      ],
    },
    mechanics: {
      // 量化字段仅为保持旧类型兼容而置空；唯一可引用的计算结果来自 verified-models.json。
      loadBearing: { maxLoad: 0, distributedLoad: 0, pointLoad: 0, safetyFactor: 0, forceFlow: [] },
      stress: { maxStress: 0, criticalPoints: [], stressFlow: [] },
      stability: {
        overallStability: 0,
        antiOverturning: 0,
        antiSliding: 0,
        settlement: 0,
        deformation: { maxDeflection: 0, deflectionPoints: [] },
      },
      materials: [],
    },
    mortiseTenon: {
      type: 'mixed',
      description: '飞虹桥作为编梁木拱廊桥的典范，完全依靠榫卯结构连接，不使用一根铁钉。编梁木拱采用三层交叉结构，通过燕尾榫、直榫、搭接榫等多种榫卯技术组合，形成极其稳固的拱形结构。廊屋的柱梁也采用传统木榫卯连接。',
      applications: [
        {
          location: '编梁拱节点',
          description: '三层编梁交叉节点采用燕尾榫和贯通榫连接',
          purpose: '形成稳定的拱形结构，传递压缩力和拉力'
        },
        {
          location: '拱梁交接',
          description: '纵向拱梁与横向编梁采用斜榫连接',
          purpose: '增强整体刚度，分散节点应力'
        },
        {
          location: '廊屋框架',
          description: '廊屋的柱梁采用传统直榫和燕尾榫连接',
          purpose: '形成稳固的框架结构，支撑廊屋顶部'
        },
        {
          location: '桥台连接',
          description: '木拱与石砌桥台采用榫槽嵌合',
          purpose: '固定拱脚位置，传递拱圈推力'
        }
      ],
      features: [
        '完全依靠榫卯结构，无金属连接件',
        '三层编梁交叉，采用燕尾榫和贯通榫',
        '节点采用多种榫卯组合，增强稳定性',
        '廊屋采用传统直榫和燕尾榫',
        '木拱与桥台采用榫槽嵌合'
      ]
    },
    images: {
      main: '/bridges/feihong.svg',
    },
    features: [
      '古代木拱廊桥代表作',
      '编梁木拱结构，无铁钉',
      '榫卯连接，工艺精湛',
      '桥上廊屋，遮风避雨',
      '木结构保存完好，历久弥新',
    ],
    culturalValue: '飞虹桥是中国古代木结构桥梁技术的杰出代表，其编梁木拱结构体现了中国古人在木材利用上的高度智慧。这座桥不仅是中国建筑史上的奇迹，也是世界桥梁史上的瑰宝。',
    coldKnowledge: '飞虹桥的编梁木拱结构采用"三节苗"和"五节苗"相互穿插的方式，完全不使用一枚铁钉。这种结构通过木材之间的相互挤压和摩擦来分散荷载，形成"结构即力学"的完美体现。更令人惊叹的是，这种结构可以承受自身重量和外力而不需要任何粘结材料，堪称中国古代的"预应力结构"。',
  },
  {
    id: 'baodai',
    name: '宝带桥',
    dynasty: '唐朝',
    year: '公元816-819年',
    location: '江苏省苏州市',
    description: '宝带桥，又名长桥，是中国现存最长的古代连拱石桥之一。由唐代刺史王仲舒捐献宝带资助修建而得名。全桥53孔，长317米，造型优美，宛如长龙卧波。其结构设计充分体现了唐代工匠的智慧，是中国古代桥梁建筑的杰作。',
    structure: {
      type: 'arch',
      material: 'stone',
      length: 317,
      width: 4.1,
      height: 7,
      spanCount: 53,
      spanLength: 5.5,
      components: [
        {
          id: 'arches',
          name: '五十三孔连拱',
          type: 'arch',
          description: '53个连续拱圈，中间3孔较高，便于通航',
          material: '花岗岩',
          dimensions: {
            length: 5.5,
            height: 7,
          },
        },
        {
          id: 'piers',
          name: '桥墩',
          type: 'pier',
          description: '船形桥墩，前端尖形以分水',
          material: '花岗岩',
          dimensions: {
            length: 6,
            width: 4,
            height: 7,
          },
        },
        {
          id: 'deck',
          name: '桥面',
          type: 'deck',
          description: '平坦宽阔的桥面，两侧设置石栏',
          material: '花岗岩',
          dimensions: {
            length: 317,
            width: 4.1,
          },
        },
        {
          id: 'railings',
          name: '石栏',
          type: 'railing',
          description: '精美石雕护栏，雕刻花卉纹饰',
          material: '青石',
          dimensions: {
            height: 1.2,
          },
        },
      ],
    },
    mechanics: {
      // 量化字段仅为保持旧类型兼容而置空；唯一可引用的计算结果来自 verified-models.json。
      loadBearing: { maxLoad: 0, distributedLoad: 0, pointLoad: 0, safetyFactor: 0, forceFlow: [] },
      stress: { maxStress: 0, criticalPoints: [], stressFlow: [] },
      stability: {
        overallStability: 0,
        antiOverturning: 0,
        antiSliding: 0,
        settlement: 0,
        deformation: { maxDeflection: 0, deflectionPoints: [] },
      },
      materials: [],
    },
    mortiseTenon: {
      type: 'straight',
      description: '宝带桥作为连拱石桥，采用精密的拱顶石锁紧技术。53个拱圈通过拱顶石相互连接，桥墩采用船形设计减少水流冲击。石构件之间通过几何咬合和石灰糯米浆填充实现稳定连接。',
      applications: [
        {
          location: '拱圈连接',
          description: '53个连续拱圈通过拱顶石相互锁紧',
          purpose: '形成连续的拱形结构，传递荷载'
        },
        {
          location: '桥墩分水尖',
          description: '船形桥墩前端采用尖形石块',
          purpose: '减少水流冲击，保护桥墩稳定性'
        },
        {
          location: '石栏杆连接',
          description: '石栏杆柱与桥面的榫槽嵌合',
          purpose: '固定栏杆位置，提供行人安全防护'
        }
      ],
      features: [
        '53孔连拱，中间3孔较高便于通航',
        '船形桥墩有效减少水流阻力',
        '拱顶石楔形锁紧，无需金属连接件',
        '石构件之间用石灰糯米浆填充加固'
      ]
    },
    images: {
      main: '/bridges/baodai.svg',
    },
    features: [
      '中国现存最长的古代连拱石桥之一',
      '全长317米，53孔连续拱结构',
      '中间3孔较高，便于通航',
      '唐代建造，造型优美如长龙卧波',
      '因捐建者王仲舒捐献宝带而得名',
    ],
    culturalValue: '宝带桥是中国古代连拱石桥的杰出代表，其53孔连续拱结构设计精巧，造型优美，充分展现了唐代工匠的高超技艺。这座桥不仅是苏州的地标建筑，也是中国古代桥梁建筑艺术的瑰宝。',
    coldKnowledge: '宝带桥全长近317米，共有53孔，是中国现存最长的多孔石拱桥。整座桥从第3孔到第53孔，孔孔相连、逐孔升高，形成一条优美的抛物线——这种"逐孔递增"的设计不仅美观，更有利于泄洪。更妙的是，桥名来源于唐代苏州刺史王仲舒为建桥捐出了自己的宝带（官服腰带），"宝带"之名流传千年。',
  },
  {
    id: 'duanqiao',
    name: '断桥',
    dynasty: '唐朝',
    year: '公元822年',
    location: '浙江省杭州市西湖',
    description: '断桥，位于杭州西湖白堤东端，是西湖十景之一"断桥残雪"的核心景观。相传因冬日雪后，桥的向阳面冰雪消融，只留下桥背的残雪，远望如断而得名。实际上断桥从未断过，其名源于民间传说和景观特征。唐代诗人白居易曾任职杭州，对该桥有诸多吟咏。',
    structure: {
      type: 'arch',
      material: 'stone',
      length: 45,
      width: 8.3,
      height: 6,
      spanCount: 1,
      spanLength: 15,
      components: [
        {
          id: 'arch_main',
          name: '主拱',
          type: 'arch',
          description: '单孔圆弧拱，拱形优美',
          material: '汉白玉',
          dimensions: {
            length: 15,
            height: 6,
          },
        },
        {
          id: 'deck',
          name: '桥面',
          type: 'deck',
          description: '宽阔桥面，连接白堤与北山街',
          material: '汉白玉',
          dimensions: {
            length: 45,
            width: 8.3,
          },
        },
        {
          id: 'railings',
          name: '石栏',
          type: 'railing',
          description: '精美石雕护栏，雕刻云纹图案',
          material: '汉白玉',
          dimensions: {
            height: 1.5,
          },
        },
        {
          id: 'pavilion',
          name: '桥亭',
          type: 'other',
          description: '桥头亭阁，供游人休憩观景',
          material: '木材、瓦片',
          dimensions: {
            height: 4,
          },
        },
      ],
    },
    mechanics: {
      // 量化字段仅为保持旧类型兼容而置空；唯一可引用的计算结果来自 verified-models.json。
      loadBearing: { maxLoad: 0, distributedLoad: 0, pointLoad: 0, safetyFactor: 0, forceFlow: [] },
      stress: { maxStress: 0, criticalPoints: [], stressFlow: [] },
      stability: {
        overallStability: 0,
        antiOverturning: 0,
        antiSliding: 0,
        settlement: 0,
        deformation: { maxDeflection: 0, deflectionPoints: [] },
      },
      materials: [],
    },
    mortiseTenon: {
      type: 'straight',
      description: '断桥作为西湖景观桥梁，采用精美的汉白玉石材建造。拱圈通过拱顶石锁紧，石构件之间采用精密的几何咬合。桥头亭阁采用传统木榫卯结构，体现了江南园林建筑的精细工艺。',
      applications: [
        {
          location: '拱圈连接',
          description: '主拱通过拱顶石楔形锁紧',
          purpose: '形成稳定的拱形结构，传递荷载'
        },
        {
          location: '石栏杆连接',
          description: '汉白玉栏杆柱与桥面的榫槽嵌合',
          purpose: '固定栏杆位置，保障行人安全'
        },
        {
          location: '桥亭木结构',
          description: '桥头亭阁的柱梁采用传统木榫卯',
          purpose: '形成稳固的框架结构，承载亭阁自重'
        }
      ],
      features: [
        '汉白玉材质，洁白如玉',
        '拱顶石楔形锁紧，结构稳固',
        '精美石雕栏杆，雕刻云纹图案',
        '桥头亭阁采用传统木榫卯结构',
        '与西湖山水完美融合'
      ]
    },
    images: {
      main: '/bridges/duanqiao.svg',
    },
    features: [
      '西湖十景之一"断桥残雪"',
      '单孔石拱桥，造型优美',
      '汉白玉建造，洁白如玉',
      '唐代诗人白居易曾任职杭州，对此桥多有吟咏',
      '因雪后景观而得名，实未断过',
    ],
    culturalValue: '断桥不仅是杭州西湖的地标建筑，更是中国文学艺术的重要意象。许仙与白娘子的传说让这座桥承载了深厚的文化内涵，成为中国浪漫爱情的象征。历代文人墨客在此留下了无数诗篇佳作。',
    coldKnowledge: '断桥其实从未断过——"断桥"之名源于唐代诗人张祜的诗句"断桥荒藓涩"，这里的"断"是"尽头"的意思，指桥的尽头长满了苔藓。另一种说法是，冬雪融化后，向阳一面的雪先融化，背阴一面仍有残雪，从远处看桥仿佛"断"了一截，形成了西湖十景之首的"断桥残雪"。',
  },
  {
    id: 'jinshui',
    name: '金水桥',
    dynasty: '明朝',
    year: '公元1417年',
    location: '北京市故宫博物院',
    description: '金水桥是故宫太和门前外金水河上的五座石桥，其中中间一座为主桥，专供皇帝通行，两侧四座为辅桥，供王公大臣使用。五桥并列，造型优美，雕刻精美，充分体现了明代皇家建筑的恢弘气派和精湛工艺。',
    structure: {
      type: 'arch',
      material: 'stone',
      length: 50,
      width: 30,
      height: 8,
      spanCount: 5,
      spanLength: 6,
      components: [
        {
          id: 'arches',
          name: '五孔并列拱',
          type: 'arch',
          description: '五座拱桥并列，中桥较宽较阔',
          material: '汉白玉',
          dimensions: {
            length: 6,
            height: 8,
          },
        },
        {
          id: 'piers',
          name: '桥墩',
          type: 'pier',
          description: '方形桥墩，表面雕刻精美的云龙纹',
          material: '汉白玉',
          dimensions: {
            length: 5,
            width: 5,
            height: 8,
          },
        },
        {
          id: 'deck',
          name: '桥面',
          type: 'deck',
          description: '五桥桥面平坦，两侧设置精美栏杆',
          material: '汉白玉',
          dimensions: {
            length: 50,
            width: 30,
          },
        },
        {
          id: 'railings',
          name: '龙纹栏杆',
          type: 'railing',
          description: '精美龙纹石雕护栏，体现皇家威严',
          material: '汉白玉',
          dimensions: {
            height: 1.5,
          },
        },
      ],
    },
    mechanics: {
      // 量化字段仅为保持旧类型兼容而置空；唯一可引用的计算结果来自 verified-models.json。
      loadBearing: { maxLoad: 0, distributedLoad: 0, pointLoad: 0, safetyFactor: 0, forceFlow: [] },
      stress: { maxStress: 0, criticalPoints: [], stressFlow: [] },
      stability: {
        overallStability: 0,
        antiOverturning: 0,
        antiSliding: 0,
        settlement: 0,
        deformation: { maxDeflection: 0, deflectionPoints: [] },
      },
      materials: [],
    },
    mortiseTenon: {
      type: 'straight',
      description: '金水桥作为明代皇家建筑，采用顶级的汉白玉材料建造。五座拱桥并列，通过拱顶石锁紧。桥墩和栏杆雕刻精美，石构件之间采用精密的几何咬合和石灰糯米浆填充，体现了皇家建筑的最高工艺标准。',
      applications: [
        {
          location: '拱圈连接',
          description: '五座拱圈通过拱顶石楔形锁紧',
          purpose: '形成稳定的拱形结构，传递荷载'
        },
        {
          location: '桥墩雕刻',
          description: '桥墩表面雕刻云龙纹，石块精密咬合',
          purpose: '增强桥墩整体性和抗侧推能力'
        },
        {
          location: '龙纹栏杆',
          description: '精美龙纹石雕栏杆，柱与桥面榫槽嵌合',
          purpose: '固定栏杆位置，体现皇家威严'
        }
      ],
      features: [
        '五桥并列，中桥主桥专供皇帝通行',
        '汉白玉材质，洁白如玉',
        '精美龙纹雕刻，体现皇家威严',
        '拱顶石楔形锁紧，结构稳固',
        '明代皇家建筑的最高工艺标准'
      ]
    },
    images: {
      main: '/bridges/jinshui.svg',
    },
    features: [
      '故宫太和门前五座并列石桥',
      '中桥较宽，专供皇帝通行',
      '汉白玉建造，雕刻精美龙纹',
      '体现明代皇家建筑的恢弘气派',
      '明代1417年建造，历经六百年',
    ],
    culturalValue: '金水桥是故宫建筑群的重要组成部分，不仅体现了明代皇家建筑的辉煌成就，也承载着深厚的历史文化内涵。五桥并列的设计体现了古代封建社会的等级制度，精美的雕刻工艺代表了当时的最高技术水平。',
    coldKnowledge: '金水桥的五桥设计暗含严格的等级制度——中间最宽最长的叫"御路桥"，只有皇帝能走；两侧的"王公桥"供皇室宗亲通行；再外侧的"品级桥"供三品以上官员使用。这种"五桥并列、等级分明"的设计，将古代中国的礼制文化具象化在一座桥上，堪称"石头上的官制等级图"。',
  },
  {
    id: 'chengyang',
    name: '程阳风雨桥',
    dynasty: '近代',
    year: '公元1916年',
    location: '广西壮族自治区三江侗族自治县',
    description: '程阳风雨桥，又名永济桥，是世界四大历史名桥之一，也是侗族建筑的杰出代表。这座桥完全采用木结构建造，不使用一根铁钉，全部依靠榫卯连接。桥上建有五座塔式楼阁，造型独特，气势恢宏，充分体现了侗族人民的建筑智慧和艺术才能。',
    structure: {
      type: 'arch',
      material: 'wood',
      length: 77.76,
      width: 3.75,
      height: 11.6,
      spanCount: 1,
      spanLength: 60,
      components: [
        {
          id: 'timber_arch',
          name: '木拱结构',
          type: 'arch',
          description: '双层木拱结构，无铁钉连接',
          material: '杉木',
          dimensions: {
            length: 60,
            height: 11.6,
          },
        },
        {
          id: 'deck',
          name: '桥面',
          type: 'deck',
          description: '木制桥面，铺设木板',
          material: '松木',
          dimensions: {
            length: 77.76,
            width: 3.75,
          },
        },
        {
          id: 'pavilions',
          name: '五座塔楼',
          type: 'other',
          description: '桥上五座塔式楼阁，造型独特',
          material: '杉木、瓦片',
          dimensions: {
            height: 8,
          },
        },
        {
          id: 'corridor',
          name: '廊屋',
          type: 'other',
          description: '桥上廊屋，遮风避雨',
          material: '杉木、瓦片',
          dimensions: {
            length: 77.76,
            width: 3.75,
            height: 5,
          },
        },
      ],
    },
    mechanics: {
      // 量化字段仅为保持旧类型兼容而置空；唯一可引用的计算结果来自 verified-models.json。
      loadBearing: { maxLoad: 0, distributedLoad: 0, pointLoad: 0, safetyFactor: 0, forceFlow: [] },
      stress: { maxStress: 0, criticalPoints: [], stressFlow: [] },
      stability: {
        overallStability: 0,
        antiOverturning: 0,
        antiSliding: 0,
        settlement: 0,
        deformation: { maxDeflection: 0, deflectionPoints: [] },
      },
      materials: [],
    },
    mortiseTenon: {
      type: 'mixed',
      description: '程阳风雨桥完全依靠榫卯结构连接，不使用一根铁钉。双层木拱采用燕尾榫和贯通榫连接，桥上五座塔楼的柱梁采用传统直榫和燕尾榫，廊屋的框架结构也完全通过榫卯实现。',
      applications: [
        {
          location: '木拱节点',
          description: '双层木拱交叉节点采用燕尾榫和贯通榫',
          purpose: '形成稳定的拱形结构，传递压缩力和拉力'
        },
        {
          location: '塔楼框架',
          description: '五座塔楼的柱梁采用传统木榫卯',
          purpose: '形成稳固的框架结构，承载塔楼自重'
        },
        {
          location: '廊屋结构',
          description: '廊屋的柱梁采用直榫和燕尾榫',
          purpose: '形成稳固的框架结构，支撑廊屋顶部'
        },
        {
          location: '桥台连接',
          description: '木拱与石砌桥台采用榫槽嵌合',
          purpose: '固定拱脚位置，传递拱圈推力'
        }
      ],
      features: [
        '完全依靠榫卯结构，无金属连接件',
        '双层木拱采用燕尾榫和贯通榫',
        '五座塔楼采用传统木榫卯结构',
        '廊屋框架完全通过榫卯实现',
        '侗族建筑技艺的杰出代表'
      ]
    },
    images: {
      main: '/bridges/chengyang.svg',
    },
    features: [
      '世界四大历史名桥之一',
      '全长77.76米，完全木结构',
      '不使用一根铁钉，全部榫卯连接',
      '桥上建有五座塔式楼阁',
      '侗族建筑的杰出代表',
    ],
    culturalValue: '程阳风雨桥是中国少数民族建筑艺术的瑰宝，充分体现了侗族人民高超的木结构建筑技艺和艺术创造力。这座桥不仅是一座交通设施，更是侗族人民文化传承的重要载体，被誉为"世界廊桥之最"。',
    coldKnowledge: '程阳风雨桥是世界上最大的风雨桥之一，全长77.76米，但最令人惊叹的是它完全不用一钉一铆，全部以榫卯连接。桥上的5座亭阁分别代表"福、禄、寿、喜、财"五种吉祥寓意。更神奇的是，这座桥的建造图纸藏在侗族工匠的脑子里——侗族工匠世代口耳相传，没有任何设计图纸，却能建造出如此精密的木结构建筑。',
  },
  {
    id: 'zhenguosi',
    name: '镇国寺桥',
    dynasty: '明朝',
    year: '公元1450年',
    location: '福建省寿宁县',
    description: '镇国寺桥，又名鸾峰桥，是中国现存最古老的木拱廊桥之一。这座桥采用编梁木拱结构，完全依靠榫卯连接，不使用一根铁钉。桥上建有廊屋，既保护木结构又为行人提供遮风避雨之所。其结构设计精巧，充分体现了明代工匠的智慧。',
    structure: {
      type: 'arch',
      material: 'wood',
      length: 72,
      width: 5.2,
      height: 10.5,
      spanCount: 1,
      spanLength: 30,
      components: [
        {
          id: 'timber_arch',
          name: '编梁木拱',
          type: 'arch',
          description: '三层编梁交叉结构，无铁钉连接',
          material: '杉木',
          dimensions: {
            length: 30,
            height: 10.5,
          },
        },
        {
          id: 'deck',
          name: '桥面',
          type: 'deck',
          description: '木制桥面，铺设木板',
          material: '松木',
          dimensions: {
            length: 72,
            width: 5.2,
          },
        },
        {
          id: 'corridor',
          name: '廊屋',
          type: 'other',
          description: '桥上廊屋，遮风避雨',
          material: '杉木、瓦片',
          dimensions: {
            length: 72,
            width: 5.2,
            height: 5,
          },
        },
        {
          id: 'abutments',
          name: '桥台',
          type: 'foundation',
          description: '石砌桥台，支撑木拱',
          material: '花岗岩',
          dimensions: {
            height: 4,
          },
        },
      ],
    },
    mechanics: {
      // 量化字段仅为保持旧类型兼容而置空；唯一可引用的计算结果来自 verified-models.json。
      loadBearing: { maxLoad: 0, distributedLoad: 0, pointLoad: 0, safetyFactor: 0, forceFlow: [] },
      stress: { maxStress: 0, criticalPoints: [], stressFlow: [] },
      stability: {
        overallStability: 0,
        antiOverturning: 0,
        antiSliding: 0,
        settlement: 0,
        deformation: { maxDeflection: 0, deflectionPoints: [] },
      },
      materials: [],
    },
    mortiseTenon: {
      type: 'mixed',
      description: '镇国寺桥作为木拱廊桥的典范，完全依靠榫卯结构连接，不使用一根铁钉。编梁木拱采用三层交叉结构，通过燕尾榫、直榫、搭接榫等多种榫卯技术组合，形成极其稳固的拱形结构。廊屋的柱梁也采用传统木榫卯连接。',
      applications: [
        {
          location: '编梁拱节点',
          description: '三层编梁交叉节点采用燕尾榫和贯通榫连接',
          purpose: '形成稳定的拱形结构，传递压缩力和拉力'
        },
        {
          location: '拱梁交接',
          description: '纵向拱梁与横向编梁采用斜榫连接',
          purpose: '增强整体刚度，分散节点应力'
        },
        {
          location: '廊屋框架',
          description: '廊屋的柱梁采用传统直榫和燕尾榫连接',
          purpose: '形成稳固的框架结构，支撑廊屋顶部'
        },
        {
          location: '桥台连接',
          description: '木拱与石砌桥台采用榫槽嵌合',
          purpose: '固定拱脚位置，传递拱圈推力'
        }
      ],
      features: [
        '完全依靠榫卯结构，无金属连接件',
        '三层编梁交叉，采用燕尾榫和贯通榫',
        '节点采用多种榫卯组合，增强稳定性',
        '廊屋采用传统直榫和燕尾榫',
        '明代编梁木拱结构的杰出代表'
      ]
    },
    images: {
      main: '/bridges/zhenguosi.svg',
    },
    features: [
      '中国现存最古老的木拱廊桥之一',
      '编梁木拱结构，无铁钉',
      '榫卯连接，工艺精湛',
      '桥上廊屋，遮风避雨',
      '明代建造，历经六百年仍保存完好',
    ],
    culturalValue: '镇国寺桥是中国古代木结构桥梁技术的重要遗产，其编梁木拱结构充分体现了明代工匠在木材利用上的高度智慧。这座桥不仅是中国建筑史上的奇迹，也是研究中国古代木结构建筑技术的重要实物资料。',
    coldKnowledge: '镇国寺桥是一座"活着的古桥"——它使用了"编梁木拱"结构，这种结构用多根圆木通过横木交叉穿插，形成类似"编筐"的网状受力体系。每根木材的受力方向都经过精心计算，互相牵制、互相支撑，形成"牵一发而动全身"的独特力学系统。这种结构是当今"空间网架结构"的鼻祖，现代建筑师们仍在研究它的力学原理。',
  },
];

// 验证并过滤桥梁数据
function validateAndFilterBridges(bridgeList: BridgeInfo[]): BridgeInfo[] {
  const validBridges: BridgeInfo[] = [];
  const validationResults: Array<{ id: string; validation: ReturnType<typeof validateBridgeData> }> = [];

  for (const bridge of bridgeList) {
    const validation = validateBridgeData(bridge);
    validationResults.push({ id: bridge.id, validation });

    if (validation.isValid) {
      // 使用安全数据获取方法确保数据完整性
      const safeData = safeGetBridgeData(bridge);
      validBridges.push({
        ...bridge,
        structure: safeData.structure,
        mechanics: safeData.mechanics,
      });
    } else {
      console.error(`Bridge data validation failed for ${bridge.id}:`, validation.errors);
      // 即使有错误，如果核心数据存在，仍然尝试使用
      if (bridge.id && bridge.name && bridge.structure && bridge.mechanics) {
        console.warn(`Using bridge ${bridge.id} with warnings:`, validation.warnings);
        const safeData = safeGetBridgeData(bridge);
        validBridges.push({
          ...bridge,
          structure: safeData.structure,
          mechanics: safeData.mechanics,
        });
      }
    }
  }

  return validBridges;
}

// 旧版为界面演示写入了应力、承载力、安全系数等数值。它们没有计算脚本或原始试验记录，
// 因而不允许进入运行时数据：清除所有量化字段，只保留科普文本和三维示意配置。
function stripLegacyDemoQuantities(bridge: BridgeInfo): BridgeInfo {
  return {
    ...bridge,
    mechanics: {
      // 量化字段仅为保持旧类型兼容而置空；唯一可引用的计算结果来自 verified-models.json。
      loadBearing: { maxLoad: 0, distributedLoad: 0, pointLoad: 0, safetyFactor: 0, forceFlow: [] },
      stress: { maxStress: 0, criticalPoints: [], stressFlow: [] },
      stability: {
        overallStability: 0,
        antiOverturning: 0,
        antiSliding: 0,
        settlement: 0,
        deformation: { maxDeflection: 0, deflectionPoints: [] },
      },
      materials: [],
    },
  };
}

// 导出验证后的桥梁数据；量化结论只从 verified-models.json 读取。
export const bridges: BridgeInfo[] = validateAndFilterBridges(rawBridges).map(
  stripLegacyDemoQuantities
);

// 获取桥梁列表
export function getBridgeList() {
  return bridges.map((bridge) => ({
    id: bridge.id,
    name: bridge.name,
    dynasty: bridge.dynasty,
    location: bridge.location,
    structureType: bridge.structure.type,
    spanLength: bridge.structure.spanLength,
  }));
}

// 获取单座桥梁详情
export function getBridgeById(id: string): BridgeInfo | undefined {
  return bridges.find((bridge) => bridge.id === id);
}
