'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from 'motion/react';

// 斗拱类型定义
const DOUGONG_TYPES = [
  {
    id: 'cantilever',
    name: '单抄斗拱',
    subtitle: '唐代经典 · 一跳四铺作',
    desc: '唐代建筑中最常见的斗拱形式，一跳出挑，四铺作（四层构件叠合），结构简洁而稳固。',
    era: '唐代（公元7-10世纪）',
    difficulty: '入门',
    components: [
      { id: 'large-dou', name: '大斗', order: 0, desc: '大斗：斗拱的底座，开槽承托上方构件，是整个斗拱的受力基础', color: '#8b7355', size: [0.8, 0.25, 0.8], pos: [0, 0, 0] },
      { id: 'mudao-gong', name: '泥道拱', order: 1, desc: '泥道拱：横向拱件，置于大斗槽内，承接上方纵向荷载并分散到两侧', color: '#9a7d5e', size: [1.0, 0.18, 0.35], pos: [0, 0.35, 0] },
      { id: 'hua-gong', name: '华拱', order: 2, desc: '华拱：纵向出挑构件，前后对称伸出，承托屋檐出挑重量', color: '#a8886a', size: [0.35, 0.18, 0.9], pos: [0, 0.55, 0.15] },
      { id: 'san-dou', name: '散斗', order: 3, desc: '散斗：华拱两端的小斗，承托上方的枋与替木，分散集中荷载', color: '#b89778', size: [0.35, 0.15, 0.35], pos: [0, 0.75, 0.35] },
      { id: 'qimu', name: '替木', order: 4, desc: '替木：横跨两朵斗拱之间的长木，承托屋檐檩条，将荷载均匀传递', color: '#c8a888', size: [1.2, 0.12, 0.25], pos: [0, 0.95, 0] },
      { id: 'fang', name: '枋', order: 5, desc: '枋：屋顶横向连接构件，将各朵斗拱串联成整体，抵抗水平地震力', color: '#d8b898', size: [1.4, 0.14, 0.2], pos: [0, 1.15, 0] },
    ]
  },
  {
    id: 'triple',
    name: '三踩斗拱',
    subtitle: '宋代《营造法式》· 三跳六铺作',
    desc: '宋代《营造法式》标准斗拱，三跳出挑、六铺作叠合，比唐代一跳更复杂，承重能力与抗震性更强。',
    era: '宋代（公元10-13世纪）',
    difficulty: '进阶',
    components: [
      { id: 'large-dou', name: '大斗', order: 0, desc: '大斗：斗拱最底层的承托构件，十字开槽，上承泥道拱与华拱', color: '#7a6545', size: [0.9, 0.28, 0.9], pos: [0, 0, 0] },
      { id: 'mudao-gong', name: '泥道拱', order: 1, desc: '泥道拱：横向拱件，置于大斗十字槽的横向槽内', color: '#8a7555', size: [1.1, 0.2, 0.35], pos: [0, 0.38, 0] },
      { id: 'hua-gong-1', name: '第一跳华拱', order: 2, desc: '第一跳华拱：纵向出挑第一层，前后各伸出约30厘米', color: '#9a8565', size: [0.35, 0.2, 1.0], pos: [0, 0.58, 0.2] },
      { id: 'gua-dou', name: '瓜子拱', order: 3, desc: '瓜子拱：华拱两端的小横拱，承托第二跳华拱并分散荷载', color: '#aa9575', size: [0.7, 0.15, 0.3], pos: [0, 0.78, 0.35] },
      { id: 'hua-gong-2', name: '第二跳华拱', order: 4, desc: '第二跳华拱：纵向出挑第二层，进一步向外延伸', color: '#baa585', size: [0.3, 0.18, 0.9], pos: [0, 0.96, 0.45] },
      { id: 'ling-gong', name: '令拱', order: 5, desc: '令拱：最上层横向拱件，承托替木与屋檐檩条', color: '#cab595', size: [0.8, 0.15, 0.3], pos: [0, 1.14, 0.5] },
      { id: 'shuaitou', name: '耍头', order: 6, desc: '耍头：华拱前端装饰构件，常雕成蚂蚱头或卷云形状', color: '#d8c4a5', size: [0.3, 0.12, 0.2], pos: [0, 1.28, 0.65] },
      { id: 'fang', name: '枋', order: 7, desc: '枋：屋顶承重横梁，将各朵斗拱连成整体，是抗震的关键', color: '#e8d4b5', size: [1.5, 0.16, 0.22], pos: [0, 1.5, 0] },
    ]
  }
];

