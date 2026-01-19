import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/common/Card";

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        title="Settings"
        description="Configure application settings"
      />

      <Card>
        <p className="text-gray-500">Settings content will be displayed here</p>
      </Card>
    </>
  );
}
