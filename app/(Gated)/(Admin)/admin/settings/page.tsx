import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "../../_components/page-header";

const AdminSettings = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Manage your settings"
        actions={
          <Button>
            <PlusIcon className="w-4 h-4 mr-2" />
            Add Setting
          </Button>
        }
      />
    </div>
  );
};

export default AdminSettings;
