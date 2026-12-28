'use client';

/**
 * 斗拱榫卯展示组件
 * DouGong Mortise Tenon Display Component
 */

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DougongInfo } from '@/types/dougong';
import { DougongMortiseTenonVisualization } from './dougong-mortise-tenon';

interface DougongMortiseTenonDisplayProps {
  dougong: DougongInfo;
}

export function DougongMortiseTenonDisplay({ dougong }: DougongMortiseTenonDisplayProps) {
  const [selectedMortiseType, setSelectedMortiseType] = useState<string | null>(null);
  const [showExploded, setShowExploded] = useState(false);

  const mortiseTypes = dougong.mortiseTenon.types;

  return (
    <div className="space-y-4">
      {/* 斗拱榫卯概览 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>斗拱榫卯结构</span>
            {dougong.mortiseTenon.hasMortiseTenon && (
              <Badge variant="outline" className="text-green-600 border-green-600">
                含榫卯
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {dougong.mortiseTenon.description}
          </p>

          {/* 榫卯类型标签 */}
          <div className="flex flex-wrap gap-2 mt-4">
            {mortiseTypes.map((type) => (
              <Badge
                key={type}
                variant={selectedMortiseType === type ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => setSelectedMortiseType(type)}
              >
                {type}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 3D榫卯展示 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>榫卯3D展示</CardTitle>
            <Button
              size="sm"
              variant={showExploded ? "default" : "outline"}
              onClick={() => setShowExploded(!showExploded)}
            >
              {showExploded ? "合拢" : "爆炸视图"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <DougongMortiseTenonVisualization
            dougong={dougong}
            showExploded={showExploded}
          />
        </CardContent>
      </Card>

      {/* 榫卯类型详情 */}
      {mortiseTypes.map((type) => (
        <Card key={type}>
          <CardHeader>
            <CardTitle>{type}</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="structure" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="structure">结构说明</TabsTrigger>
                <TabsTrigger value="application">应用位置</TabsTrigger>
              </TabsList>
              <TabsContent value="structure" className="mt-4">
                <div className="text-sm space-y-2">
                  <p>
                    <strong className="text-foreground">定义：</strong>
                    {getMortiseTenonDescription(type).definition}
                  </p>
                  <p>
                    <strong className="text-foreground">特点：</strong>
                    {getMortiseTenonDescription(type).features}
                  </p>
                  <p>
                    <strong className="text-foreground">优势：</strong>
                    {getMortiseTenonDescription(type).advantages}
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="application" className="mt-4">
                <div className="text-sm space-y-2">
                  {getMortiseTenonDescription(type).applications.map((app, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// 榫卯类型说明
interface MortiseTenonDescription {
  definition: string;
  features: string;
  advantages: string;
  applications: string[];
}

function getMortiseTenonDescription(type: string): MortiseTenonDescription {
  const descriptions: Record<string, MortiseTenonDescription> = {
    '直榫': {
      definition: '榫头和榫眼均为直边，连接简单直接。',
      features: '结构简单，制作方便，抗剪能力强。',
      advantages: '连接稳固，便于拆卸，适用于主要承重构件的连接。',
      applications: [
        '栌斗与柱头的连接',
        '梁与柱的连接',
        '主要承重构件的纵向连接',
      ],
    },
    '燕尾榫': {
      definition: '榫头呈梯形（燕尾状），榫眼对应收口，能防止榫头脱出。',
      features: '梯形结构，抗拔能力强，稳定性好。',
      advantages: '防止构件松动和脱落，增强结构整体性。',
      applications: [
        '拱与斗的连接',
        '水平构件的横向连接',
        '需要防松动的部位',
      ],
    },
    '斜榫': {
      definition: '榫头与构件成一定角度，适用于斜向连接。',
      features: '斜向连接，受力方向合理，能承受斜向载荷。',
      advantages: '适用于昂等斜向构件的连接，力学性能优良。',
      applications: [
        '昂的连接',
        '斜撑构件的连接',
        '受力角度较大的部位',
      ],
    },
    '贯通榫': {
      definition: '榫头贯穿整个构件，从另一端穿出。',
      features: '连接牢固，透榫结构，便于对齐定位。',
      advantages: '结构稳定性强，便于安装和定位。',
      applications: [
        '耍头的固定',
        '长构件的连接',
        '需要精确定位的部位',
      ],
    },
    '搭接榫': {
      definition: '两构件相互叠搭，通过榫卯或钉子连接。',
      features: '连接简单，施工方便，适用于次要构件。',
      advantages: '制作简单，安装快速，成本较低。',
      applications: [
        '扶壁栱的连接',
        '次要承重构件',
        '装饰构件的连接',
      ],
    },
    '混合榫': {
      definition: '结合多种榫卯形式，发挥各自优势。',
      features: '结构复杂，综合性能优异，适用范围广。',
      advantages: '兼顾强度、稳定性和灵活性，是复杂结构的理想选择。',
      applications: [
        '应县木塔的复杂连接',
        '高层木结构的关键节点',
        '特殊受力要求的位置',
      ],
    },
  };

  return descriptions[type] || {
    definition: '传统中国古建筑榫卯连接方式。',
    features: '结构精巧，连接牢固。',
    advantages: '具有良好的弹性变形能力和抗震性能。',
    applications: ['古建筑各构件连接'],
  };
}
