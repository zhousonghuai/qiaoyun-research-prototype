'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Home, MapPin, Share2, Award, Compass, Download, Camera, Cloud, Smartphone } from 'lucide-react';
import { supabase, isDatabaseConfigured } from '@/lib/supabase';

// 12座桥的集章索引（仅用于互动体验，尺寸和坐标不进入研究模型）
const BRIDGE_SEALS = [
  { id: 'zhaozhou', name: '赵州桥', dynasty: '隋', length: 50.82, province: '河北', lat: 37.75, lng: 114.77 },
  { id: 'lugou', name: '卢沟桥', dynasty: '金', length: 266.5, province: '北京', lat: 39.85, lng: 116.21 },
  { id: 'luoyang', name: '洛阳桥', dynasty: '宋', length: 834, province: '福建', lat: 24.94, lng: 118.69 },
  { id: 'guangji', name: '广济桥', dynasty: '宋', length: 518, province: '广东', lat: 23.66, lng: 116.63 },
  { id: 'jinshui', name: '金水桥', dynasty: '明', length: 30, province: '北京', lat: 39.91, lng: 116.39 },
  { id: 'baodai', name: '宝带桥', dynasty: '唐', length: 317, province: '江苏', lat: 31.27, lng: 120.68 },
  { id: 'duanqiao', name: '断桥', dynasty: '唐', length: 8.8, province: '浙江', lat: 30.26, lng: 120.15 },
  { id: 'chengyang', name: '程阳风雨桥', dynasty: '清', length: 76, province: '广西', lat: 25.93, lng: 109.18 },
  { id: 'taishun', name: '泰顺飞虹桥', dynasty: '宋', length: 26, province: '浙江', lat: 27.56, lng: 119.72 },
  { id: 'anping', name: '安平桥', dynasty: '宋', length: 2255, province: '福建', lat: 24.68, lng: 118.49 },
  { id: 'fengyu', name: '镇国寺桥', dynasty: '清', length: 15, province: '浙江', lat: 27.89, lng: 119.55 },
  { id: 'xiazao', name: '下灶桥', dynasty: '宋', length: 12, province: '广东', lat: 23.35, lng: 116.32 },
];

// 成就里程碑
const MILESTONES = [
  { count: 1, title: '初遇虹桥', desc: '盖上第一枚印章，开始古桥之旅' },
  { count: 3, title: '三桥过客', desc: '足迹遍及三座古桥' },
  { count: 5, title: '五桥行者', desc: '半程达成，古桥爱好者认证' },
  { count: 7, title: '桥上行者', desc: '跨越七桥，阅尽千年虹影' },
  { count: 10, title: '虹桥知己', desc: '十桥在手，古桥百科全书' },
  { count: 12, title: '桥韵知音', desc: '集齐全部12枚印章，古桥守护者' },
];

interface StampData {
  bridgeId: string;
  date: string;
  isSelfCheck: boolean;
}

interface StampRow {
  bridge_id: string;
  stamp_date: string;
  is_self_check: boolean;
}

