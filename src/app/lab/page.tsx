import type { Metadata } from 'next';
import { ArchParameterLab } from '@/components/arch-parameter-lab';

export const metadata: Metadata = {
  title: '参数实验室 - 桥韵千载 V2',
  description: '拖动赵州桥等代三铰拱的拱矢与总重，实时观察水平推力、竖向反力与拱脚合力。',
};

export default function LabPage() {
  return (
    <main className="container mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
      <ArchParameterLab />
    </main>
  );
}
