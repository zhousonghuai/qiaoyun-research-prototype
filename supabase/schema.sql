-- 桥韵千载研究原型：最小化、显式配置的反馈表
-- 说明：
-- 1. 本文件不创建商业运营、用户注册、故事墙、排名或自动遥测表。
-- 2. 正式学习实验的参与者、知情同意、测验与行为日志应另建研究数据库，
--    并使用独立审批、去标识编号和最小权限策略，不能复用游客互动记录充当实验数据。
-- 3. 应用默认不连接任何数据库；仅当部署者显式设置
--    NEXT_PUBLIC_SUPABASE_URL 与 NEXT_PUBLIC_SUPABASE_ANON_KEY 时，反馈表才会启用。

create table if not exists public.user_feedbacks (
  id uuid default gen_random_uuid() primary key,
  type text not null check (type in ('feedback', 'correction')),
  category text,
  content text not null,
  contact text,
  source text,
  status text not null default 'pending' check (status in ('pending', 'reviewed', 'resolved')),
  created_at timestamptz not null default now()
);

alter table public.user_feedbacks enable row level security;

-- 只允许匿名提交反馈；不向浏览器开放全表读取，研究者通过后台控制台处理。
drop policy if exists "anyone can submit feedback" on public.user_feedbacks;
create policy "anyone can submit feedback"
  on public.user_feedbacks
  for insert
  with check (true);
