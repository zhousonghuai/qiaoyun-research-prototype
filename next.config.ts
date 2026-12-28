import type { NextConfig } from 'next';
import path from 'path';

const isGithubPages = process.env.GITHUB_PAGES === 'true';
const pagesBasePath = '/qiaoyun-research-prototype';

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: 'export' as const,
        basePath: pagesBasePath,
        assetPrefix: `${pagesBasePath}/`,
        trailingSlash: true,
      }
    : {}),
  // 输出文件追踪根目录
  // outputFileTracingRoot: path.resolve(__dirname, '../../'),
  
  // 允许的开发源
  allowedDevOrigins: ['*.dev.coze.site'],
  
  // 图片安全配置
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lf-coze-web-cdn.coze.cn',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'integration.coze.cn',
        pathname: '/**',
      },
    ],
    // 禁用外部图片优化（安全考虑）
    unoptimized: isGithubPages,
    // 图片大小限制
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  
  // 静态资源缓存配置
  async headers() {
    return [
      {
        // 应用于所有路由
        source: '/:path*',
        headers: [
          // 防止点击劫持
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          // 防止 MIME 类型嗅探
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          // XSS 保护
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          // Referrer 策略
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          // 权限策略
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
          },
          // 跨域策略
          {
            key: 'X-Permitted-Cross-Domain-Policies',
            value: 'none',
          },
          // Gzip/Brotli 压缩提示
          {
            key: 'Vary',
            value: 'Accept-Encoding',
          },
        ],
      },
      {
        // 静态资源长期缓存
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // 页面缓存配置
        source: '/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
      {
        // API 路由禁止缓存
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
          },
          {
            key: 'Pragma',
            value: 'no-cache',
          },
          {
            key: 'Expires',
            value: '0',
          },
        ],
      },
    ];
  },
  
  // 重定向配置（HTTP 到 HTTPS 在生产环境）
  async redirects() {
    return [];
  },
  
  // 禁用 x-powered-by 头
  poweredByHeader: false,
  
  // 严格模式
  reactStrictMode: true,
  
  // 编译优化
  compiler: {
    // 生产环境移除 console.log
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn'],
    } : false,
  },
  
  // 实验性功能
  experimental: {
    // 优化包导入（服务器组件优化）
    optimizePackageImports: ['lucide-react', '@react-three/fiber', '@react-three/drei', 'three'],
  },
  
  // 环境变量公开配置
  env: {
    NEXT_PUBLIC_APP_VERSION: process.env.npm_package_version || '1.0.0',
    NEXT_PUBLIC_BASE_PATH: isGithubPages ? pagesBasePath : '',
    NEXT_PUBLIC_SITE_URL: isGithubPages
      ? `https://zhousonghuai.github.io${pagesBasePath}`
      : '',
  },
};

export default nextConfig;
