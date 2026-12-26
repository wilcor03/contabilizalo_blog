import Image from 'next/image';
import type { ReformaGuideImage } from '@/lib/reformaGuideImages';

export default function GuideFigure({ image }: { image: ReformaGuideImage }) {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl bg-slate-100 shadow-sm ring-1 ring-slate-200/80">
      <div className="relative aspect-[1200/630]">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          priority
          quality={75}
          className="h-full w-full object-cover"
          sizes="(max-width: 768px) 100vw, min(800px, 92vw)"
        />
      </div>
    </div>
  );
}
