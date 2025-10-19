import { Car } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-primary text-primary-foreground shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center">
        <Link href="/" className="flex items-center gap-2" aria-label="Go to homepage">
          <Car className="h-8 w-8" />
          <h1 className="text-2xl font-headline font-bold">CarSnoop</h1>
        </Link>
      </div>
    </header>
  );
}
