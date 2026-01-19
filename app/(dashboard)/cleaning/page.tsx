import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/common/Card";

export default function CleaningPage() {
  return (
    <>
      <PageHeader
        title="Cleaning"
        description="Manage cleaning schedules and status"
      />

      <Card>
        <p className="text-gray-500">Cleaning content will be displayed here</p>
      </Card>
    </>
  );
}
