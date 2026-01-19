import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/common/Card";

export default function RobotsPage() {
  return (
    <>
      <PageHeader title="Robots" description="Manage and monitor robot fleet" />

      <Card>
        <p className="text-gray-500">Robots content will be displayed here</p>
      </Card>
    </>
  );
}
