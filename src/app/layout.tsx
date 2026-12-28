import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { Inspector } from 'react-dev-inspector';

import { SiteHeader } from '@/components/site-header';
import './globals.css';

// 安全相关的 Meta 标签
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5, // 允许一定程度的缩放，但限制最大值
  userScalable: true, // 保持可访问性
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f5f0' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a2e' },
  ],
};

const siteDomain = process.env.COZE_PROJECT_DOMAIN_DEFAULT || '';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  || (siteDomain ? (siteDomain.startsWith('http') ? siteDomain : `https://${siteDomain}`) : 'http://localhost:5000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // 基础信息
  title: {
    default: '桥韵千载 V2——AI+古桥结构学习实验室',
    template: '%s | 桥韵千载',
  },
  description:
    '桥韵千载 V2：以“观察—预测—解释—迁移”为核心的 AI+结构学习实验室，包含参数实验室、苏格拉底导师与本机学习档案。',
  keywords: [
    '桥韵千载',
    '中国古代桥梁',
    '赵州桥',
    '卢沟桥',
    '桥梁结构',
    '力学分析',
    '3D可视化',
    '文化遗产保护',
    '古建筑数字化',
    'AI学习',
    '智能导师',
    '数字人文',
    '科学传播',
    '古桥保护',
    '扣子编程',
    'Coze Code',
    'Vibe Coding',
    'AI 编程',
  ],
  authors: [{ name: 'Coze Code Team', url: 'https://code.coze.cn' }],
  generator: 'Coze Code',
  creator: 'Coze Code',
  publisher: 'Coze Code',
  
  // robots 配置
  robots: {
    index: true,
    follow: true,
    noarchive: false,
    noimageindex: false,
    'max-snippet': -1,
    'max-image-preview': 'large',
    'max-video-preview': -1,
  },
  
  // Open Graph
  openGraph: {
    title: '桥韵千载 V2——AI+古桥结构学习实验室',
    description:
      '桥韵千载 V2：以“观察—预测—解释—迁移”为核心的 AI+结构学习实验室，包含参数实验室、苏格拉底导师与本机学习档案。',
    url: 'https://code.coze.cn',
    siteName: '桥韵千载',
    locale: 'zh_CN',
    type: 'website',
  },
  
  // Twitter
  twitter: {
    card: 'summary_large_image',
    title: '桥韵千载 V2——AI+古桥结构学习实验室',
    description:
      '桥韵千载 V2：以“观察—预测—解释—迁移”为核心的 AI+结构学习实验室，包含参数实验室、苏格拉底导师与本机学习档案。',
  },
  
  // 分类
  category: 'education',
  
  // 格式检测（安全相关）
  formatDetection: {
    email: false, // 禁止自动识别邮箱
    address: false, // 禁止自动识别地址
    telephone: false, // 禁止自动识别电话
    date: false, // 禁止自动识别日期
  },
  
  // 其他安全相关 meta
  other: {
    // 防止 iOS Safari 自动识别电话号码
    'format-detection': 'telephone=no',
    // 防止 IE 的兼容模式
    'msapplication-TileColor': '#1a1a2e',
    // 移动端 IE 的安全设置
    'msapplication-tap-highlight': 'no',
  },
  
  // 图标配置
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/favicon.ico`,
    shortcut: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/favicon.ico`,
  },
  
  // 替代语言（如果有多语言支持）
  alternates: {
    canonical: 'https://code.coze.cn',
  },
  
  // 应用信息
  applicationName: '桥韵千载',
  appleWebApp: {
    capable: true,
    title: '桥韵千载',
    statusBarStyle: 'black-translucent',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.NODE_ENV === 'development';

  return (
    <html lang="zh-CN" className="dark">
      <head>
        {/* 安全相关的 meta 标签 */}
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        
        {/* DNS 预解析和预连接（性能优化） */}
        <link rel="dns-prefetch" href="https://lf-coze-web-cdn.coze.cn" />
        <link rel="dns-prefetch" href="https://api.coze.cn" />
        <link rel="dns-prefetch" href="https://integration.coze.cn" />
        
        {/* 预连接到关键域名 */}
        <link rel="preconnect" href="https://lf-coze-web-cdn.coze.cn" crossOrigin="anonymous" />
        
        {/* 沙箱模式（iframe 安全） */}
        {/* 注意：这些设置会由 middleware 动态设置，这里作为后备 */}
        
      </head>
      <body className="antialiased">
        {isDev && <Inspector />}
        <SiteHeader />
        {children}

        {/* 站点统计 & 版权 */}
        <footer className="border-t border-border bg-muted/20">
          {/* 页脚导航 */}
          <div className="max-w-6xl mx-auto px-4 pt-8 pb-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
              <div>
                <h4 className="font-bold text-foreground mb-3">V2 学习闭环</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link href="/lab" className="hover:text-foreground transition-colors">参数实验室</Link></li>
                  <li><Link href="/tutor" className="hover:text-foreground transition-colors">AI 学习舱</Link></li>
                  <li><Link href="/progress" className="hover:text-foreground transition-colors">本机学习档案</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-3">探索古桥</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link href="/bridges" className="hover:text-foreground transition-colors">古桥列表与模型</Link></li>
                  <li><Link href="/bridges/zhaozhou" className="hover:text-foreground transition-colors">赵州桥证据算例</Link></li>
                  <li><Link href="/passport" className="hover:text-foreground transition-colors">桥旅护照</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-3">互动体验</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link href="/dougong" className="hover:text-foreground transition-colors">🧩 榫卯馆</Link></li>
                  <li><Link href="/dougong/assembly" className="hover:text-foreground transition-colors">斗拱拼装</Link></li>
                  <li><Link href="/dougong/arch-build" className="hover:text-foreground transition-colors">拱券搭石</Link></li>
                  <li><Link href="/interact" className="hover:text-foreground transition-colors">🎮 互动体验馆</Link></li>
                  <li><Link href="/dougong/guess" className="hover:text-foreground transition-colors">桥影猜猜猜</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-3">研究说明</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link href="/about" className="hover:text-foreground transition-colors">证据与模型口径</Link></li>
                  <li><Link href="/feedback" className="hover:text-foreground transition-colors">意见反馈</Link></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="max-w-6xl mx-auto px-4 py-4 border-t border-border/50 flex flex-col items-center gap-3 text-xs text-muted-foreground">
            <p className="font-serif">桥韵千载 V2.0 · AI+结构学习实验室 · 保留 V1 研究基线</p>
          </div>
        </footer>
        
        {/* 客户端安全脚本 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // 防止 iframe 嵌套
              if (window.self !== window.top) {
                window.top.location = window.self.location;
              }
              
              // 禁用右键菜单（仅在生产环境）
              // 注意：这会影响用户体验，已禁用
              
              // 禁用开发者工具快捷键提示（可选）
              // document.addEventListener('keydown', function(e) {
              //   if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
              //     // 可以在这里记录日志或显示提示
              //   }
              // });
              
              // 控制台水印（生产环境警告）
              ${!isDev ? `
                console.log('%c安全警告', 'color: red; font-size: 40px; font-weight: bold;');
                console.log('%c此浏览器功能仅供开发者使用。如果有人告诉您复制/粘贴某些内容以启用某项功能或"入侵"某人的账户，这通常是欺诈行为。', 'font-size: 16px;');
              ` : ''}
            `,
          }}
        />
      </body>
    </html>
  );
}
