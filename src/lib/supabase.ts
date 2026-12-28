import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// 研究副本不再内置或回退到原项目的线上数据库。只有部署者显式提供自己的
// 环境变量时才启用持久化，避免自动把匿名交互发送到来源不明的数据库。
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// 数据库是否已配置（在调用前必须用此函数门控，避免无配置时报错）
export const isDatabaseConfigured = () => {
  return !!(supabaseUrl && supabaseAnonKey);
};

// 仅在配置齐全时创建真实客户端；未配置时返回 null，
// 组件应先判断 isDatabaseConfigured() 再使用，避免 createClient('','') 直接抛错。
export const supabase: SupabaseClient | null = isDatabaseConfigured()
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// 反馈/信息更正入参
export interface FeedbackPayload {
  type: 'feedback' | 'correction';
  category?: string | null;
  content: string;
  contact?: string | null;
  source?: string;
}

/**
 * 提交用户反馈到研究者明确配置的 user_feedbacks 表。
 */
export async function submitFeedback(payload: FeedbackPayload): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) {
    return { ok: false, error: '数据库未配置' };
  }

  const { error } = await supabase.from('user_feedbacks').insert({
    type: payload.type,
    category: payload.category ?? null,
    content: payload.content,
    contact: payload.contact ?? null,
    source: payload.source ?? 'unknown',
  });

  return error ? { ok: false, error: error.message } : { ok: true };
}
