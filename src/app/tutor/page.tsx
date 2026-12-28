import type { Metadata } from 'next';
import { SocraticTutor } from '@/components/socratic-tutor';

export const metadata: Metadata = {
  title: 'AI 学习舱 - 桥韵千载 V2',
  description: '通过预测、诊断、分层提示和迁移解释，学习古桥矢跨比、自重缩放与模型证据边界。',
};

export default function TutorPage() {
  return <SocraticTutor />;
}
