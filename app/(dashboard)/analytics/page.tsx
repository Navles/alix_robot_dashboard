import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/common/Card";

export default function AnalyticsPage() {
  return (
    <>
      <PageHeader
        title="Analytics"
        description="View analytics and performance data"
      />

      <Card>
        <p className="text-gray-500">
          Analytics content will be displayed here
        </p>
      </Card>
    </>
  );
}
