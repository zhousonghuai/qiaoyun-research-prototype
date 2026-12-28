import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '桥韵千载 V2 - AI+古桥结构学习实验室',
    short_name: '桥韵千载',
    description: '通过参数实验室、离线苏格拉底导师和贝叶斯知识追踪学习古桥结构原理',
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
