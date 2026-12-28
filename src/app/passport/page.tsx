import { Metadata } from 'next';
import PassportClient from './passport-client';

export const metadata: Metadata = {
  title: '桥旅护照 - 桥韵千载',
  description: '集章打卡13座中国古桥，记录你的古桥足迹。',
};

export default function PassportPage() {
  return <PassportClient />;
}
