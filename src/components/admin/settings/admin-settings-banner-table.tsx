import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { AdminBanner } from "@/features/admin/settings/types";
import { Trash2 } from "lucide-react";

const tableWrapClass = "overflow-x-auto";
const previewWrapClass =
  "h-16 w-28 overflow-hidden border border-border bg-muted";
const imageClass = "h-full w-full object-cover";
const publicIdTextClass =
  "max-w-[360px] truncate text-sm text-muted-foreground";
const deleteButtonClass =
  "rounded-none text-destructive hover:text-destructive";
const deleteWrapClass = "flex justify-end";

function formatDateTime(value: string) {
  return new Date(value).toLocaleDateString();
}

type AdminSettingsBannersTableProps = {
  items: AdminBanner[];
  onDelete: (bannerId: string) => Promise<void>;
  deletingBannerId: string;
};

function AdminSettingsBannersTable({
  items,
  onDelete,
  deletingBannerId,
}: AdminSettingsBannersTableProps) {
  return (
    <div className={tableWrapClass}>
      <Table>
        <TableHeader>
          <TableHead>Preview</TableHead>
          <TableHead>Public ID</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead className="w-[80px] text-right">Delete</TableHead>
        </TableHeader>

        <TableBody>
          {items.map((item) => (
            <TableRow key={item._id}>
              <TableCell>
                <div className={previewWrapClass}>
                  <img
                    src={item.imageUrl}
                    alt="banner"
                    className={imageClass}
                  />
                </div>
              </TableCell>

              <TableCell>
                <p className={publicIdTextClass}>{item.imagePublicId}</p>
              </TableCell>
              <TableCell>
                <p>{formatDateTime(item.createdAt)}</p>
              </TableCell>
              <TableCell>
                <div className={deleteWrapClass}>
                  <Button
                    size="icon"
                    variant="ghost"
                    className={deleteButtonClass}
                    disabled={deletingBannerId === item._id}
                    onClick={() => onDelete(item._id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default AdminSettingsBannersTable;