export default function PassportClient() {
  const [nickname, setNickname] = useState('');
  const [stamps, setStamps] = useState<StampData[]>([]);
  const [showNicknameInput, setShowNicknameInput] = useState(false);
  const [showStampAnimation, setShowStampAnimation] = useState<string | null>(null);
  const [showAchievement, setShowAchievement] = useState(false);
  const [currentAchievement, setCurrentAchievement] = useState<typeof MILESTONES[0] | null>(null);
  const [userId, setUserId] = useState<string>('');
  const [isCloudSynced, setIsCloudSynced] = useState(false);
  const dbReady = isDatabaseConfigured();
  const passportRef = useRef<HTMLDivElement>(null);

  // 初始化用户ID（本地或云端）
  useEffect(() => {
    const initUser = async () => {
      let savedUserId = localStorage.getItem('passport-user-id');
      
      if (dbReady && !savedUserId) {
        // 生成一个匿名ID并上传到 Supabase
        const anonId = 'user_' + Math.random().toString(36).substring(2, 12);
        savedUserId = anonId;
        localStorage.setItem('passport-user-id', anonId);
      } else if (!savedUserId) {
        savedUserId = 'local_' + Math.random().toString(36).substring(2, 12);
        localStorage.setItem('passport-user-id', savedUserId);
      }
      
      setUserId(savedUserId || '');
      
      // 加载数据
      const savedNickname = localStorage.getItem('passport-nickname');
      const savedStamps = localStorage.getItem('passport-stamps');
      
      if (dbReady) {
        try {
          const { data, error } = await supabase!
            .from('passport_stamps')
            .select('*')
            .eq('user_id', savedUserId);
          
          if (!error && data && data.length > 0) {
            // 云端数据优先
            const cloudStamps = data.map((row: StampRow) => ({
              bridgeId: row.bridge_id,
              date: row.stamp_date,
              isSelfCheck: row.is_self_check,
            }));
            setStamps(cloudStamps);
            setIsCloudSynced(true);
          } else if (savedStamps) {
            // 迁移本地数据到云端
            try {
              const localStamps = JSON.parse(savedStamps) as StampData[];
              if (localStamps.length > 0) {
                await supabase!.from('passport_stamps').insert(
                  localStamps.map(s => ({
                    user_id: savedUserId,
                    bridge_id: s.bridgeId,
                    stamp_date: s.date,
                    is_self_check: s.isSelfCheck,
                  }))
                );
                setIsCloudSynced(true);
              }
              setStamps(localStamps);
            } catch { /* ignore */ }
          }
        } catch {
          // Supabase 失败，降级本地
          if (savedStamps) {
            try { setStamps(JSON.parse(savedStamps)); } catch { /* ignore */ }
          }
        }
      } else {
        if (savedNickname) setNickname(savedNickname);
        if (savedStamps) {
          try { setStamps(JSON.parse(savedStamps)); } catch { /* ignore */ }
        }
      }
      
      if (savedNickname) setNickname(savedNickname);
    };
    initUser();
  }, []);

  const saveStamps = useCallback(async (newStamps: StampData[]) => {
    setStamps(newStamps);
    localStorage.setItem('passport-stamps', JSON.stringify(newStamps));
    
    // 同步到 Supabase
    if (dbReady && userId && !userId.startsWith('local_')) {
      try {
        const lastStamp = newStamps[newStamps.length - 1];
        if (lastStamp) {
          await supabase!.from('passport_stamps').insert({
            user_id: userId,
            bridge_id: lastStamp.bridgeId,
            stamp_date: lastStamp.date,
            is_self_check: lastStamp.isSelfCheck,
          });
          setIsCloudSynced(true);
        }
      } catch {
        console.warn('Cloud sync failed, data saved locally');
      }
    }
  }, [userId]);

  const handleSaveNickname = (name: string) => {
    setNickname(name);
    localStorage.setItem('passport-nickname', name);
    setShowNicknameInput(false);
  };

  const addStamp = useCallback((bridgeId: string, isSelfCheck: boolean) => {
    const newStamp: StampData = {
      bridgeId,
      date: new Date().toLocaleDateString('zh-CN'),
      isSelfCheck,
    };
    const newStamps = [...stamps, newStamp];
    saveStamps(newStamps);
    setShowStampAnimation(bridgeId);
    setTimeout(() => setShowStampAnimation(null), 1500);

    // 检查成就
    const milestone = MILESTONES.find(m => m.count === newStamps.length);
    if (milestone) {
      setTimeout(() => {
        setCurrentAchievement(milestone);
        setShowAchievement(true);
      }, 1800);
    }
  }, [saveStamps, stamps]);

  const handleStamp = useCallback((bridgeId: string) => {
    if (stamps.find(s => s.bridgeId === bridgeId)) return;
    
    // 尝试获取定位
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const bridge = BRIDGE_SEALS.find(b => b.id === bridgeId);
          if (bridge) {
            const distance = getDistance(
              position.coords.latitude, position.coords.longitude,
              bridge.lat, bridge.lng
            );
            const isSelfCheck = distance > 2;
            addStamp(bridgeId, isSelfCheck);
          }
        },
        () => {
          // 定位失败，允许自助盖章
          addStamp(bridgeId, true);
        },
        { timeout: 5000 }
      );
    } else {
      addStamp(bridgeId, true);
    }
  }, [addStamp, stamps]);

  const hasStamp = (bridgeId: string) => stamps.some(s => s.bridgeId === bridgeId);
  const getStamp = (bridgeId: string) => stamps.find(s => s.bridgeId === bridgeId);

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-amber-50/30 dark:from-stone-950 dark:to-amber-950/10 pb-20">
      {/* 导航 */}
      <div className="container mx-auto px-4 pt-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" />
              首页
            </Button>
          </Link>
        </div>
      </div>

      {/* 护照封面 */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="overflow-hidden border-2 border-amber-600/30 bg-gradient-to-br from-amber-50 via-stone-50 to-amber-100/50 dark:from-amber-950/40 dark:via-stone-900 dark:to-amber-950/30">
            <CardContent className="p-8 text-center">
              {/* 封面装饰 */}
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-red-700 to-red-900 flex items-center justify-center shadow-lg shadow-red-900/20 border-2 border-amber-400/30">
                <Compass className="w-10 h-10 text-amber-200" />
              </div>
              
              <h1 className="text-3xl font-bold text-amber-900 dark:text-amber-200 mb-1" style={{ fontFamily: 'serif' }}>
                桥韵千载 · 桥旅护照
              </h1>
              <p className="text-amber-700/60 dark:text-amber-400/60 text-sm mb-6">Bridge Travel Passport</p>

              {/* 持有人 */}
              <div className="flex items-center justify-center gap-3 mb-6">
                {nickname ? (
                  <div className="flex items-center gap-2">
                    <span className="text-amber-800/70 dark:text-amber-300/70 text-sm">持有人</span>
                    <span className="text-lg font-bold text-amber-900 dark:text-amber-200">{nickname}</span>
                    <button onClick={() => setShowNicknameInput(true)} className="text-xs text-amber-600 hover:underline">修改</button>
                  </div>
                ) : (
                  <Button onClick={() => setShowNicknameInput(true)} variant="outline" size="sm" className="border-amber-400/50 text-amber-700">
                    填写昵称
                  </Button>
                )}
              </div>

              {/* 进度 */}
              <div className="flex items-center justify-center gap-6">
                <div>
                  <div className="text-4xl font-bold text-red-800 dark:text-red-400">{stamps.length}</div>
                  <div className="text-xs text-amber-700/60 dark:text-amber-400/60">已盖章</div>
                </div>
                <div className="w-px h-10 bg-amber-300/30" />
                <div>
                  <div className="text-4xl font-bold text-amber-800/40 dark:text-amber-400/40">13</div>
                  <div className="text-xs text-amber-700/60 dark:text-amber-400/60">总计</div>
                </div>
              </div>

              {/* 进度条 */}
              <div className="mt-4 h-2 bg-amber-200/30 dark:bg-amber-900/30 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-red-700 to-red-500 rounded-full transition-all duration-700"
                  style={{ width: `${(stamps.length / 13) * 100}%` }}
                />
              </div>

              {/* 云同步状态 */}
              {dbReady && (
                <div className="mt-3 flex items-center justify-center gap-1.5">
                  {isCloudSynced ? (
                    <>
                      <Cloud className="w-3 h-3 text-emerald-500" />
                      <span className="text-[10px] text-emerald-600">已云端同步</span>
                    </>
                  ) : (
                    <>
                      <Smartphone className="w-3 h-3 text-amber-500" />
                      <span className="text-[10px] text-amber-600">仅本地存储</span>
                    </>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 昵称输入弹窗 */}
      {showNicknameInput && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <Card className="w-full max-w-sm mx-4">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold mb-4">填写护照昵称</h3>
              <input
                type="text"
                maxLength={12}
                placeholder="你的昵称"
                className="w-full px-3 py-2 border rounded-md bg-background"
                defaultValue={nickname}
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSaveNickname((e.target as HTMLInputElement).value);
                  }
                }}
              />
              <div className="flex gap-2 mt-4">
                <Button onClick={() => setShowNicknameInput(false)} variant="outline" className="flex-1">取消</Button>
                <Button onClick={() => {
                  const input = document.querySelector('input[placeholder="你的昵称"]') as HTMLInputElement;
                  if (input?.value) handleSaveNickname(input.value);
                }} className="flex-1">保存</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* 印章网格 */}
      <div className="container mx-auto px-4 py-6">
        <h2 className="text-xl font-bold mb-6 text-center">印章册</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {BRIDGE_SEALS.map((bridge) => {
            const stamped = hasStamp(bridge.id);
            const stamp = getStamp(bridge.id);
            const isAnimating = showStampAnimation === bridge.id;
            
            return (
              <div key={bridge.id} className="relative">
                <button
                  onClick={() => !stamped && handleStamp(bridge.id)}
                  className={`w-full aspect-square rounded-xl border-2 flex flex-col items-center justify-center p-3 transition-all ${
                    stamped
                      ? 'border-red-700/40 bg-red-50/50 dark:bg-red-950/20'
                      : 'border-dashed border-amber-300/50 bg-white/50 dark:bg-stone-900/50 hover:border-amber-400 hover:bg-amber-50/50 dark:hover:bg-amber-950/20'
                  } ${isAnimating ? 'animate-bounce' : ''}`}
                >
                  {stamped ? (
                    <>
                      {/* 已盖章 - 朱红篆印风格 */}
                      <div className={`w-14 h-14 rounded-lg border-2 border-red-800/60 flex items-center justify-center bg-red-100/30 dark:bg-red-900/20 ${isAnimating ? 'scale-125' : ''} transition-transform`}>
                        <span className="text-red-800 dark:text-red-400 font-bold text-sm text-center leading-tight" style={{ fontFamily: 'serif' }}>
                          {bridge.name.slice(0, 3)}
                        </span>
                      </div>
                      <span className="text-xs text-amber-800/70 dark:text-amber-300/70 mt-2 font-medium">{bridge.name}</span>
                      <span className="text-[10px] text-amber-600/50 dark:text-amber-400/40">{stamp?.date}</span>
                      {stamp?.isSelfCheck && (
                        <span className="text-[9px] text-amber-500/40">自助打卡</span>
                      )}
                    </>
                  ) : (
                    <>
                      {/* 未盖章 */}
                      <div className="w-14 h-14 rounded-lg border-2 border-dashed border-amber-300/30 flex items-center justify-center">
                        <span className="text-amber-400/40 text-xs">待行</span>
                      </div>
                      <span className="text-xs text-amber-700/50 dark:text-amber-400/50 mt-2">{bridge.name}</span>
                      <span className="text-[10px] text-amber-500/30">{bridge.dynasty} · {bridge.province}</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 成就里程碑 */}
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-xl font-bold mb-6 text-center">桥旅成就</h2>
        <div className="max-w-2xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-3">
          {MILESTONES.map((m) => {
            const achieved = stamps.length >= m.count;
            return (
              <div
                key={m.count}
                className={`rounded-xl border p-4 text-center transition-all ${
                  achieved
                    ? 'border-amber-400/50 bg-amber-50/50 dark:bg-amber-950/20'
                    : 'border-stone-200/50 dark:border-stone-800/50 bg-stone-50/30 dark:bg-stone-900/20 opacity-50'
                }`}
              >
                <Award className={`w-8 h-8 mx-auto mb-2 ${achieved ? 'text-amber-500' : 'text-stone-300 dark:text-stone-700'}`} />
                <div className={`text-sm font-bold ${achieved ? 'text-amber-800 dark:text-amber-300' : 'text-stone-400'}`}>
                  {m.title}
                </div>
                <div className="text-[10px] text-stone-500 mt-1">{m.count}枚印章</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 分享与收口 */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto text-center space-y-4">
          {/* 生成分享卡片 */}
          {stamps.length > 0 && (
            <Card className="overflow-hidden border-2 border-amber-400/30 bg-gradient-to-br from-amber-50 to-stone-50 dark:from-amber-950/30 dark:to-stone-900">
              <CardContent className="p-5">
                <h3 className="text-sm font-bold text-amber-800 dark:text-amber-300 mb-3">生成分享卡片</h3>
                <div className="bg-white dark:bg-stone-800 rounded-lg p-4 mb-3 border border-amber-200/50">
                  <div className="text-xs text-stone-500 mb-2">📜 桥韵千载 · 桥旅护照</div>
                  <div className="text-2xl font-bold text-red-700 mb-1">{stamps.length} / 13</div>
                  <div className="text-xs text-stone-600">
                    {stamps.map(s => {
                      const bridge = BRIDGE_SEALS.find(b => b.id === s.bridgeId);
                      return bridge ? bridge.name : '';
                    }).filter(Boolean).join(' · ')}
                  </div>
                  {nickname && <div className="text-xs text-amber-700 mt-2">—— {nickname}</div>}
                  {currentAchievement && stamps.length >= currentAchievement.count && (
                    <div className="text-xs text-amber-600 mt-1">🏆 {currentAchievement.title}</div>
                  )}
                </div>
                <Button 
                  className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white text-sm"
                  onClick={() => {
                    const shareText = `🏯 桥韵千载 · 桥旅护照\n\n我已在 ${stamps.length} 座国宝级古桥盖章！\n${stamps.map(s => BRIDGE_SEALS.find(b => b.id === s.bridgeId)?.name).filter(Boolean).join(' · ')}\n\n${currentAchievement && stamps.length >= currentAchievement.count ? `🏆 达成成就：${currentAchievement.title}\n` : ''}快来集齐13枚古桥印章！`;
                    
                    if (navigator.share) {
                      navigator.share({
                        title: '桥韵千载 · 桥旅护照',
                        text: shareText,
                        url: window.location.href,
                      });
                    } else {
                      navigator.clipboard.writeText(shareText + '\n' + window.location.href).then(() => {
                        alert('分享文案已复制到剪贴板！');
                      });
                    }
                  }}
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  分享我的足迹
                </Button>
              </CardContent>
            </Card>
          )}
          {stamps.length === 0 && (
            <Button 
              className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: '桥韵千载 · 桥旅护照',
                    text: '我在桥韵千载集章打卡古桥，你也来试试！',
                    url: window.location.href,
                  });
                }
              }}
            >
              <Share2 className="w-4 h-4 mr-2" />
              分享给朋友
            </Button>
          )}
          <div className="flex gap-3">
            <Link href="/bridges" className="flex-1">
              <Button variant="outline" className="w-full">继续探索古桥</Button>
            </Link>
            <Link href="/about" className="flex-1">
              <Button variant="ghost" className="w-full">了解研究口径</Button>
            </Link>
          </div>
        </div>
      </div>

      {/* 成就弹窗 */}
      {showAchievement && currentAchievement && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <Card className="w-full max-w-sm mx-4 border-2 border-amber-400/50 bg-gradient-to-br from-amber-50 to-stone-50 dark:from-amber-950/50 dark:to-stone-900">
            <CardContent className="p-8 text-center">
              <Award className="w-16 h-16 mx-auto mb-4 text-amber-500" />
              <h3 className="text-2xl font-bold text-amber-800 dark:text-amber-300 mb-2">
                {currentAchievement.title}
              </h3>
              <p className="text-amber-700/70 dark:text-amber-400/70 text-sm mb-6">
                {currentAchievement.desc}
              </p>
              <Button onClick={() => setShowAchievement(false)} className="bg-amber-600 hover:bg-amber-500 text-white">
                继续集章
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

// 计算两点间距离（km）
function getDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
