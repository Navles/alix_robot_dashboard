import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/common/PageHeader';
import Card from '@/components/common/Card';

export default function CleaningPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Cleaning Operations"
        description="Monitor and schedule cleaning tasks"
      />
      
      <Card>
        <p className="text-gray-500">Cleaning operations content will be displayed here</p>
      </Card>
    </DashboardLayout>
  );
}
