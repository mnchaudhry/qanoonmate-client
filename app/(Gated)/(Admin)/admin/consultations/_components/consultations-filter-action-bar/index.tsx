import { Calendar, ChevronDown, Download, Filter, RefreshCw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ConsultationsFilterActionBarProps {
  search: string;
  setSearch: (value: string) => void;
  startDate: string;
  setStartDate: (value: string) => void;
  endDate: string;
  setEndDate: (value: string) => void;
  filterStatus: string;
  setFilterStatus: (value: string) => void;
  showStatusDropdown: boolean;
  setShowStatusDropdown: (value: boolean) => void;
  showBulkActionsDropdown: boolean;
  setShowBulkActionsDropdown: (value: boolean) => void;
  handleExportCSV: () => void;
  handleCalendarView: () => void;
  handleBulkAction: (action: string) => void;
  refreshConsultations: () => void;
}

const ConsultationsFilterActionBar = ({
  search,
  setSearch,
  filterStatus,
  setFilterStatus,
  showStatusDropdown,
  setShowStatusDropdown,
  showBulkActionsDropdown,
  setShowBulkActionsDropdown,
  handleExportCSV,
  handleCalendarView,
  handleBulkAction,
  refreshConsultations,
}: ConsultationsFilterActionBarProps) => {
  return (
    <div className="flex flex-row justify-between items-center mb-6">
      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-4 flex-1">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by User / Lawyer / Topic"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border !border-border rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring"
          />
        </div>

        {/* Status Filter */}
        <div className="relative">
          <button
            onClick={() => setShowStatusDropdown(!showStatusDropdown)}
            className="inline-flex items-center px-4 py-2 border !border-border rounded-md bg-background text-foreground hover:bg-accent hover:text-accent-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring"
           type="button">
            Status: {filterStatus === "all" ? "All" : filterStatus}
            <ChevronDown className="h-4 w-4 ml-2" />
          </button>
          {showStatusDropdown && (
            <div className="absolute z-10 mt-1 w-48 bg-popover border !border-border rounded-md shadow-lg">
              {["all", "scheduled", "confirmed", "in_progress", "completed", "cancelled", "disputed", "missed"].map((status) => (
                <button
                  key={status}
                  onClick={() => {
                    setFilterStatus(status);
                    setShowStatusDropdown(false);
                  }}
                  className="block w-full px-4 py-2 text-left text-sm text-popover-foreground hover:bg-accent hover:text-accent-foreground first:rounded-t-md last:rounded-b-md capitalize"
                 type="button">
                  {status === "all" ? "All Status" : status.replace("_", " ")}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={handleExportCSV}>
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
        <Button variant="outline" onClick={handleCalendarView}>
          <Calendar className="h-4 w-4 mr-2" />
          Calendar View
        </Button>
        <div className="relative">
          <Button variant="outline" onClick={() => setShowBulkActionsDropdown(!showBulkActionsDropdown)}>
            <Filter className="h-4 w-4 mr-2" />
            Bulk Actions
            <ChevronDown className="h-4 w-4 ml-2" />
          </Button>
          {showBulkActionsDropdown && (
            <div className="absolute z-10 mt-1 w-48 bg-popover border !border-border rounded-md shadow-lg">
              {["approve", "reject", "flag"].map((action) => (
                <button
                  key={action}
                  onClick={() => {
                    handleBulkAction(action);
                    setShowBulkActionsDropdown(false);
                  }}
                  className="block w-full px-4 py-2 text-left text-sm text-popover-foreground hover:bg-accent hover:text-accent-foreground first:rounded-t-md last:rounded-b-md capitalize"
                 type="button">
                  {action}
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          onClick={refreshConsultations}
          className="inline-flex items-center px-4 py-2 border !border-border rounded-md bg-background text-foreground hover:bg-accent hover:text-accent-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring"
         type="button">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </button>
      </div>
    </div>
  );
};

export default ConsultationsFilterActionBar;
