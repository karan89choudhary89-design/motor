"use client";

import { useState, useRef, type ChangeEvent } from 'react';
import Image from 'next/image';
import { Upload, Search, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { getVehicleInfo, type VehicleInfo } from '@/app/actions';
import VehicleDetails from '@/components/vehicle-details';
import VehicleReport from '@/components/vehicle-report';
import { Skeleton } from './ui/skeleton';
import { Separator } from './ui/separator';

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
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageData, setImageData] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [vehicleInfo, setVehicleInfo] = useState<VehicleInfo | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUri = reader.result as string;
        setImagePreview(URL.createObjectURL(file));
        setImageData(dataUri);
        setVehicleInfo(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async () => {
    if (!imageData) {
      toast({
        title: 'No Image Selected',
        description: 'Please upload an image of a license plate first.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setVehicleInfo(null);
    
    setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);

    const { data, error } = await getVehicleInfo(imageData);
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
          Just upload a photo of a license plate. Our AI will handle the rest, giving you a detailed report in seconds.
        </p>
      </div>

      <Card className="mb-8 shadow-lg overflow-hidden">
        <CardContent className="p-6 md:p-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div 
              className="relative aspect-video border-2 border-dashed border-border rounded-lg flex items-center justify-center text-muted-foreground cursor-pointer hover:border-accent hover:text-accent transition-colors bg-secondary/30"
              onClick={handleUploadClick}
              role="button"
              aria-label="Upload an image of a license plate"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleUploadClick()}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
              />
              {imagePreview ? (
                <Image src={imagePreview} alt="License plate preview" fill className="object-contain rounded-lg p-1" />
              ) : (
                <div className="text-center p-4">
                  <Upload className="mx-auto h-12 w-12 mb-2 text-primary/80" />
                  <p className="font-semibold text-foreground">Click to upload image</p>
                  <p className="text-sm">PNG, JPG, or WEBP</p>
                </div>
              )}
            </div>
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <h3 className="text-2xl font-bold font-headline text-primary mb-4">Ready to Snoop?</h3>
              <p className="mb-6 text-muted-foreground">
                Once you've uploaded a clear image of the license plate, hit the button below to start the vehicle check.
              </p>
              <Button onClick={handleSubmit} disabled={isLoading || !imageData} size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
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
