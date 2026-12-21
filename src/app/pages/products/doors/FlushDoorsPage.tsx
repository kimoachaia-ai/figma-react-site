import { Layers } from "lucide-react";
import { useTranslation } from "react-i18next";
import { DoorPageShell, DoorGrid } from "./DoorCard";
import type { DoorProduct } from "./DoorCard";

// ── VENEER KEY ───────────────────────────────────────────────────────────────
// Set `tag` on each door to one of: "Red Oak" | "Walnut"
// Leave as "" if not yet assigned — it will appear under "All" but not in filters.
// ─────────────────────────────────────────────────────────────────────────────

const products: DoorProduct[] = [
  {
    id: "flush-1",
    name: "Flush Door 1",
    tag: "", // TODO: "Red Oak" or "Walnut"
    variants: [{ image: "doors/flush/flush-1", color: "" }],
    description: "",
    specs: ["Honeycomb Core", "Wood Veneer"],
    veneerOptions: ["Red Oak", "Walnut"],
  },
    {
    id: "flush-2",
    name: "Flush Door 2",
    tag: "", // TODO: "Red Oak" or "Walnut"
    variants: [{ image: "doors/flush/flush-2", color: "" }],
    description: "",
    specs: ["Honeycomb Core", "Wood Veneer"],
    veneerOptions: ["Red Oak", "Walnut"],
  },
  {
    id: "flush-3",
    name: "Flush Door 3",
    tag: "", // TODO: "Red Oak" or "Walnut"
    variants: [{ image: "doors/flush/flush-3", color: "" }],
    description: "",
    specs: ["Honeycomb Core", "Wood Veneer"],
    veneerOptions: ["Red Oak", "Walnut"],
  },
  {
    id: "flush-4",
    name: "Flush Door 4",
    tag: "", // TODO: "Red Oak" or "Walnut"
    variants: [{ image: "doors/flush/flush-4", color: "" }],
    description: "",
    specs: ["Honeycomb Core", "Wood Veneer"],
    veneerOptions: ["Red Oak", "Walnut"],
  },
  {
    id: "flush-5",
    name: "Flush Door 5",
    tag: "", // TODO: "Red Oak" or "Walnut"
    variants: [{ image: "doors/flush/flush-5", color: "" }],
    description: "",
    specs: ["Honeycomb Core", "Wood Veneer"],
    veneerOptions: ["Red Oak", "Walnut"],
  },
  {
    id: "flush-6",
    name: "Flush Door 6",
    tag: "", // TODO: "Red Oak" or "Walnut"
    variants: [{ image: "doors/flush/flush-6", color: "" }],
    description: "",
    specs: ["Honeycomb Core", "Wood Veneer"],
    veneerOptions: ["Red Oak", "Walnut"],
  },
  {
    id: "flush-8",
    name: "Flush Door 8",
    tag: "", // TODO: "Red Oak" or "Walnut"
    variants: [{ image: "doors/flush/flush-8", color: "" }],
    description: "",
    specs: ["Honeycomb Core", "Wood Veneer"],
    veneerOptions: ["Red Oak", "Walnut"],
  },
  {
    id: "flush-9",
    name: "Flush Door 9",
    tag: "", // TODO: "Red Oak" or "Walnut"
    variants: [{ image: "doors/flush/flush-9", color: "" }],
    description: "",
    specs: ["Honeycomb Core", "Wood Veneer"],
    veneerOptions: ["Red Oak", "Walnut"],
  },
  {
    id: "flush-10",
    name: "Flush Door 10",
    tag: "", // TODO: "Red Oak" or "Walnut"
    variants: [{ image: "doors/flush/flush-10", color: "" }],
    description: "",
    specs: ["Honeycomb Core", "Wood Veneer"],
    veneerOptions: ["Red Oak", "Walnut"],
  }
];

export function FlushDoorsPage() {
  const { t } = useTranslation();
  return (
    <DoorPageShell
      icon={Layers}
      title={t('doors.flush_title')}
      subtitle={t('doors.flush_page_sub')}
      description={t('doors.flush_page_desc')}
      doorType="Flush Doors"
    >
      <DoorGrid products={products} doorType="Flush Doors" />
    </DoorPageShell>
  );
}
