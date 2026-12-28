import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '桥韵千载 - 数字守护千年古桥',
    short_name: '桥韵千载',
    description: '古桥三维结构科普与可追溯、可复算的简化力学模型研究原型',
    start_url: '/',
    display: 'standalone',
    background_color: '#faf5ee',
    theme_color: '#b45309',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
