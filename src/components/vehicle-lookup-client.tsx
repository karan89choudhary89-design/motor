"use client";

import { useState, useRef, type ChangeEvent } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { getVehicleInfo, type VehicleInfo } from '@/app/actions';
import VehicleDetails from '@/components/vehicle-details';
import VehicleReport from '@/components/vehicle-report';
import { Skeleton } from './ui/skeleton';
import { Separator } from './ui/separator';
import { Input } from './ui/input';

function LoadingSkeletons() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-1/2" />
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-6 w-2/3" />
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-1/3" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-6 w-4/5" />
          </div>
          <Separator />
          <div className="flex items-center gap-4">
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-6 w-4/5" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


export default function VehicleLookupClient() {
  const [licensePlate, setLicensePlate] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [vehicleInfo, setVehicleInfo] = useState<VehicleInfo | null>(null);
  const { toast } = useToast();
  const resultsRef = useRef<HTMLDivElement>(null);


  const handleSubmit = async () => {
    if (!licensePlate) {
      toast({
        title: 'No License Plate Entered',
        description: 'Please enter a license plate number first.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setVehicleInfo(null);
    
    setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);

    const { data, error } = await getVehicleInfo(licensePlate);
    setIsLoading(false);

    if (error) {
      toast({
        title: 'Analysis Failed',
        description: error,
        variant: 'destructive',
      });
    } else if (data) {
      setVehicleInfo(data);
       setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary mb-4">
          Uncover Any Vehicle's History
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Just enter a license plate number. Our AI will handle the rest, giving you a detailed report in seconds.
        </p>
      </div>

      <Card className="mb-8 shadow-lg overflow-hidden">
        <CardContent className="p-6 md:p-8">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-full flex-1">
              <Input 
                type="text" 
                placeholder="Enter license plate number" 
                className="h-12 text-lg font-code"
                value={licensePlate}
                onChange={(e) => setLicensePlate(e.target.value.toUpperCase())}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              />
            </div>
            <Button onClick={handleSubmit} disabled={isLoading || !licensePlate} size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground w-full sm:w-auto">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Snooping...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-5 w-5" />
                  Snoop Vehicle
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div ref={resultsRef} className="scroll-mt-8">
        {isLoading && <LoadingSkeletons />}
        {vehicleInfo && (
          <div className="space-y-8 animate-in fade-in-0 duration-500">
            <VehicleDetails details={vehicleInfo.vehicleDetails} licensePlate={vehicleInfo.licensePlate} />
            <VehicleReport report={vehicleInfo.accidentHistory} theftRecord={vehicleInfo.theftRecord} />
          </div>
        )}
      </div>
    </div>
  );
}
