import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/common/PageHeader';
import Card from '@/components/common/Card';

export default function AlertsPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Alerts & Incidents"
        description="View and manage system alerts and incident reports"
      />
      
      <Card>
        <p className="text-gray-500">Alerts and incidents content will be displayed here</p>
      </Card>
    </DashboardLayout>
  );
}
