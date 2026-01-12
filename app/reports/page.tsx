import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/common/PageHeader';
import Card from '@/components/common/Card';

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Reports"
        description="Generate and view reports"
      />
      
      <Card>
        <p className="text-gray-500">Reports content will be displayed here</p>
      </Card>
    </DashboardLayout>
  );
}
