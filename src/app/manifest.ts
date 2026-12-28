import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '桥韵千载 - 古桥三维模型与结构互动',
    short_name: '桥韵千载',
    description: '旋转探索古桥三维模型，动手调整结构参数，体验斗拱、榫卯与拱券营造互动',
    start_url: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/`,
    scope: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/`,
    display: 'standalone',
    background_color: '#faf5ee',
    theme_color: '#b45309',
    icons: [
      {
        src: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/apple-touch-icon.png`,
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
