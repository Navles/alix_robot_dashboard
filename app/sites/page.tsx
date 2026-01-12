import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/common/PageHeader';
import Card from '@/components/common/Card';

export default function SitesPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Sites & Locations"
        description="Manage your service locations and sites"
      />
      
      <Card>
        <p className="text-gray-500">Sites and locations content will be displayed here</p>
      </Card>
    </DashboardLayout>
  );
}
