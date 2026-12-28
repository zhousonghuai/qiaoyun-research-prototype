export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="flex flex-col items-center space-y-4">
        {/* 骨架屏动画 - 水墨风 */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-200/30 to-amber-100/10 dark:from-amber-800/20 dark:to-amber-900/10 animate-pulse" />
          <div className="absolute inset-2 rounded-full border-2 border-amber-300/20 dark:border-amber-700/20" />
          <div className="absolute inset-4 rounded-full border-2 border-primary/30 border-t-transparent animate-spin" />
        </div>
        <div className="space-y-2 text-center">
          <p className="text-muted-foreground text-sm font-serif">加载中...</p>
          <p className="text-xs text-muted-foreground/60 font-serif">数字守护千年古桥</p>
        </div>
      </div>
    </div>
  );
}
