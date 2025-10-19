import { ShieldAlert, ShieldCheck, FileText, Siren } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { AccidentHistoryCheckOutput } from '@/ai/flows/accident-history-check';
import { cn } from '@/lib/utils';

interface VehicleReportProps {
  report: AccidentHistoryCheckOutput;
  theftRecord: { isStolen: boolean };
}

const ReportItem = ({ isAlert, icon: Icon, title, description, details }: { isAlert: boolean, icon: any, title: string, description: string, details?: string | null }) => (
  <div className="flex items-start gap-4">
    <Icon className={cn("h-10 w-10 mt-1", isAlert ? "text-destructive" : "text-green-600")} />
    <div>
      <h4 className={cn("font-bold text-lg", isAlert ? "text-destructive" : "text-green-600")}>{title}</h4>
      <p className="text-muted-foreground">{description}</p>
      {details && <p className="mt-2 text-sm text-foreground bg-secondary p-3 rounded-md border">{details}</p>}
    </div>
  </div>
);

export default function VehicleReport({ report, theftRecord }: VehicleReportProps) {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-3xl text-primary">History & Status Report</CardTitle>
        <CardDescription>
            Summary of reported accidents and theft records.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <ReportItem
          isAlert={report.hasAccidentHistory}
          icon={report.hasAccidentHistory ? ShieldAlert : ShieldCheck}
          title={report.hasAccidentHistory ? "Accident History Found" : "No Accident History Found"}
          description="Based on available insurance claims and accident reports."
          details={report.hasAccidentHistory ? report.accidentDetails : null}
        />
        <Separator />
        <ReportItem
          isAlert={theftRecord.isStolen}
          icon={theftRecord.isStolen ? Siren : ShieldCheck}
          title={theftRecord.isStolen ? "Vehicle Reported Stolen" : "No Theft Record Found"}
          description="Checked against national and international stolen vehicle databases."
        />
      </CardContent>
    </Card>
  );
}
