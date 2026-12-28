'use client';

import { useRef } from 'react';

interface BuilderBadgeProps {
  open: boolean;
  onClose: () => void;
}

export default function BuilderBadgeModal({ open, onClose }: BuilderBadgeProps) {
  const badgeRef = useRef<HTMLDivElement>(null);

  if (!open) return null;

  const badgeId = 'QY-RESEARCH-DEMO';
  const today = '研究演示 · 非职业认证';

  const handleSave = () => {
    // 提示保存
    alert('这是研究原型的互动徽章，不代表职业资格或正式认证。');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div
        ref={badgeRef}
        className="max-w-xs w-full rounded-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 徽章 */}
        <div className="bg-gradient-to-b from-amber-900 via-amber-800 to-amber-950 p-8 text-center border border-amber-600/30 rounded-xl">
          <div className="text-6xl mb-2">🏅</div>
          <div className="text-2xl font-bold text-amber-300 mb-1" style={{ fontFamily: "'Noto Serif SC', serif" }}>
            桥韵营造师
          </div>
          <div className="border-t border-amber-600/30 my-3" />
          <div className="text-amber-200/80 text-xs mb-1">
            编号：{badgeId}
          </div>
          <div className="text-amber-200/80 text-xs mb-2">
            颁发日期：{today}
          </div>
          <div className="w-16 h-16 mx-auto my-2 bg-amber-950/50 rounded-full flex items-center justify-center border border-amber-500/30">
            <svg viewBox="0 0 40 40" className="w-10 h-10">
              <path d="M20 5 L25 15 L36 16 L28 24 L30 36 L20 30 L10 36 L12 24 L4 16 L15 15Z" fill="#c4956a" opacity="0.8"/>
            </svg>
          </div>
          <p className="text-white/90 text-sm mt-2">
            我在桥韵千载拼出了第一朵斗拱
          </p>
          <p className="text-amber-300/70 text-xs mt-1">
            不用一钉一卯，屹立千年
          </p>
          <div className="text-amber-400/50 text-xs mt-4">
            桥韵千载 · 古桥结构科普与可追溯模型
          </div>
        </div>

        {/* 按钮 */}
        <div className="flex gap-2 mt-3">
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-sm transition-colors"
          >
            📸 保存图片 · 分享
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white/80 rounded-lg text-sm transition-colors"
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );
}
