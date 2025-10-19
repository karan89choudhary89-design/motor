import Header from '@/components/layout/header';
import VehicleLookupClient from '@/components/vehicle-lookup-client';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <VehicleLookupClient />
      </main>
    </div>
  );
}
