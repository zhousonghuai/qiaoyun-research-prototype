/**
 * 安全工具库
 * 提供输入验证、XSS 防护、数据清理等安全功能
 */

// ==================== 输入验证 ====================

/**
 * 验证字符串输入
 */
export function validateString(
  input: unknown,
  options: {
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
    required?: boolean;
  } = {}
): { valid: boolean; sanitized: string; error?: string } {
  const { minLength = 0, maxLength = 10000, pattern, required = false } = options;
  
  // 空值检查
  if (input === null || input === undefined || input === '') {
    if (required) {
      return { valid: false, sanitized: '', error: '此字段为必填项' };
    }
    return { valid: true, sanitized: '' };
  }
  
  // 类型检查
  if (typeof input !== 'string') {
    return { valid: false, sanitized: '', error: '输入类型无效' };
  }
  
  // 长度检查
  if (input.length < minLength) {
    return { valid: false, sanitized: '', error: `长度不能少于 ${minLength} 个字符` };
  }
  
  if (input.length > maxLength) {
    return { valid: false, sanitized: '', error: `长度不能超过 ${maxLength} 个字符` };
  }
  
  // 正则匹配
  if (pattern && !pattern.test(input)) {
    return { valid: false, sanitized: '', error: '输入格式不正确' };
  }
  
  return { valid: true, sanitized: input };
}

/**
 * 验证数字输入
 */
export function validateNumber(
  input: unknown,
  options: {
    min?: number;
    max?: number;
    integer?: boolean;
    required?: boolean;
  } = {}
): { valid: boolean; sanitized: number | null; error?: string } {
  const { min = -Infinity, max = Infinity, integer = false, required = false } = options;
  
  // 空值检查
  if (input === null || input === undefined || input === '') {
    if (required) {
      return { valid: false, sanitized: null, error: '此字段为必填项' };
    }
    return { valid: true, sanitized: null };
  }
  
  // 转换为数字
  const num = Number(input);
  
  // NaN 检查
  if (isNaN(num)) {
    return { valid: false, sanitized: null, error: '请输入有效的数字' };
  }
  
  // 整数检查
  if (integer && !Number.isInteger(num)) {
    return { valid: false, sanitized: null, error: '请输入整数' };
  }
  
  // 范围检查
  if (num < min) {
    return { valid: false, sanitized: null, error: `数值不能小于 ${min}` };
  }
  
  if (num > max) {
    return { valid: false, sanitized: null, error: `数值不能大于 ${max}` };
  }
  
  return { valid: true, sanitized: num };
}

/**
 * 验证 ID 参数（防止注入）
 */
export function validateId(input: unknown): { valid: boolean; sanitized: string; error?: string } {
  return validateString(input, {
    required: true,
    minLength: 1,
    maxLength: 100,
    pattern: /^[a-zA-Z0-9_-]+$/,
  });
}

/**
 * 验证 URL
 */
export function validateUrl(
  input: unknown,
  options: { allowedProtocols?: string[] } = {}
): { valid: boolean; sanitized: string; error?: string } {
  const { allowedProtocols = ['http:', 'https:'] } = options;
  
  const result = validateString(input, { required: true, maxLength: 2048 });
  if (!result.valid) return result;
  
  try {
    const url = new URL(result.sanitized);
    
    if (!allowedProtocols.includes(url.protocol)) {
      return { valid: false, sanitized: '', error: '不支持的协议' };
    }
    
    return { valid: true, sanitized: result.sanitized };
  } catch {
    return { valid: false, sanitized: '', error: 'URL 格式无效' };
  }
}

/**
 * 验证电子邮件
 */
export function validateEmail(input: unknown): { valid: boolean; sanitized: string; error?: string } {
  const result = validateString(input, { required: true, maxLength: 254 });
  if (!result.valid) return result;
  
  // RFC 5322 简化版
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailPattern.test(result.sanitized)) {
    return { valid: false, sanitized: '', error: '电子邮件格式无效' };
  }
  
  return { valid: true, sanitized: result.sanitized.toLowerCase() };
}

// ==================== XSS 防护 ====================

/**
 * HTML 实体编码映射
 */
const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#x27;',
  '/': '&#x2F;',
  '`': '&#x60;',
  '=': '&#x3D;',
};

/**
 * 转义 HTML 特殊字符
 */
