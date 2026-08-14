"use client";

import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { IconButton } from "@/components/ui/icon-button";
import { Tooltip } from "@/components/ui/tooltip";
import { useToast } from "@/components/ui/toast";
import { ModalContent, ModalRoot, ModalTrigger } from "@/components/ui/modal";
import {
  DrawerContent,
  DrawerRoot,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  SelectContent,
  SelectItem,
  SelectRoot,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/** Every stateful primitive, exercised. Verification surface only. */
export function InteractiveDemo({ closeLabel }: { closeLabel: string }) {
  const toast = useToast();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-3">
        <ModalRoot>
          <ModalTrigger asChild>
            <Button variant="outline">Open modal</Button>
          </ModalTrigger>
          <ModalContent
            title="Modal title"
            description="Focus is trapped, escape closes, and focus returns to the trigger."
            closeLabel={closeLabel}
          >
            <p className="text-base text-text-muted">
              Body content sits on `surface-overlay` so it separates from the
              page behind it without a shadow doing the work.
            </p>
          </ModalContent>
        </ModalRoot>

        <DrawerRoot>
          <DrawerTrigger asChild>
            <Button variant="outline">Open drawer (end)</Button>
          </DrawerTrigger>
          <DrawerContent side="end" title="Drawer" closeLabel={closeLabel}>
            <p className="text-base text-text-muted">
              Opens from the inline-end edge — right in LTR, left in RTL.
            </p>
          </DrawerContent>
        </DrawerRoot>

        <DrawerRoot>
          <DrawerTrigger asChild>
            <Button variant="outline">Drawer (start)</Button>
          </DrawerTrigger>
          <DrawerContent side="start" title="Drawer" closeLabel={closeLabel}>
            <p className="text-base text-text-muted">Mirrors the one above.</p>
          </DrawerContent>
        </DrawerRoot>

        <Button
          variant="technical"
          onClick={() => toast("success", "Saved successfully.")}
        >
          Success toast
        </Button>
        <Button
          variant="ghost"
          onClick={() => toast("danger", "Something went wrong.")}
        >
          Danger toast
        </Button>

        <Tooltip content="Supplementary only — never the sole source of meaning.">
          <IconButton label="More information" variant="outline">
            <Info aria-hidden="true" />
          </IconButton>
        </Tooltip>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field
          label="Full name"
          helper="As it should appear on the invoice."
          required
        >
          <Input placeholder="Type here" />
        </Field>

        <Field label="Email" error="Enter a valid email address." required>
          <Input type="email" defaultValue="not-an-email" />
        </Field>

        <Field label="Service">
          <SelectRoot>
            <SelectTrigger>
              <SelectValue placeholder="Choose a service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="brand">Brand identity</SelectItem>
              <SelectItem value="video">Video &amp; content</SelectItem>
              <SelectItem value="web">Web development</SelectItem>
              <SelectItem value="ai">AI &amp; digital solutions</SelectItem>
            </SelectContent>
          </SelectRoot>
        </Field>

        <Field label="Project description" helper="A few sentences is plenty.">
          <Textarea placeholder="Tell us what you need" />
        </Field>
      </div>
    </div>
  );
}
