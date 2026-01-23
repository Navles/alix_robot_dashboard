import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/common/Card";

export default function MaintenancePage() {
  return (
    <>
      <PageHeader
        title="Maintenance"
        description="Track maintenance requests and history"
      />

      <Card>
        <p className="text-gray-500">
          Maintenance content will be displayed here
        </p>
      </Card>
    </>
  );
}
