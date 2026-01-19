import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/common/Card";

export default function UsersPage() {
  return (
    <>
      <PageHeader
        title="Users"
        description="Manage user accounts and permissions"
      />

      <Card>
        <p className="text-gray-500">Users content will be displayed here</p>
      </Card>
    </>
  );
}
