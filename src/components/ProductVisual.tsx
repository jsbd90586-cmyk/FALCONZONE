import React, { useState } from 'react';
import { VisualStyle } from '../types';

interface ProductVisualProps {
  image?: string;
  visualStyle: VisualStyle;
  name: string;
  colorHex: string;
  id?: string;
}

const MODEL_PORTRAIT_IDS = new Set([
  'fz-katua-charcoal',
  'fz-turtleneck-black',
  'fz-jacket-sleeveless-olive',
  'fz-jacket-highneck-offwhite',
  'fz-shirt-plum-stripe',
]);

export const ProductVisual: React.FC<ProductVisualProps> = ({
  image,
  name,
  colorHex,
  id,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    const alignTop = id ? MODEL_PORTRAIT_IDS.has(id) : false;
    return (
      <img
        src={image}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
          alignTop ? 'object-top' : 'object-center'
        }`}
      />
    );
  }

  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center bg-[#F4F4F5] p-4 text-center"
      style={{ borderTop: `3px solid ${colorHex}` }}
    >
      <span className="font-serif text-xs font-bold tracking-wider uppercase text-[#18181B]">
        FALCONZONE
      </span>
      <span className="mt-1 line-clamp-2 text-[11px] text-[#71717A]">
        {name}
      </span>
    </div>
  );
};
