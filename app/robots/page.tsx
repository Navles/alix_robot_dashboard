import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/common/PageHeader';
import Card from '@/components/common/Card';

export default function RobotsPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Robots"
        description="Manage and monitor your robotic fleet"
      />
      
      <Card>
        <p className="text-gray-500">Robots management content will be displayed here</p>
      </Card>
    </DashboardLayout>
  );
}
