"use client";

import * as React from "react";
import { DownloadIcon, Share2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { ShareImageInput } from "@/modules/cards/share-image";

type State =
  | { step: "building" }
  | { step: "ready"; blob: Blob; preview: string; url: string }
  | { step: "error" };

/**
 * "Share as image": builds the picture, shows it, then shares or downloads it.
 *
 * Two taps on purpose. Drawing the card takes a couple of seconds, and a
 * browser only opens the share sheet straight after a tap; by the time the
 * picture is ready the first tap has expired (Safari is strict about this).
 * So the first tap builds and previews, and the second, fresh tap shares.
 */
type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Resolves the link and the card at the moment the dialog opens. */
  prepare: () => Promise<ShareImageInput>;
  /** "Wedding Invitation — Aisha & Bilal", sent as the message with the picture. */
  title: string;
  fileBase: string;
};

export function ShareImageDialog({ open, onOpenChange, ...body }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Share as an image</DialogTitle>
          <DialogDescription>
            A picture guests can see without tapping anything. The QR code and link on it open the full animated
            invitation, with the map and RSVP.
          </DialogDescription>
        </DialogHeader>
        {/* Mounted per opening, so each one starts from "building" with the card as it is now. */}
        {open && <ShareImageBody {...body} />}
      </DialogContent>
    </Dialog>
  );
}

function ShareImageBody({ prepare, title, fileBase }: Omit<Props, "open" | "onOpenChange">) {
  const [state, setState] = React.useState<State>({ step: "building" });
  const [canShareFiles, setCanShareFiles] = React.useState(false);
  const prepareRef = React.useRef(prepare);
  React.useEffect(() => {
    prepareRef.current = prepare;
  }, [prepare]);

  React.useEffect(() => {
    let cancelled = false;
    let preview = "";
    (async () => {
      try {
        const input = await prepareRef.current();
        const { buildShareImageBlob } = await import("@/modules/cards/share-image");
        const blob = await buildShareImageBlob(input);
        if (cancelled) return;
        preview = URL.createObjectURL(blob);
        setState({ step: "ready", blob, preview, url: input.url });
        // Asked with a real file, on touch devices only: desktop share sheets
        // rarely have WhatsApp in them, and Download is the better button there.
        const probe = new File([blob], "invitation.jpg", { type: "image/jpeg" });
        setCanShareFiles(
          typeof navigator.canShare === "function" &&
            navigator.canShare({ files: [probe] }) &&
            window.matchMedia?.("(pointer: coarse)").matches === true,
        );
      } catch {
        if (!cancelled) setState({ step: "error" });
      }
    })();
    return () => {
      cancelled = true;
      if (preview) URL.revokeObjectURL(preview);
    };
  }, []);

  const filename = `${fileBase}-invitation.jpg`;

  async function share() {
    if (state.step !== "ready") return;
    try {
      await navigator.share({
        files: [new File([state.blob], filename, { type: "image/jpeg" })],
        // One text field with the link inside it. A separate `url` makes some
        // apps keep only the link and drop the words.
        text: `${title}\n${state.url}`,
      });
    } catch {
      /* the sheet was dismissed — not an error */
    }
  }

  function download() {
    if (state.step !== "ready") return;
    const a = document.createElement("a");
    a.href = state.preview;
    a.download = filename;
    a.click();
  }

  return (
    <>
        <div className="mx-auto w-full max-w-[240px]">
          {state.step === "ready" ? (
            // eslint-disable-next-line @next/next/no-img-element -- a blob URL made in the browser
            <img src={state.preview} alt="Your invitation as an image, with the link and QR code under it" className="block h-auto w-full rounded-xl border border-border/70 shadow-sm" />
          ) : (
            <div className="grid aspect-[1080/1586] w-full place-items-center rounded-xl border border-border/70 bg-muted/40 px-4 text-center text-sm text-muted-foreground" role="status">
              {state.step === "error" ? "Sorry — couldn't make the image. Close this and try again." : "Drawing your card…"}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2">
          {canShareFiles && (
            <Button onClick={share} disabled={state.step !== "ready"} className="w-full">
              <Share2Icon className="size-4" /> Share image
            </Button>
          )}
          <Button variant={canShareFiles ? "outline" : "default"} onClick={download} disabled={state.step !== "ready"} className="w-full">
            <DownloadIcon className="size-4" /> Download image
          </Button>
        </div>
    </>
  );
}