export function escapeHtml(input: string): string {
  return input.replace(/[&<>"'`=/]/g, char => HTML_ENTITIES[char]);
}

/**
 * 反转义 HTML 实体
 */
export function unescapeHtml(input: string): string {
  const entities: Record<string, string> = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#x27;': "'",
    '&#x2F;': '/',
    '&#x60;': '`',
    '&#x3D;': '=',
  };
  
  return input.replace(/&(?:amp|lt|gt|quot|#x27|#x2F|#x60|#x3D);/g, entity => entities[entity] || entity);
}

/**
 * 清理 HTML 标签（移除所有标签，保留文本）
 */
export function stripHtmlTags(input: string): string {
  return input.replace(/<[^>]*>/g, '');
}

/**
 * 安全的 JSON 解析
 */
export function safeJsonParse<T>(
  input: string,
  defaultValue: T
): T {
  try {
    const result = JSON.parse(input);
    return result as T;
  } catch {
    return defaultValue;
  }
}

/**
 * 清理对象中的敏感字段
 */
export function sanitizeObject<T extends Record<string, unknown>>(
  obj: T,
  sensitiveFields: string[] = ['password', 'token', 'secret', 'key', 'credential']
): Partial<T> {
  const result: Record<string, unknown> = {};
  
  for (const [key, value] of Object.entries(obj)) {
    // 检查是否为敏感字段
    const isSensitive = sensitiveFields.some(field => 
      key.toLowerCase().includes(field.toLowerCase())
    );
    
    if (!isSensitive) {
      result[key] = value;
    }
  }
  
  return result as Partial<T>;
}

// ==================== 注入检测 ====================

/**
 * SQL 注入模式
 */
const SQL_INJECTION_PATTERNS = [
  /(\bunion\b.*\bselect\b)/i,
  /(\bselect\b.*\bfrom\b)/i,
  /(\binsert\b.*\binto\b)/i,
  /(\bdelete\b.*\bfrom\b)/i,
  /(\bdrop\b.*\b(table|database)\b)/i,
  /(\bupdate\b.*\bset\b)/i,
  /(\btruncate\b.*\btable\b)/i,
  /(--|\#|\/\*)/, // SQL 注释
  /('|")\s*(or|and)\s*('|")/i,
  /('|")\s*=\s*('|")/, // 字符串比较
  /\bexec\s*\(/i,
  /\bexecute\s*\(/i,
  /\bxp_\w+/i, // SQL Server 扩展存储过程
];

/**
 * XSS 注入模式
 */
const XSS_INJECTION_PATTERNS = [
  /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
  /javascript\s*:/gi,
  /on\w+\s*=/gi, // 事件处理器
  /<iframe/gi,
  /<object/gi,
  /<embed/gi,
  /<svg\b[^>]*\bon\w+/gi,
  /data\s*:\s*text\/html/gi,
  /<img\b[^>]*\bon\w+/gi,
  /<a\b[^>]*\bon\w+/gi,
  /<body\b[^>]*\bon\w+/gi,
  /expression\s*\(/gi, // CSS expression
];

/**
 * 路径遍历模式
 */
const PATH_TRAVERSAL_PATTERNS = [
  /\.\./,
  /%2e%2e/i,
  /%252e/i,
  /\.\.%2f/i,
  /\.\.%5c/i,
];

/**
 * 检测 SQL 注入
 */
export function detectSqlInjection(input: string): boolean {
  return SQL_INJECTION_PATTERNS.some(pattern => pattern.test(input));
}

/**
 * 检测 XSS 攻击
 */
export function detectXss(input: string): boolean {
  return XSS_INJECTION_PATTERNS.some(pattern => pattern.test(input));
}

/**
 * 检测路径遍历攻击
 */
export function detectPathTraversal(input: string): boolean {
  return PATH_TRAVERSAL_PATTERNS.some(pattern => pattern.test(input));
}

/**
 * 综合安全检测
 */
export function detectMaliciousInput(input: string): {
  safe: boolean;
  threats: string[];
} {
  const threats: string[] = [];
  
  if (detectSqlInjection(input)) {
    threats.push('SQL_INJECTION');
  }
  
  if (detectXss(input)) {
    threats.push('XSS_ATTACK');
  }
  
  if (detectPathTraversal(input)) {
    threats.push('PATH_TRAVERSAL');
  }
  
  return {
    safe: threats.length === 0,
    threats,
  };
}

// ==================== 速率限制 ====================

/**
 * 简单的内存速率限制器
 */
export class RateLimiter {
  private requests: Map<string, number[]> = new Map();
  private maxRequests: number;
  private windowMs: number;
  
  constructor(maxRequests: number = 100, windowMs: number = 60000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }
  
  /**
   * 检查是否允许请求
   */
  isAllowed(identifier: string): { allowed: boolean; remaining: number; resetTime: number } {
    const now = Date.now();
    const windowStart = now - this.windowMs;
    
    // 获取该标识符的请求历史
    let timestamps = this.requests.get(identifier) || [];
    
    // 过滤掉过期的请求
    timestamps = timestamps.filter(time => time > windowStart);
    
    // 计算剩余请求次数
    const remaining = Math.max(0, this.maxRequests - timestamps.length);
    const resetTime = timestamps.length > 0 ? timestamps[0] + this.windowMs : now + this.windowMs;
    
    // 检查是否超过限制
    if (timestamps.length >= this.maxRequests) {
      return { allowed: false, remaining: 0, resetTime };
    }
    
    // 记录这次请求
    timestamps.push(now);
    this.requests.set(identifier, timestamps);
    
    return { allowed: true, remaining: remaining - 1, resetTime };
  }
  
  /**
   * 清理过期记录
   */
  cleanup(): void {
    const now = Date.now();
    const windowStart = now - this.windowMs;
    
    for (const [key, timestamps] of this.requests.entries()) {
      const filtered = timestamps.filter(time => time > windowStart);
      if (filtered.length === 0) {
        this.requests.delete(key);
      } else {
        this.requests.set(key, filtered);
      }
    }
  }
}

// ==================== 安全常量 ====================

/**
 * 安全相关的常量
 */
export const SECURITY_CONSTANTS = {
  // 请求大小限制
  MAX_REQUEST_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_STRING_LENGTH: 10000,
  MAX_ARRAY_LENGTH: 1000,
  
  // 密码强度要求
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_MAX_LENGTH: 128,
  
  // 会话配置
  SESSION_TIMEOUT: 30 * 60 * 1000, // 30 分钟
  
  // CORS 配置
  CORS_MAX_AGE: 86400, // 24 小时
};

// ==================== 内容安全策略 ====================

/**
 * 生成安全的随机字符串
 */
export function generateSecureToken(length: number = 32): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  
  // 使用 crypto.getRandomValues 生成安全的随机数
  const values = new Uint8Array(length);
  crypto.getRandomValues(values);
  
  for (let i = 0; i < length; i++) {
    result += chars[values[i] % chars.length];
  }
  
  return result;
}

/**
 * 常量时间比较（防止时序攻击）
 */
export function constantTimeCompare(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false;
  }
  
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  
  return result === 0;
}