// 构件类型 → 几何体工厂
function createGeometry(comp: typeof DOUGONG_TYPES[0]['components'][0]): THREE.BufferGeometry {
  const [w, h, d] = comp.size;
  switch (comp.id) {
    case 'shuaitou':
      return new THREE.ConeGeometry(0.25, 0.2, 4);
    default:
      return new THREE.BoxGeometry(w, h, d);
  }
}

// 爆炸偏移计算
function calcExplodedOffset(index: number, count: number, spread = 1): THREE.Vector3 {
  const angle = (index / count) * Math.PI * 2;
  const radius = (2.5 + (index % 3) * 0.5) * spread;
  return new THREE.Vector3(
    Math.cos(angle) * radius,
    (index * 0.3 - 0.5) * spread,
    Math.sin(angle) * radius
  );
}

function clearScheduledTimers(ref: { current: number[] }) {
  ref.current.forEach((timer) => window.clearTimeout(timer));
  ref.current = [];
}

function scheduleTimer(
  ref: { current: number[] },
  callback: () => void,
  delay: number
) {
  const timer = window.setTimeout(() => {
    ref.current = ref.current.filter((item) => item !== timer);
    callback();
  }, delay);
  ref.current.push(timer);
}

// 答题进度
function QuizProgress({ current, total }: { current: number; total: number }) {
  return (
    <div
      className="flex gap-1.5 justify-center mb-3"
      role="progressbar"
      aria-label="营造师认证答题进度"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={current}
    >
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} aria-hidden="true" className={`w-2.5 h-2.5 rounded-full transition-all ${
          i < current ? 'bg-green-500' : i === current ? 'bg-amber-500 animate-pulse' : 'bg-white/20'
        }`} />
      ))}
    </div>
  );
}

