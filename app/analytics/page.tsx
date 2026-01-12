import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/common/PageHeader';
import Card from '@/components/common/Card';

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Analytics"
        description="View analytics and insights"
      />
      
      <Card>
        <p className="text-gray-500">Analytics content will be displayed here</p>
      </Card>
    </DashboardLayout>
  );
}
