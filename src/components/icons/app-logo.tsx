import { ToyBrick } from 'lucide-react';
import type { SVGProps } from 'react';

export function AppLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center gap-2 text-primary">
      <ToyBrick className="h-8 w-8" />
      <span className="text-2xl font-headline font-semibold">Kids</span>
    </div>
  );
}
