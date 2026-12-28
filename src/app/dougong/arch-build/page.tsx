import { Metadata } from 'next';
import ArchBuildGame from '@/components/arch-build-game';

export const metadata: Metadata = {
  title: '拱券搭石 - 桥韵千载',
  description: '砌筑赵州桥拱券，体验敞肩拱的千年智慧。',
};

export default function ArchBuildPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-2">
              🪨 石作关 · 30秒一局
            </div>
            <h1 className="text-4xl font-bold tracking-tight">拱券搭石</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              自下而上砌筑赵州桥——拱脚石、拱圈、龙门石、腰铁、敞肩小拱，亲历敞肩拱&quot;减重·泄洪·省料·美观&quot;四功。
            </p>
          </div>
        </div>
      </div>
      <ArchBuildGame />
    </div>
  );
}
