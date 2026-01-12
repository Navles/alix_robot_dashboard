import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/common/PageHeader';
import Card from '@/components/common/Card';

export default function MaintenancePage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Maintenance"
        description="Schedule and track equipment maintenance"
      />
      
      <Card>
        <p className="text-gray-500">Maintenance content will be displayed here</p>
      </Card>
    </DashboardLayout>
  );
}
