import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/common/Card";

export default function AlertsPage() {
  return (
    <>
      <PageHeader
        title="Alerts"
        description="Monitor and manage system alerts"
      />

      <Card>
        <p className="text-gray-500">Alerts content will be displayed here</p>
      </Card>
    </>
  );
}
