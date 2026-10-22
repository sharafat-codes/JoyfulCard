"use client";

import * as React from "react";
import { toast } from "sonner";
import { Trash2Icon, LoaderCircleIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { adminDeleteCard } from "@/modules/admin/actions";

export function AdminCardDelete({ id }: { id: string }) {
  const [open, setOpen] = React.useState(false);
  const [busy, setBusy] = React.useState(false);

  async function confirm() {
    setBusy(true);
    try {
      const res = await adminDeleteCard(id);
      if (res.ok) toast.success("Invitation removed.");
      else toast.error(res.error ?? "That didn't work.");
      setOpen(false);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive">
        <Trash2Icon className="size-3" /> Remove
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remove this invitation?</DialogTitle>
            <DialogDescription>
              The share link stops working for every guest and all RSVP replies are deleted. The host is not notified.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)} disabled={busy}>Keep</Button>
            <Button variant="destructive" onClick={confirm} disabled={busy}>
              {busy && <LoaderCircleIcon className="animate-spin" />} Remove
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
