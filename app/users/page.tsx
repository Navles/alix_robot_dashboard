import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/common/PageHeader';
import Card from '@/components/common/Card';

export default function UsersPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Users"
        description="Manage system users"
      />
      
      <Card>
        <p className="text-gray-500">Users content will be displayed here</p>
      </Card>
    </DashboardLayout>
  );
}
