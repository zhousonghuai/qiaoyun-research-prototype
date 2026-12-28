import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// 安全配置常量
const SECURITY_CONFIG = {
  // Content Security Policy 配置
  csp: {
    'default-src': ["'self'"],
    'script-src': [
      "'self'",
      "'unsafe-inline'", // Next.js 需要
      "'unsafe-eval'", // 开发环境可能需要
      'https://lf-coze-web-cdn.coze.cn',
    ],
    'style-src': [
      "'self'",
      "'unsafe-inline'", // Tailwind CSS 需要
    ],
    'img-src': [
      "'self'",
      'data:',
      'blob:',
      'https://lf-coze-web-cdn.coze.cn',
      'https://integration.coze.cn',
    ],
    'font-src': ["'self'", 'data:'],
    'connect-src': [
      "'self'",
      'https://api.coze.cn',
      'https://integration.coze.cn',
      'https://lf-coze-web-cdn.coze.cn',
      // Supabase 仅在部署者显式配置时加入 CSP，不再回退到原项目数据库。
      ...(process.env.NEXT_PUBLIC_SUPABASE_URL
        ? [process.env.NEXT_PUBLIC_SUPABASE_URL.replace(/\/$/, '')]
        : []),
    ],
    'frame-ancestors': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
    'object-src': ["'none'"],
  },
  // 允许的请求来源
  allowedOrigins: [
    'https://0e512071-5668-44d8-afe7-672a217c1f52.dev.coze.site',
    'https://dev.coze.site',
    'https://coze.cn',
    'https://code.coze.cn',
  ],
  // 敏感路径（需要额外保护）
  sensitivePaths: ['/api/admin', '/api/internal'],
};

// 构建 CSP 字符串
function buildCSPHeader(): string {
  return Object.entries(SECURITY_CONFIG.csp)
    .map(([key, values]) => `${key} ${values.join(' ')}`)
    .join('; ');
}

// IP 地址检测
function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIP = request.headers.get('x-real-ip');
  
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  if (realIP) {
    return realIP;
  }
  return 'unknown';
}

// User-Agent 验证
function isValidUserAgent(userAgent: string | null): boolean {
  if (!userAgent) return false;
  
  // 检测明显的恶意 User-Agent
  const maliciousPatterns = [
    /sqlmap/i,
    /nmap/i,
    /nikto/i,
    /masscan/i,
    /zgrab/i,
    /gobuster/i,
    /dirbuster/i,
    /wpscan/i,
    /burp/i,
    /owasp/i,
  ];
  
  return !maliciousPatterns.some(pattern => pattern.test(userAgent));
}

// 请求路径安全检查
function isPathSafe(pathname: string): boolean {
  // 检测路径遍历攻击
  const dangerousPatterns = [
    /\.\./,           // 路径遍历
    /%2e%2e/i,        // URL 编码的路径遍历
    /%252e/i,         // 双重编码
    /\0/,             // 空字节
    /\/etc\/passwd/i, // 敏感文件
    /\/proc\//i,      // 系统信息
    /\\/,             // Windows 路径分隔符
  ];
  
  return !dangerousPatterns.some(pattern => pattern.test(pathname));
}