export default function DougongAssemblyGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const meshesRef = useRef<Map<string, THREE.Mesh>>(new Map());
  const animFrameRef = useRef<number>(0);
  const raycasterRef = useRef<THREE.Raycaster>(new THREE.Raycaster());
  const mouseRef = useRef<THREE.Vector2>(new THREE.Vector2());
  const autoRotateRef = useRef(false);
  const autoRotateAngleRef = useRef(0);
  const clickHandlerRef = useRef<((compId: string) => void) | null>(null);
  const timersRef = useRef<number[]>([]);
  const reduceMotion = useReducedMotion();

  const [dougongType, setDougongType] = useState<string>('cantilever');
  const [assembled, setAssembled] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [currentHint, setCurrentHint] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [showBadge, setShowBadge] = useState(false);
  const [isExploded, setIsExploded] = useState(true);
  const [showGuide, setShowGuide] = useState(true);
  const [showTypeSelect, setShowTypeSelect] = useState(true);
  const [webglError, setWebglError] = useState(false);

  const config = DOUGONG_TYPES.find(t => t.id === dougongType)!;
  const nextOrder = assembled.length;
  const nextComp = config.components[nextOrder];

  useEffect(() => () => clearScheduledTimers(timersRef), []);

  // 处理点击 - 状态更新函数，通过ref传递给Three.js点击回调
  const handleComponentClick = (compId: string) => {
    if (isComplete || showQuiz || showTypeSelect) return;
    if (assembled.includes(compId)) return;

    const comp = config.components.find(c => c.id === compId);
    if (!comp) return;

    if (comp.order === nextOrder) {
      setAssembled(prev => [...prev, compId]);
      setCurrentHint(comp.desc);
      setSelectedId(compId);
      setWrongId(null);

      if (comp.order === config.components.length - 1) {
        scheduleTimer(timersRef, () => {
          setIsComplete(true);
          setCurrentHint('🏛️ 不用一钉一卯，屹立千年！');
        }, 800);
      } else {
        const next = config.components[comp.order + 1];
        scheduleTimer(timersRef, () => {
          setCurrentHint(`接下来安装：${next.name} —— ${next.desc.slice(0, 20)}...`);
        }, 1200);
      }
    } else {
      setWrongId(compId);
      const correct = config.components[nextOrder];
      setCurrentHint(`⚠️ 顺序不对！先装${correct.name}，它才是${correct.desc.slice(0, 12)}`);
      scheduleTimer(timersRef, () => setWrongId(null), 1000);
    }
  };

  // 同步clickHandlerRef
  useEffect(() => {
    clickHandlerRef.current = handleComponentClick;
  });

  // 同步状态到场景数据
  const sceneStateRef = useRef({
    assembled: assembled,
    selectedId: selectedId,
    wrongId: wrongId,
    isExploded: isExploded,
    isComplete: isComplete,
  });
  useEffect(() => {
    sceneStateRef.current = { assembled, selectedId, wrongId, isExploded, isComplete };
  }, [assembled, selectedId, wrongId, isExploded, isComplete]);

  // 同步autoRotate
  useEffect(() => {
    autoRotateRef.current = isComplete && !reduceMotion;
  }, [isComplete, reduceMotion]);

  // Three.js 场景初始化
  useEffect(() => {
    if (!canvasRef.current || showTypeSelect) return;

    const canvas = canvasRef.current;
    const parent = canvas.parentElement!;
    const width = parent.clientWidth;
    const height = parent.clientHeight;
    const isNarrow = width < 640;
    const cameraScale = isNarrow ? 1.6 : 1;
    const explodedSpread = isNarrow ? 0.62 : 1;
    const autoRotateRadius = isNarrow ? 9 : 6.5;

    // 场景
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a1a2e);
    sceneRef.current = scene;

    // 相机
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(4.5 * cameraScale, 3.5 * cameraScale, 5.5 * cameraScale);
    camera.lookAt(0, 0.5, 0);
    cameraRef.current = camera;

    // 渲染器
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
      });
    } catch {
      const errorTimer = window.setTimeout(() => setWebglError(true), 0);
      return () => window.clearTimeout(errorTimer);
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    rendererRef.current = renderer;

    // 灯光
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.7);
    dirLight.position.set(5, 10, 5);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.25);
    dirLight2.position.set(-3, 5, -3);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xffd700, 0.2, 10);
    pointLight.position.set(0, 5, 0);
    scene.add(pointLight);

    const hemiLight = new THREE.HemisphereLight(0x87ceeb, 0x3a3a3a, 0.3);
    scene.add(hemiLight);

    // 地面
    const groundGeo = new THREE.PlaneGeometry(12, 12);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x2a2a2a,
      transparent: true,
      opacity: 0.2,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.3;
    ground.receiveShadow = true;
    scene.add(ground);

    // 背景柱
    const pillarGeo = new THREE.CylinderGeometry(0.15, 0.2, 1.5, 8);
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x5a4a3a,
      transparent: true,
      opacity: 0.3,
    });
    const pillar = new THREE.Mesh(pillarGeo, pillarMat);
    pillar.position.set(0, 0.5, -2);
    scene.add(pillar);

    // 创建构件
    const meshes = new Map<string, THREE.Mesh>();
    const count = config.components.length;

    config.components.forEach((comp, i) => {
      const geo = createGeometry(comp);
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(comp.color),
        roughness: 0.7,
        metalness: 0.1,
        transparent: true,
        opacity: 1,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      // 初始位置：爆炸态
      const offset = calcExplodedOffset(i, count, explodedSpread);
      mesh.position.copy(offset);

      // 存储目标位置和爆炸位置
      mesh.userData = {
        compId: comp.id,
        order: comp.order,
        targetPos: new THREE.Vector3(comp.pos[0], comp.pos[1], comp.pos[2]),
        explodedPos: offset,
        isAssembled: false,
        isExploded: true,
        baseColor: comp.color,
      };

      scene.add(mesh);
      meshes.set(comp.id, mesh);
    });

    meshesRef.current = meshes;

    // 点击处理器
    const handleClick = (event: MouseEvent) => {
      if (!canvasRef.current || !cameraRef.current) return;

      const rect = canvasRef.current.getBoundingClientRect();
      mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
      const allMeshes = Array.from(meshesRef.current.values());
      const intersects = raycasterRef.current.intersectObjects(allMeshes);

      if (intersects.length > 0) {
        const hit = intersects[0].object as THREE.Mesh;
        const compId = hit.userData.compId as string;
        if (clickHandlerRef.current) {
          clickHandlerRef.current(compId);
        }
      }
    };

    canvas.addEventListener('click', handleClick);

    // 悬停光标
    const handleMouseMove = (event: MouseEvent) => {
      if (!canvasRef.current || !cameraRef.current) return;
      const rect = canvasRef.current.getBoundingClientRect();
      mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
      const allMeshes = Array.from(meshesRef.current.values());
      const intersects = raycasterRef.current.intersectObjects(allMeshes);

      canvas.style.cursor = intersects.length > 0 ? 'pointer' : 'default';
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    // 动画循环
    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);

      const state = sceneStateRef.current;
      const meshes = meshesRef.current;

      meshes.forEach((mesh) => {
        const ud = mesh.userData;
        const isAssembled = state.assembled.includes(ud.compId);
        const isCurrentlyExploded = state.isExploded && !isAssembled;

        // 位置插值
        const target = isCurrentlyExploded ? ud.explodedPos : ud.targetPos;
        const lerpSpeed = isAssembled ? 0.06 : 0.1;
        mesh.position.lerp(target, lerpSpeed);

        // 旋转
        if (isAssembled) {
          mesh.rotation.y += 0.003;
        } else if (isCurrentlyExploded) {
          mesh.rotation.y += 0.001;
        }

        // 颜色更新
        const isSelected = state.selectedId === ud.compId;
        const isWrong = state.wrongId === ud.compId;
        const isNext = ud.order === state.assembled.length && !state.isComplete;

        if (isWrong) {
          (mesh.material as THREE.MeshStandardMaterial).color.setHex(0xff6b6b);
          (mesh.material as THREE.MeshStandardMaterial).emissive.setHex(0xff4444);
          (mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.4;
        } else if (isSelected) {
          (mesh.material as THREE.MeshStandardMaterial).color.setHex(0xffd700);
          (mesh.material as THREE.MeshStandardMaterial).emissive.setHex(0xffaa00);
          (mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.2;
        } else if (isNext) {
          (mesh.material as THREE.MeshStandardMaterial).color.setHex(0xe8c84a);
          (mesh.material as THREE.MeshStandardMaterial).emissive.setHex(0xffd700);
          (mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.3;
        } else {
          (mesh.material as THREE.MeshStandardMaterial).color.set(ud.baseColor);
          (mesh.material as THREE.MeshStandardMaterial).emissive.setHex(0x000000);
          (mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = 0;
        }

        (mesh.material as THREE.MeshStandardMaterial).opacity = isAssembled ? 0.95 : 1;
      });

      // 自动旋转
      if (autoRotateRef.current) {
        autoRotateAngleRef.current += 0.005;
        const radius = autoRotateRadius;
        camera.position.x = Math.sin(autoRotateAngleRef.current) * radius;
        camera.position.z = Math.cos(autoRotateAngleRef.current) * radius;
        camera.lookAt(0, 0.5, 0);
      }

      renderer.render(scene, camera);
    };

    animate();

    // 窗口resize
    const handleResize = () => {
      if (!canvasRef.current || !cameraRef.current || !rendererRef.current) return;
      const parent = canvasRef.current.parentElement!;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 清理
    return () => {
      cancelAnimationFrame(animFrameRef.current);
      canvas.removeEventListener('click', handleClick);
      canvas.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      meshes.forEach((mesh) => {
        mesh.geometry.dispose();
        (mesh.material as THREE.MeshStandardMaterial).dispose();
        scene.remove(mesh);
      });
      meshesRef.current.clear();

      groundGeo.dispose();
      groundMat.dispose();
      pillarGeo.dispose();
      pillarMat.dispose();

      renderer.dispose();
      sceneRef.current = null;
      cameraRef.current = null;
      rendererRef.current = null;
    };
  }, [showTypeSelect, dougongType]);

  // 判断题库
  const questions = useMemo(() => {
    return [
      { q: '斗拱的构件之间使用铁钉固定连接', answer: false, explanation: '斗拱通过榫卯结构连接，利用木材之间的咬合与摩擦力承重，不用一钉一卯' },
      { q: '斗拱的出跳数越多，建筑的等级通常越高', answer: true, explanation: '斗拱出跳数是古代建筑等级的标志，皇家建筑（如太和殿）可用更多跳斗拱' },
      { q: '斗拱只有装饰作用，不承重', answer: false, explanation: '斗拱是屋顶与柱子的关键承重结构，将屋顶的巨大重量层层分解传递到柱子' },
      { q: '中国古建筑中，斗拱在地震时能起到减震作用', answer: true, explanation: '斗拱的榫卯节点有柔性滑动能力，能消耗地震能量，是古建筑抗震的关键' },
      { q: '宋代《营造法式》统一了斗拱的规格和做法', answer: true, explanation: '李诫编纂的《营造法式》是北宋官方颁布的建筑规范，首次系统标准化了斗拱的材分等级' },
      { q: '斗拱的"铺作"数指的就是斗拱的层数', answer: true, explanation: '铺作数指斗拱从大斗到枋的垂直层数，如四铺作=四层，六铺作=六层' },
    ];
  }, []);

  // 固定抽题顺序，保证研究演示中的题目一致
  const quizQuestions = useMemo(() => {
    return questions.slice(0, 3);
  }, [questions]);

  const handleQuizAnswer = (answer: boolean, idx: number) => {
    if (quizAnswers[idx] !== undefined) return;
    const newAnswers = [...quizAnswers];
    newAnswers[idx] = answer ? 1 : 0;
    setQuizAnswers(newAnswers);
  };

  const allCorrect = quizAnswers.length === 3 &&
    quizAnswers.every((a, i) => (a === 1) === quizQuestions[i].answer);

  const handleStartQuiz = () => {
    setQuizAnswers([]);
    setShowQuiz(true);
  };

  const handleGetBadge = () => {
    setShowBadge(true);
  };

  const handleReset = () => {
    clearScheduledTimers(timersRef);
    setAssembled([]);
    setSelectedId(null);
    setWrongId(null);
    setCurrentHint(`自下而上安装：${config.components.map(c => c.name).join('→')}`);
    setIsComplete(false);
    setShowQuiz(false);
    setQuizAnswers([]);
    setShowBadge(false);
    setIsExploded(true);
  };

  const handleSelectType = (id: string) => {
    const target = DOUGONG_TYPES.find((item) => item.id === id)!;
    handleReset();
    setDougongType(id);
    setShowTypeSelect(false);
    setCurrentHint(`自下而上安装：${target.components.map((item) => item.name).join('→')}`);
  };

  const handleBackToTypeSelect = () => {
    setShowTypeSelect(true);
    handleReset();
  };

  // 徽章编号
  const badgeNo = dougongType === 'cantilever' ? 'C-2026-0001' : 'T-2026-0002';

  if (showTypeSelect) {
    return (
      <div className="mx-4 flex min-h-[460px] items-center justify-center rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-950 via-[#17202e] to-stone-950 p-4 shadow-xl sm:mx-6 sm:p-6">
        <div className="w-full max-w-lg">
          <h3 className="mb-2 text-center text-xl font-bold text-amber-300">选择斗拱类型</h3>
          <p className="mb-6 text-center text-sm text-slate-400">从唐代到宋代，体验斗拱的演进</p>
          <div className="grid gap-4">
            {DOUGONG_TYPES.map(t => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectType(t.id)}
                className="group rounded-xl border border-white/10 bg-white/[0.04] p-5 text-left transition-colors hover:border-amber-500/50 hover:bg-amber-900/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                      {t.name}
                    </h4>
                    <p className="text-sm text-amber-200/70">{t.subtitle}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    t.difficulty === '入门' ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'
                  }`}>{t.difficulty}</span>
                </div>
                <p className="text-white/60 text-sm">{t.desc}</p>
                <div className="mt-2 flex gap-2 text-xs text-white/40">
                  <span>{t.components.length}个构件</span>
                  <span>·</span>
                  <span>{t.era}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (webglError) {
    return (
      <div className="mx-4 flex min-h-[420px] items-center justify-center rounded-2xl border border-amber-700/40 bg-stone-950 p-6 text-center text-slate-200 sm:mx-6">
        <div>
          <p className="text-lg font-semibold text-amber-300">3D 场景不可用</p>
          <p className="mt-2 text-sm text-slate-400">当前浏览器无法启动 WebGL，请更新显卡驱动或换用支持 WebGL 的浏览器。</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[680px] w-full sm:h-[600px]">
      <canvas
        ref={canvasRef}
        className="w-full h-full block rounded-lg"
        style={{ display: 'block' }}
        aria-hidden="true"
      />

      {/* 顶部工具栏 */}
      <div className="absolute top-3 left-3 right-3 flex justify-between items-start z-10">
        <div className="bg-black/60 backdrop-blur-sm rounded-lg px-3 py-1.5">
          <span className="text-amber-400 text-xs font-bold">{config.name}</span>
          <span className="text-white/40 text-xs ml-2">{config.components.length}个构件</span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setShowGuide(!showGuide)}
            className={`rounded-lg px-2.5 py-1.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
              showGuide ? 'bg-amber-600/60 text-white' : 'bg-black/50 text-white/50 hover:bg-black/70'
            }`}
            title="显示/隐藏指引"
            aria-pressed={showGuide}
            aria-label={showGuide ? '关闭拼装指引' : '显示拼装指引'}
          >
            {showGuide ? '📖 指引开' : '📖 指引关'}
          </button>
          <button
            type="button"
            onClick={handleBackToTypeSelect}
            className="rounded-lg bg-black/50 px-2.5 py-1.5 text-xs text-white/70 transition-colors hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            返回选择
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg bg-black/50 px-2.5 py-1.5 text-xs text-white/70 transition-colors hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            🔄 重置
          </button>
        </div>
      </div>

      {/* 底部HUD */}
      <div className="absolute bottom-4 left-0 right-0 px-4 z-10">
        <div className="max-w-lg mx-auto space-y-2">
          {/* 进度条 */}
          <div className="bg-black/50 backdrop-blur-sm rounded-lg p-2.5">
            <div className="flex items-center gap-1.5">
              {config.components.map((comp, i) => (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => handleComponentClick(comp.id)}
                  disabled={assembled.includes(comp.id) || isComplete || showQuiz}
                  className="flex flex-1 flex-col items-center gap-0.5 rounded-md px-0.5 py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-300 disabled:cursor-default"
                  title={comp.name}
                  aria-label={`${assembled.includes(comp.id) ? '已安装' : '安装'}${comp.name}`}
                >
                  <div className={`h-2 rounded-full transition-all duration-500 w-full ${
                    assembled.includes(comp.id)
                      ? 'bg-amber-500'
                      : i === nextOrder && !isComplete
                        ? 'bg-amber-500/50 animate-pulse'
                        : 'bg-white/10'
                  }`} />
                  <span className={`text-[9px] ${assembled.includes(comp.id) ? 'text-amber-400/80' : 'text-white/20'}`}>
                    {comp.name.slice(0, 2)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 提示区 */}
          <div className="rounded-lg bg-black/70 p-3 text-center backdrop-blur-sm" role="status" aria-live="polite">
            <p className={`text-sm ${isComplete ? 'text-yellow-400 font-bold text-base' : 'text-white/90'}`}>
              {currentHint}
            </p>
            {isComplete && (
              <p className="text-amber-300/60 text-xs mt-1">旋转视角，从各个角度欣赏你的作品</p>
            )}
          </div>

          {/* 当前聚焦构件 */}
          {showGuide && nextComp && !isComplete && (
            <div className="bg-black/60 backdrop-blur-sm rounded-lg px-3 py-2 flex items-center gap-2">
              <span className="text-yellow-400 text-lg">✦</span>
              <span className="text-white/70 text-xs">
                点击 <span className="text-yellow-400 font-bold">{nextComp.name}</span> —— {nextComp.desc.slice(0, 24)}...
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 完成弹窗 */}
      {isComplete && !showQuiz && !showBadge && (
        <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/40">
          <div className="bg-gradient-to-b from-black/90 to-amber-950/80 backdrop-blur-md rounded-xl p-6 text-center max-w-sm mx-4 border border-amber-500/20">
            <div className="text-5xl mb-3 animate-bounce">🏛️</div>
            <h3 className="text-xl font-bold text-amber-400 mb-2">{config.name}拼装完成！</h3>
            <p className="text-white/70 text-sm mb-1">{config.era}</p>
            <p className="text-white/80 text-sm mb-4">不用一钉一卯，屹立千年——这就是中国古建筑的智慧</p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={handleStartQuiz}
                className="px-5 py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white rounded-lg text-sm font-bold transition-all shadow-lg shadow-amber-600/20"
              >
                🏅 挑战营造师认证
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm transition-colors"
              >
                重新拼装
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 判断题 */}
      {showQuiz && !showBadge && (
        <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/60">
          <div className="bg-gradient-to-b from-black/95 to-amber-950/90 backdrop-blur-md rounded-xl p-6 max-w-sm mx-4 w-full border border-amber-500/20">
            <h3 className="text-lg font-bold text-amber-400 mb-1 text-center">🏅 营造师认证</h3>
            <p className="text-white/50 text-xs text-center mb-4">答对3题获得电子徽章</p>
            <QuizProgress current={quizAnswers.filter(a => a !== undefined).length} total={3} />
            {quizQuestions.map((q, idx) => (
              <div key={idx} className="mb-4">
                <p className="text-white/90 text-sm mb-2">{idx + 1}. {q.q}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuizAnswer(true, idx)}
                    disabled={quizAnswers[idx] !== undefined}
                    className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 disabled:cursor-default ${
                      quizAnswers[idx] === 1
                        ? q.answer
                          ? 'bg-green-600 text-white shadow-lg shadow-green-600/20'
                          : 'bg-red-600 text-white'
                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    ✓ 正确
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuizAnswer(false, idx)}
                    disabled={quizAnswers[idx] !== undefined}
                    className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 disabled:cursor-default ${
                      quizAnswers[idx] === 0
                        ? !q.answer
                          ? 'bg-green-600 text-white shadow-lg shadow-green-600/20'
                          : 'bg-red-600 text-white'
                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    ✗ 错误
                  </button>
                </div>
                {quizAnswers[idx] !== undefined && (
                  <div className={`mt-1.5 p-2 rounded text-xs ${
                    (quizAnswers[idx] === 1) === q.answer ? 'bg-green-500/10 text-green-300' : 'bg-red-500/10 text-red-300'
                  }`}>
                    {q.explanation}
                  </div>
                )}
              </div>
            ))}
            {quizAnswers.filter(a => a !== undefined).length === 3 && (
              <div className="text-center mt-4">
                {allCorrect ? (
                  <div>
                    <p className="text-green-400 text-sm mb-3 font-bold">🎉 全部答对！你是真正的营造师！</p>
                    <button
                      onClick={handleGetBadge}
                      className="px-5 py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white rounded-lg text-sm font-bold transition-all shadow-lg"
                    >
                      领取营造师徽章 →
                    </button>
                  </div>
                ) : (
                  <div>
                    <p className="text-yellow-400 text-sm mb-2">
                      答对 {quizAnswers.filter((a, i) => (a === 1) === quizQuestions[i].answer).length}/3 题
                    </p>
                    <button
                      onClick={() => { setQuizAnswers([]); }}
                      className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm transition-colors"
                    >
                      🔄 重新答题
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 徽章 */}
      {showBadge && (
        <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/60 backdrop-blur-sm">
          <div id="badge-card" className="bg-gradient-to-br from-amber-900 via-amber-950 to-stone-900 rounded-xl p-6 max-w-xs mx-4 text-center border-2 border-amber-500/40 shadow-2xl shadow-amber-900/30">
            <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/30">
              <span className="text-3xl">🏅</span>
            </div>
            <h3 className="text-xl font-bold text-amber-400 mb-1">桥韵营造师</h3>
            <p className="text-amber-200/60 text-xs mb-1">Bridge &amp; Culture Guardian</p>
            <div className="border-t border-amber-600/30 my-3" />
            <div className="space-y-1 mb-3">
              <div className="flex justify-between text-xs">
                <span className="text-amber-300/60">编号</span>
                <span className="text-amber-200 font-mono">{badgeNo}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-amber-300/60">斗拱</span>
                <span className="text-amber-200">{config.name}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-amber-300/60">日期</span>
                <span className="text-amber-200">{new Date().toLocaleDateString('zh-CN')}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-amber-300/60">认证</span>
                <span className="text-green-400">✓ 已通过</span>
              </div>
            </div>
            <div className="border-t border-amber-600/30 my-3" />
            <p className="text-white/90 text-sm mb-1">
              我在桥韵千载拼出了第一朵斗拱
            </p>
            <p className="text-amber-300/60 text-xs mb-4">
              不用一钉一卯，屹立千年
            </p>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded flex items-center justify-center">
                <span className="text-white/40 text-xs">二维码</span>
              </div>
              <div className="text-left">
                <p className="text-white/50 text-[10px]">桥韵千载 · 古桥数字守护</p>
                <p className="text-white/30 text-[9px]">扫码体验更多古桥与斗拱</p>
              </div>
            </div>
            <div className="flex gap-2 justify-center">
              <button
                onClick={() => {
                  alert('📸 长按徽章区域保存图片\n分享到朋友圈或小红书，让更多人看到古桥之美！');
                }}
                className="px-5 py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white rounded-lg text-sm font-bold transition-all shadow-lg"
              >
                📸 保存分享
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm transition-colors"
              >
                🔄 再拼一次
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
