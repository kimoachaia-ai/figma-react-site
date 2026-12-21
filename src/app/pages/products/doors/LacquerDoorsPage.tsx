import { Paintbrush } from "lucide-react";
import { useTranslation } from "react-i18next";
import { DoorPageShell, DoorGrid } from "./DoorCard";
import type { DoorProduct } from "./DoorCard";

const products: DoorProduct[] = [
  {
    id: "lacquer-1",
    name: "Lacquer Door 1",
    variants: [{ image: "doors/lacquer/lacquer-1", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-2",
    name: "Lacquer Door 2",
    variants: [{ image: "doors/lacquer/lacquer-2", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-3",
    name: "Lacquer Door 3",
    variants: [{ image: "doors/lacquer/lacquer-3", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-4",
    name: "Lacquer Door 4",
    variants: [{ image: "doors/lacquer/lacquer-4", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-5",
    name: "Lacquer Door 5",
    variants: [{ image: "doors/lacquer/lacquer-5", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-6",
    name: "Lacquer Door 6",
    variants: [{ image: "doors/lacquer/lacquer-6", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-7",
    name: "Lacquer Door 7",
    variants: [{ image: "doors/lacquer/lacquer-7", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-8",
    name: "Lacquer Door 8",
    variants: [{ image: "doors/lacquer/lacquer-8", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-9",
    name: "Lacquer Door 9",
    variants: [{ image: "doors/lacquer/lacquer-9", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-10",
    name: "Lacquer Door 10",
    variants: [{ image: "doors/lacquer/lacquer-10", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-11",
    name: "Lacquer Door 11",
    variants: [{ image: "doors/lacquer/lacquer-11", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-12",
    name: "Lacquer Door 12",
    variants: [{ image: "doors/lacquer/lacquer-12", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-13",
    name: "Lacquer Door 13",
    variants: [{ image: "doors/lacquer/lacquer-13", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-14",
    name: "Lacquer Door 14",
    variants: [{ image: "doors/lacquer/lacquer-14", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-15",
    name: "Lacquer Door 15",
    variants: [{ image: "doors/lacquer/lacquer-15", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-16",
    name: "Lacquer Door 16",
    variants: [{ image: "doors/lacquer/lacquer-16", color: "" }],
    description: "",
    specs: [],
  },
  {
    id: "lacquer-17",
    name: "Lacquer Door 17",
    variants: [{ image: "doors/lacquer/lacquer-17", color: "" }],
    description: "",
    specs: [],
  },
];

export function LacquerDoorsPage() {
  const { t } = useTranslation();
  return (
    <DoorPageShell
      icon={Paintbrush}
      title={t('doors.lacquer_title')}
      subtitle={t('doors.lacquer_page_sub')}
      description={t('doors.lacquer_page_desc')}
      doorType="Lacquer Doors"
    >
      <DoorGrid products={products} doorType="Lacquer Doors" />
    </DoorPageShell>
  );
}