// SQL 注入检测（基础检测）
function detectSQLInjection(input: string): boolean {
  const sqlPatterns = [
    /(\bunion\b.*\bselect\b)/i,
    /(\bselect\b.*\bfrom\b)/i,
    /(\binsert\b.*\binto\b)/i,
    /(\bdelete\b.*\bfrom\b)/i,
    /(\bdrop\b.*\btable\b)/i,
    /(\bupdate\b.*\bset\b)/i,
    /(--|\#|\/\*)/,  // SQL 注释
    /('|")\s*(or|and)\s*('|")/i,
    /('|")\s*=\s*('|")/,  // 字符串比较
  ];
  
  return sqlPatterns.some(pattern => pattern.test(input));
}

// XSS 检测（基础检测）
function detectXSS(input: string): boolean {
  const xssPatterns = [
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    /javascript:/gi,
    /on\w+\s*=/gi,  // 事件处理器
    /<iframe/gi,
    /<object/gi,
    /<embed/gi,
    /<svg\b[^>]*\bon\w+/gi,
    /data:\s*text\/html/gi,
  ];
  
  return xssPatterns.some(pattern => pattern.test(input));
}

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const userAgent = request.headers.get('user-agent');
  const method = request.method;
  
  // 1. User-Agent 验证
  if (!isValidUserAgent(userAgent)) {
    console.warn(`[Security] Blocked suspicious User-Agent from ${getClientIP(request)}`);
    return new NextResponse('Forbidden', { status: 403 });
  }
  
  // 2. 路径安全检查
  if (!isPathSafe(pathname)) {
    console.warn(`[Security] Blocked dangerous path attempt: ${pathname}`);
    return new NextResponse('Bad Request', { status: 400 });
  }
  
  // 3. 查询参数安全检查
  for (const [key, value] of searchParams.entries()) {
    if (detectSQLInjection(value) || detectXSS(value)) {
      console.warn(`[Security] Blocked malicious query param: ${key}=${value}`);
      return new NextResponse('Bad Request', { status: 400 });
    }
  }
  
  // 4. 敏感路径额外保护
  if (SECURITY_CONFIG.sensitivePaths.some(path => pathname.startsWith(path))) {
    // 检查来源
    const origin = request.headers.get('origin');
    const referer = request.headers.get('referer');
    
    if (origin && !SECURITY_CONFIG.allowedOrigins.some(allowed => origin.includes(allowed.replace('https://', '')))) {
      console.warn(`[Security] Blocked cross-origin access to sensitive path: ${pathname}`);
      return new NextResponse('Forbidden', { status: 403 });
    }
  }
  
  // 5. 请求体大小限制（对于有请求体的方法）
  if (['POST', 'PUT', 'PATCH'].includes(method)) {
    const contentLength = request.headers.get('content-length');
    const maxSize = 10 * 1024 * 1024; // 10MB
    
    if (contentLength && parseInt(contentLength) > maxSize) {
      console.warn(`[Security] Blocked oversized request: ${contentLength} bytes`);
      return new NextResponse('Payload Too Large', { status: 413 });
    }
  }
  
  // 创建响应
  const response = NextResponse.next();
  
  // 6. 添加安全响应头
  const csp = buildCSPHeader();
  
  // Content-Security-Policy
  response.headers.set('Content-Security-Policy', csp);
  
  // X-Frame-Options - 防止点击劫持
  response.headers.set('X-Frame-Options', 'DENY');
  
  // X-Content-Type-Options - 防止 MIME 类型嗅探
  response.headers.set('X-Content-Type-Options', 'nosniff');
  
  // X-XSS-Protection - XSS 过滤（旧浏览器兼容）
  response.headers.set('X-XSS-Protection', '1; mode=block');
  
  // Referrer-Policy - 控制 Referer 信息
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  // Permissions-Policy - 限制浏览器功能
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()'
  );
  
  // Strict-Transport-Security - HSTS（仅在生产环境）
  if (process.env.NODE_ENV === 'production') {
    response.headers.set(
      'Strict-Transport-Security',
      'max-age=31536000; includeSubDomains; preload'
    );
  }
  
  // Cache-Control - 敏感页面禁止缓存
  if (pathname.includes('/api/') || pathname.includes('/admin')) {
    response.headers.set(
      'Cache-Control',
      'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0'
    );
    response.headers.set('Pragma', 'no-cache');
    response.headers.set('Expires', '0');
  }
  
  // 添加请求 ID（用于追踪）
  const requestId = crypto.randomUUID();
  response.headers.set('X-Request-ID', requestId);
  
  // 添加安全相关的响应头
  response.headers.set('X-Permitted-Cross-Domain-Policies', 'none');
  
  return response;
}

// 配置中间件匹配路径
export const config = {
  matcher: [
    /*
     * 匹配所有请求路径，除了以下情况：
     * - _next/static (静态文件)
     * - _next/image (图片优化文件)
     * - favicon.ico (网站图标)
     * - 公共资源文件
     */
    '/((?!_next/static|_next/image|favicon.ico|public/).*)',
  ],
};
