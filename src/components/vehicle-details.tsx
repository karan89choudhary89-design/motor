import { Car, Cog, Calendar, Factory, GitBranch, Tag, type LucideProps } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { VehicleDetailsLookupOutput } from '@/ai/flows/vehicle-details-lookup';

interface VehicleDetailsProps {
  details: VehicleDetailsLookupOutput;
  licensePlate: string;
}

const DetailItem = ({ icon: Icon, label, value }: { icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>, label: string, value: string | undefined }) => (
  <div className="flex items-start gap-4">
    <div className="p-2 bg-secondary rounded-md">
      <Icon className="h-6 w-6 text-primary" />
    </div>
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="font-semibold text-lg text-foreground">{value || 'N/A'}</p>
    </div>
  </div>
);

export default function VehicleDetails({ details, licensePlate }: VehicleDetailsProps) {
  const detailsList = [
    { label: 'Make', value: details.make, icon: Factory },
    { label: 'Model', value: details.model, icon: Car },
    { label: 'Year', value: details.year, icon: Calendar },
    { label: 'Trim', value: details.trim, icon: Tag },
    { label: 'Engine', value: details.engine, icon: Cog },
    { label: 'Transmission', value: details.transmission, icon: GitBranch },
  ];

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-3xl text-primary">Vehicle Details</CardTitle>
        <CardDescription>
          Specifications for license plate: <span className="font-semibold font-code text-foreground">{licensePlate}</span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
          {detailsList.map((item) => (
            <DetailItem key={item.label} {...item} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
