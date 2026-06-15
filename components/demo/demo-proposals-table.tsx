"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Download, Eye, Pencil, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/custom/status-badge";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import type { Proposal } from "@/types/proposal";

interface DemoProposalsTableProps {
  proposals: Proposal[];
  totalCount?: number;
  currentPage?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
  showPagination?: boolean;
}

export function DemoProposalsTable({
  proposals,
  totalCount,
  currentPage = 1,
  pageSize = 10,
  onPageChange,
  showPagination = true,
}: DemoProposalsTableProps) {
  const router = useRouter();
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const total = totalCount ?? proposals.length;
  const totalPages = Math.ceil(total / pageSize);
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, total);

  const handleView = (id: string) => {
    router.push(`/demo/proposals/${id}`);
  };

  const handleEdit = (id: string) => {
    toast.info("Editing is not available in demo mode. Sign up to use this feature.");
  };

  const handleDownload = (id: string) => {
    toast.info("Download is not available in demo mode. Sign up to use this feature.");
  };

  const handleDelete = (id: string) => {
    setDeleteTargetId(id);
  };

  const showDownload = (status: string) =>
    ["generated", "edited", "sent", "won"].includes(status);

  return (
    <>
      <div className="rounded-xl border border-hairline bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-surface-soft hover:bg-surface-soft">
              <TableHead className="text-xs font-medium uppercase tracking-wider text-body">Client Name</TableHead>
              <TableHead className="text-xs font-medium uppercase tracking-wider text-body">Project Title</TableHead>
              <TableHead className="text-xs font-medium uppercase tracking-wider text-body">Status</TableHead>
              <TableHead className="text-xs font-medium uppercase tracking-wider text-body">Date Created</TableHead>
              <TableHead className="text-xs font-medium uppercase tracking-wider text-body text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {proposals.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-32 text-center text-body">
                  No proposals found.
                </TableCell>
              </TableRow>
            ) : (
              proposals.map((proposal) => (
                <TableRow key={proposal.id} className="group">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="size-8 rounded-full bg-[#e7e7f5] text-xs font-medium text-[#5b616e]">
                        <AvatarFallback>{proposal.initials}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-ink">{proposal.clientName}</span>
                        <span className="text-xs text-muted-text">{proposal.companyName}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-body">{proposal.projectTitle}</span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={proposal.status} />
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm text-body">{proposal.date}</span>
                      <span className="text-xs text-muted-text">{proposal.updatedDate}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8"
                        onClick={() => handleView(proposal.id)}
                        title="View proposal"
                      >
                        <Eye className="size-4 text-body" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className={`size-8 ${proposal.status === "intake_received" ? "opacity-40 pointer-events-none" : ""}`}
                        onClick={() => handleEdit(proposal.id)}
                        disabled={proposal.status === "intake_received"}
                        title={proposal.status === "intake_received" ? "Edit unavailable for intake proposals" : "Edit proposal"}
                      >
                        <Pencil className={`size-4 ${proposal.status === "intake_received" ? "text-muted-text" : "text-body"}`} />
                      </Button>
                      {showDownload(proposal.status) && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8"
                          onClick={() => handleDownload(proposal.id)}
                          title="Download proposal"
                        >
                          <Download className="size-4 text-body" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 hover:bg-destructive/10"
                        onClick={() => handleDelete(proposal.id)}
                        title="Delete proposal"
                      >
                        <Trash2 className="size-4 text-body hover:text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {showPagination && (
          <div className="flex items-center justify-between border-t border-hairline bg-surface-soft/30 px-6 py-4">
            <span className="text-sm text-muted-text">
              Showing {startItem}-{endItem} of {total} proposals
            </span>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                disabled={currentPage <= 1}
                onClick={() => onPageChange?.(currentPage - 1)}
              >
                <ChevronLeft className="size-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "ghost"}
                  size="icon"
                  className="size-8"
                  onClick={() => onPageChange?.(page)}
                >
                  {page}
                </Button>
              ))}
              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                disabled={currentPage >= totalPages}
                onClick={() => onPageChange?.(currentPage + 1)}
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={deleteTargetId !== null}
        onOpenChange={(open) => { if (!open) setDeleteTargetId(null); }}
        title="Delete Proposal"
        description="Deleting is not available in demo mode. Sign up to use this feature."
        confirmLabel="OK"
        cancelLabel="Cancel"
        variant="default"
        onConfirm={() => {
          toast.info("Deleting is not available in demo mode. Sign up to use this feature.");
          setDeleteTargetId(null);
        }}
      />
    </>
  );
}