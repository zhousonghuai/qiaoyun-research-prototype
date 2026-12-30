import { Metadata } from 'next';
import BridgeGuessGame from '@/components/bridge-guess-game';

export const metadata: Metadata = {
  title: '桥影猜猜猜 - 桥韵千载',
  description: '看剪影猜古桥，12道题挑战你的古桥知识。',
};

export default function GuessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-2">
              🔍 知识挑战
            </div>
            <h1 className="text-4xl font-bold tracking-tight">桥影猜猜猜</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              看桥影剪影，读三条线索，猜出古桥名称。12道题，你能答对几座？
            </p>
          </div>
        </div>
      </div>
      <BridgeGuessGame />
    </div>
  );
}
