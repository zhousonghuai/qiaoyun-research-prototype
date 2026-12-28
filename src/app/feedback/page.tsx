'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowLeft, MessageSquare, Heart, Star, Users, Loader2, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { isDatabaseConfigured, submitFeedback } from '@/lib/supabase';

const FEATURES = [
  {
    icon: Star,
    title: '你的真实感受',
    desc: '哪些功能打动你？哪些体验还不够？你的每一条反馈都是我们迭代的方向。',
  },
  {
    icon: Heart,
    title: '内容纠偏',
    desc: '古桥数据有误？描述不准确？欢迎指正，我们一起守护数字遗产的严谨性。',
  },
  {
    icon: Users,
    title: '功能建议',
    desc: '想要什么新功能？希望增加哪些桥？你的想法可能出现在下一个版本。',
  },
  {
    icon: MessageSquare,
    title: '研究建议',
    desc: '欢迎研究者指出模型假设、证据来源、实验设计或术语方面的问题。',
  },
];

const CATEGORIES = [
  { value: 'experience', label: '使用体验 / Bug 反馈' },
  { value: 'correction', label: '内容纠偏 / 数据有误' },
  { value: 'suggestion', label: '功能建议' },
  { value: 'research', label: '研究建议' },
];

export default function FeedbackPage() {
  const [category, setCategory] = useState('');
  const [content, setContent] = useState('');
  const [contact, setContact] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const dbReady = isDatabaseConfigured();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!content.trim()) {
      setError('请填写反馈内容');
      return;
    }

    if (!dbReady) {
      setError('提交服务暂未就绪，请稍后再试');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitFeedback({
        type: 'feedback',
        category: category || 'experience',
        content: content.trim(),
        contact: contact.trim() || null,
        source: 'feedback',
      });

      if (!result.ok) throw new Error(result.error);
      setSubmitted(true);
      setContent('');
      setContact('');
      setCategory('');
    } catch (err) {
      setError('提交失败，请稍后重试');
      console.error('[feedback] submit error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      {/* 返回按钮 */}
      <div className="container mx-auto px-4 pt-6">
        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground" asChild>
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            返回上一级
          </Link>
        </Button>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 via-transparent to-transparent" />
        <div className="container mx-auto px-4 py-20 md:py-28 relative">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm text-primary mb-6">
              <Heart className="h-3.5 w-3.5" />
              <span>用户反馈</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              你的声音，让古桥走得更远
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto">
              请指出史实、来源、模型假设或交互体验中的问题。
              正式学习实验将以单独的知情同意流程采集数据，这里的反馈不进入实验样本。
            </p>
          </div>
        </div>
      </section>

      {/* 为什么需要反馈 */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16">
          {FEATURES.map((item) => (
            <Card key={item.title} className="bg-card/50 border-border/50 backdrop-blur-sm">
              <CardContent className="p-5 text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 mb-3">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 反馈表单 */}
        <div className="max-w-2xl mx-auto">
          <div className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 md:p-10">
            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                </div>
                <h2 className="text-2xl font-bold">感谢你的反馈！</h2>
                <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto">
                  你的建议已提交至项目组，我们会认真阅读每一条内容。
                  感谢你为古桥数字守护贡献一份力量。
                </p>
                <Button variant="outline" onClick={() => setSubmitted(false)} className="mt-2">
                  再写一条
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="text-center mb-2">
                  <h2 className="text-2xl font-bold mb-2">写下你的反馈</h2>
                  <p className="text-muted-foreground text-sm">
                    约 1 分钟。提交内容只用于研究原型的纠错和产品改进，不会公开。
                  </p>
                </div>

                <div className="space-y-1.5">
                  <Label>反馈类型</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="请选择反馈类型" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((c) => (
                        <SelectItem key={c.value} value={c.value}>
                          {c.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="content">
                    反馈内容 <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="content"
                    rows={5}
                    placeholder="哪些功能打动你？哪些体验还不够？古桥数据有误？期待什么新功能？……"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact">联系方式（选填）</Label>
                  <Input
                    id="contact"
                    placeholder="邮箱 / 微信 / 电话，方便我们与你跟进"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                  />
                </div>

                {error && <p className="text-sm text-red-500">{error}</p>}

                <Button
                  type="submit"
                  disabled={submitting || !dbReady}
                  size="lg"
                  className="w-full gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> 提交中…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> 提交反馈
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 底部导航 */}
      <section className="container mx-auto px-4 py-12 border-t border-border/40">
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">首页</Link>
          <Link href="/bridges" className="hover:text-foreground transition-colors">古桥探索</Link>
          <Link href="/about" className="hover:text-foreground transition-colors">研究说明</Link>
        </div>
      </section>
    </div>
  );
}
