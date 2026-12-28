'use client';

import React, { useState } from 'react';
import { MortiseTenonScene, type MortiseTenonType } from '@/components/mortise-tenon-visualization';

interface MortiseTenonDisplayProps {
  defaultType?: MortiseTenonType;
}

export default function MortiseTenonDisplay({ defaultType = 'dovetail' }: MortiseTenonDisplayProps) {
  const [selectedType, setSelectedType] = useState<MortiseTenonType>(defaultType);

  return (
    <div className="relative w-full" style={{ height: '500px' }}>
      <MortiseTenonScene
        type={selectedType}
        onTypeChange={setSelectedType}
      />
    </div>
  );
}
