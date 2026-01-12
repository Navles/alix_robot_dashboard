import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/common/PageHeader';
import Card from '@/components/common/Card';

export default function CompliancePage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Compliance & Safety"
        description="Track compliance status and safety protocols"
      />
      
      <Card>
        <p className="text-gray-500">Compliance and safety content will be displayed here</p>
      </Card>
    </DashboardLayout>
  );
}
