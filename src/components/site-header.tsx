'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motionTokens, springs } from '@/lib/motion';

const navLinks: Array<{ href: string; label: string; exactMatch?: boolean }> = [
  { href: '/bridges', label: '古桥模型' },
  { href: '/lab', label: '参数实验室' },
  { href: '/dougong', label: '斗拱榫卯' },
  { href: '/interact', label: '互动体验' },
  { href: '/about', label: '研究说明' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const goBack = () => {
    if (window.history.length > 1) {
      router.back();
      return;
    }
    router.push('/');
  };

  const isActive = (href: string, exactMatch = false) => {
    if (exactMatch) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
          {pathname !== '/' && (
            <button
              type="button"
              onClick={goBack}
              className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full border border-border/70 px-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-1.5 sm:px-3"
              aria-label="返回上一页"
            >
              <ArrowLeft className="h-4 w-4" />
              返回
            </button>
          )}
          <Link href="/" className="flex min-w-0 shrink items-center gap-2" aria-label="返回桥韵千载 V2 首页">
            <span className="whitespace-nowrap text-lg font-bold tracking-tight text-foreground">桥韵千载</span>
            <span className="rounded-full bg-amber-700/90 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">V2</span>
            <span className="hidden text-[10px] leading-tight text-muted-foreground xl:inline-block">
              古桥三维模型与结构互动
            </span>
          </Link>
        </div>

        <nav className="hidden items-center gap-1 md:flex" aria-label="主导航">
          {navLinks.map((link) => {
            const active = isActive(link.href, link.exactMatch);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative isolate rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="site-nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-primary/10"
                    transition={reduceMotion ? { duration: motionTokens.duration.instant } : springs.snappy}
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        <motion.button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:hidden"
          aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
          transition={springs.snappy}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            className="border-t border-border/40 bg-background md:hidden"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: motionTokens.duration.fast, ease: motionTokens.easing.smooth }}
          >
            <nav className="container mx-auto flex flex-col gap-1 px-4 py-3" aria-label="移动端主导航">
              {navLinks.map((link) => {
                const active = isActive(link.href, link.exactMatch);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'block rounded-md px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                      active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted'
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
