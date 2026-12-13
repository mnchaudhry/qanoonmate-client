import { useDispatch, useSelector } from "react-redux";
import { Badge } from "@/components/ui/badge";
import { Pagination } from "@/components/ui/pagination";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { setCurrentPage } from "@/store/reducers/communication-slice";
import type { RootState } from "@/store/store";
import type { CommunicationDoc } from "@/store/types/communication.types";

const CommunicationLogsTable = ({ items }: { items: CommunicationDoc[] | any[] }) => {
  const { meta } = useSelector((s: RootState) => s.communication);

  const dispatch = useDispatch();

  return (
    <div className="bg-surface border !border-border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Channel</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Recipient</TableHead>
            <TableHead>Subject</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Sent At</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((c) => (
            <TableRow key={c._id}>
              <TableCell>
                <Badge variant="outline">{c.channel}</Badge>
              </TableCell>
              <TableCell>{c.type}</TableCell>
              <TableCell>{c.recipientEmail || c.userId || "-"}</TableCell>
              <TableCell>{c.subject || "-"}</TableCell>
              <TableCell>
                <Badge variant="outline">{c.status}</Badge>
              </TableCell>
              <TableCell>{c.sentAt ? new Date(c.sentAt).toLocaleString() : "-"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {meta && meta.totalPages > 1 && (
        <Pagination
          currentPage={meta.currentPage}
          totalPages={meta.totalPages}
          onPageChange={(page) => {
            dispatch(setCurrentPage(page));
          }}
        />
      )}
    </div>
  );
};

export default CommunicationLogsTable;
