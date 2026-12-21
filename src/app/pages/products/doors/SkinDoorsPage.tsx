import { DoorOpen } from "lucide-react";
import { useTranslation } from "react-i18next";
import { DoorPageShell, DoorGrid } from "./DoorCard";
import type { DoorProduct } from "./DoorCard";

const products: DoorProduct[] = [
  {
    id: "skin-1",
    name: "Skin Door 1",
    variants: [{ image: "doors/skin/skin-1", color: "" }],
    description: "",
    specs: ["Honeycomb Core","HDF Skin"],
  },
  {
    id: "skin-2",
    name: "Skin Door 2",
    variants: [{ image: "doors/skin/skin-2", color: "" }],
    description: "",
    specs: ["Honeycomb Core","HDF Skin"],
  },
  {
    id: "skin-3",
    name: "Skin Door 3",
    variants: [{ image: "doors/skin/skin-3", color: "" }],
    description: "",
    specs: ["Honeycomb Core","HDF Skin"],
  },
  {
    id: "skin-4",
    name: "Skin Door 4",
    variants: [{ image: "doors/skin/skin-4", color: "" }],
    description: "",
    specs: ["Honeycomb Core","HDF Skin"],
  },
  {
    id: "skin-5",
    name: "Skin Door 5",
    variants: [{ image: "doors/skin/skin-5", color: "" }],
    description: "",
    specs: ["Honeycomb Core","HDF Skin"],
  },
  {
    id: "skin-6",
    name: "Skin Door 6",
    variants: [{ image: "doors/skin/skin-6", color: "" }],
    description: "",
    specs: ["Honeycomb Core","HDF Skin"],
  },
  {
    id: "skin-7",
    name: "Skin Door 7",
    variants: [{ image: "doors/skin/skin-7", color: "" }],
    description: "",
    specs: ["Honeycomb Core","HDF Skin"],
  },
];

export function SkinDoorsPage() {
  const { t } = useTranslation();
  return (
    <DoorPageShell
      icon={DoorOpen}
      title={t('doors.skin_title')}
      subtitle={t('doors.skin_page_sub')}
      description={t('doors.skin_page_desc')}
      doorType="Skin Doors"
    >
      <DoorGrid products={products} doorType="Skin Doors" />
    </DoorPageShell>
  );
}
