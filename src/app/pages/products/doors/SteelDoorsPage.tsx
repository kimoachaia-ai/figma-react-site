import { Shield } from "lucide-react";
import { useTranslation } from "react-i18next";
import { DoorPageShell, DoorGrid } from "./DoorCard";
import type { DoorProduct } from "./DoorCard";

const products: DoorProduct[] = [
  {
    id: "steel-1",
    name: "Steel Door 1",
    variants: [{ image: "doors/steel/steel-1", color: "" }],
    description: "",
    specs: ["Steel Shell", "Insulated Core", "Multi-point Lock"],
  },
  {
    id: "steel-4",
    name: "Steel Door 4",
    variants: [{ image: "doors/steel/steel-4", color: "" }],
    description: "",
    specs: ["Steel Shell", "Insulated Core", "Multi-point Lock"],
  },
  {
    id: "steel-5",
    name: "Steel Door 5",
    variants: [{ image: "doors/steel/steel-5", color: "" }],
    description: "",
    specs: ["Steel Shell", "Insulated Core", "Multi-point Lock"],
  },
  {
    id: "steel-8",
    name: "Steel Door 8",
    variants: [{ image: "doors/steel/steel-8", color: "" }],
    description: "",
    specs: ["Steel Shell", "Insulated Core", "Multi-point Lock"],
  },
  {
    id: "steel-9",
    name: "Steel Door 9",
    variants: [{ image: "doors/steel/steel-9", color: "" }],
    description: "",
    specs: ["Steel Shell", "Insulated Core", "Multi-point Lock"],
  },
  {
    id: "steel-10",
    name: "Steel Door 10",
    variants: [{ image: "doors/steel/steel-10", color: "" }],
    description: "",
    specs: ["Steel Shell", "Insulated Core", "Multi-point Lock"],
  },
  {
    id: "steel-12",
    name: "Steel Door 12",
    variants: [{ image: "doors/steel/steel-12", color: "" }],
    description: "",
    specs: ["Steel Shell", "Insulated Core", "Multi-point Lock"],
  },
  {
    id: "steel-14",
    name: "Steel Door 14",
    variants: [{ image: "doors/steel/steel-14", color: "" }],
    description: "",
    specs: ["Steel Shell", "Insulated Core", "Multi-point Lock"],
  },
  {
    id: "steel-16",
    name: "Steel Door 16",
    variants: [{ image: "doors/steel/steel-16", color: "" }],
    description: "",
    specs: ["Steel Shell", "Insulated Core", "Multi-point Lock"],
  },
  {
    id: "steel-17",
    name: "Steel Door 17",
    variants: [{ image: "doors/steel/steel-17", color: "" }],
    description: "",
    specs: ["Steel Shell", "Insulated Core", "Multi-point Lock"],
  },
  {
    id: "steel-18",
    name: "Steel Door 18",
    variants: [{ image: "doors/steel/steel-18", color: "" }],
    description: "",
    specs: ["Steel Shell", "Insulated Core", "Multi-point Lock"],
  },
  {
    id: "steel-20",
    name: "Steel Door 20",
    variants: [{ image: "doors/steel/steel-20", color: "" }],
    description: "",
    specs: ["Steel Shell", "Insulated Core", "Multi-point Lock"],
  },
  {
    id: "steel-22",
    name: "Steel Door 22",
    variants: [{ image: "doors/steel/steel-22", color: "" }],
    description: "",
    specs: ["Steel Shell", "Insulated Core", "Multi-point Lock"],
  }
];

export function SteelDoorsPage() {
  const { t } = useTranslation();
  return (
    <DoorPageShell
      icon={Shield}
      title={t('doors.steel_title')}
      subtitle={t('doors.steel_page_sub')}
      description={t('doors.steel_page_desc')}
      doorType="Turkish Steel Doors"
    >
      <DoorGrid products={products} doorType="Turkish Steel Doors" />
    </DoorPageShell>
  );
}
