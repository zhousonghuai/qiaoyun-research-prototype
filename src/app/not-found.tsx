import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Construction, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-8">
      <Card className="max-w-lg w-full">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="rounded-full bg-muted p-4">
              <Construction className="h-12 w-12 text-muted-foreground" />
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-2">页面未找到</h2>
              <p className="text-muted-foreground">
                您访问的页面不存在，或者已被移除。请检查链接是否正确，或返回首页浏览其他内容。
              </p>
            </div>

            <Link href="/">
              <Button>
                <Home className="h-4 w-4 mr-2" />
                返回首页
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
