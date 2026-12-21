import { Layers } from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProductCatalogPage } from "../../components/ProductCatalogPage";
import type { ProductItem } from "../../components/ProductCatalogPage";

export function FlooringPage() {
  const { t } = useTranslation();

  const products: ProductItem[] = [
    // AGT
    {
      id: "agt-corvina",
      name: "AGT Corvina",
      brand: "AGT",
      variants: [
        { image: "flooring/agt-corvina-anita-801", color: "Anita (801)" },
        { image: "flooring/agt-corvina-kaleo-802", color: "Kaleo (802)" },
        { image: "flooring/agt-corvina-pigato-803", color: "Pigato (803)" },
        { image: "flooring/agt-corvina-albana-804", color: "Albana (804)" },
        { image: "flooring/agt-corvina-molette-805", color: "Molette (805)" },
        { image: "flooring/agt-corvina-perle-806", color: "Perle (806)" },
        { image: "flooring/agt-corvina-astera-807", color: "Astera (807)" },
        { image: "flooring/agt-corvina-vega-808", color: "Vega (808)" },
        { image: "flooring/agt-corvina-faba-809", color: "Faba (809)" },
      ],
      description: t('flooring.agt_corvina_desc'),
      specs: ["7.5mm", "AC3 Resistance (31)", "HDF Core", "Turkish Made"],
    },
    {
      id: "agt-bella-neo",
      name: "AGT Bella Neo",
      brand: "AGT",
      variants: [
        { image: "flooring/agt-bella-neo-lilies-101", color: "Lilies (101)" },
        { image: "flooring/agt-bella-neo-acacia-103", color: "Acacia (103)" },
        { image: "flooring/agt-bella-neo-freesia-105", color: "Freesia (105)" },
        { image: "flooring/agt-bella-neo-daphne-108", color: "Daphne (108)" },
        { image: "flooring/agt-bella-neo-gardenia-109", color: "Gardenia (109)" },
        { image: "flooring/agt-bella-neo-yucca-113", color: "Yucca (113)" },
      ],
      description: t('flooring.agt_bella_neo_desc'),
      specs: ["8mm", "AC3 Resistance (31)", "HDF Core", "Turkish Made"],
    },
    {
      id: "agt-natura-select",
      name: "AGT Natura Select",
      brand: "AGT",
      variants: [
        { image: "flooring/agt-natura-select-shiraz-oak-200", color: "Shiraz Oak (200)" },
        { image: "flooring/agt-natura-select-natura-oak-204", color: "Natura Oak (204)" },
        { image: "flooring/agt-natura-select-olympus-oak-208", color: "Olympus Oak (208)" },
        { image: "flooring/agt-natura-select-teos-230", color: "Teos (230)" },
      ],
      description: t('flooring.agt_natura_select_desc'),
      specs: ["8mm", "AC4 Resistance (32)", "HDF Core", "Turkish Made"],
    },
    {
      id: "agt-effect",
      name: "AGT Effect",
      brand: "AGT",
      variants: [
        { image: "flooring/agt-effect-toros-901", color: "Toros (901)" },
        { image: "flooring/agt-effect-tibet-902", color: "Tibet (902)" },
        { image: "flooring/agt-effect-everest-903", color: "Everest (903)" },
        { image: "flooring/agt-effect-alp-904", color: "ALP (904)" },
        { image: "flooring/agt-effect-fuji-905", color: "Fuji (905)" },
        { image: "flooring/agt-effect-pamir-906", color: "Pamir (906)" },
        { image: "flooring/agt-effect-ural-907", color: "Ural (907)" },
        { image: "flooring/agt-effect-altay-908", color: "Altay (908)" },
        { image: "flooring/agt-effect-rosso-909", color: "Rosso (909)" },
        { image: "flooring/agt-effect-nirvana-910", color: "Nirvana (910)" },
        { image: "flooring/agt-effect-elbruz-911", color: "Elbruz (911)" },
        { image: "flooring/agt-effect-solaro-912", color: "Solaro (912)" },
        { image: "flooring/agt-effect-atlas-913", color: "Atlas (913)" },
      ],
      description: t('flooring.agt_effect_desc'),
      specs: ["8mm", "AC4 Resistance (32)", "V4 Groove", "HDF Core", "Turkish Made"],
    },
    // TerraClick
    {
      id: "tc-7mm",
      name: "TerraClick 7mm",
      brand: "TerraClick",
      variants: [
        { image: "flooring/tc-7mm-inci-cam-30a", color: "Inci Cam (30A)" },
        { image: "flooring/tc-7mm-jasper-oak-31a", color: "Jasper Oak (31A)" },
        { image: "flooring/tc-7mm-akik-mese-32a", color: "Akik Mese (32A)" },
        { image: "flooring/tc-7mm-topaz-oak-33a", color: "Topaz Oak (33A)" },
        { image: "flooring/tc-7mm-kirstal-mese-34a", color: "Kirstal Mese (34A)" },
        { image: "flooring/tc-7mm-amber-oak-60b", color: "Amber Oak (60B)" },
        { image: "flooring/tc-7mm-opal-mese-63b", color: "Opal Mese (63B)" },
      ],
      description: t('flooring.tc_7mm_desc'),
      specs: ["7mm", "AC3 Resistance (31)", "HDF Core", "Turkish Made"],
    },
    {
      id: "tc-8mm",
      name: "TerraClick 8mm",
      brand: "TerraClick",
      variants: [
        { image: "flooring/tc-8mm-sevilla-20a", color: "Sevilla (20A)" },
        { image: "flooring/tc-8mm-santorini-25a", color: "Santorini (25A)" },
        { image: "flooring/tc-8mm-lima-29a", color: "Lima (29A)" },
        { image: "flooring/tc-8mm-panama-62b", color: "Panama (62B)" },
        { image: "flooring/tc-8mm-beyaz-mese-324", color: "Beyaz Mese (324)" },
        { image: "flooring/tc-8mm-roma-633", color: "Roma (633)" },
        { image: "flooring/tc-8mm-sumela-643", color: "Sumela (643)" },
        { image: "flooring/tc-8mm-truva-719", color: "Truva (719)" },
        { image: "flooring/tc-8mm-lara-741", color: "Lara (741)" },
      ],
      description: t('flooring.tc_8mm_desc'),
      specs: ["8mm", "AC3 Resistance (31)", "HDF Core", "Turkish Made"],
    },
    // VarioClick
    {
      id: "vc-standard",
      name: "VarioClick Standard",
      brand: "VarioClick",
      variants: [
        { image: "flooring/vc-standard-serengeti-26a", color: "Serengeti (26A)" },
        { image: "flooring/vc-standard-karakum-27a", color: "Karakum (27A)" },
        { image: "flooring/vc-standard-gobi-28a", color: "Gobi (28A)" },
        { image: "flooring/vc-standard-akasya-336", color: "Akasya (336)" },
        { image: "flooring/vc-standard-manyas-645", color: "Manyas (645)" },
        { image: "flooring/vc-standard-koycegiz-836", color: "Koycegiz (836)" },
      ],
      description: t('flooring.vc_standard_desc'),
      specs: ["8mm", "AC4 Resistance (32)", "HDF Core", "Turkish Made"],
    },
    {
      id: "vc-chevron",
      name: "VarioClick Chevron",
      brand: "VarioClick",
      variants: [
        { image: "flooring/vc-chevron-alp-macar-1617c", color: "ALP Macar (1617C)" },
        { image: "flooring/vc-chevron-dogal-macar-2021c", color: "Dogal Macar (2021C)" },
        { image: "flooring/vc-chevron-antrasit-macar-2223c", color: "Antrasit Macar (2223C)" },
        { image: "flooring/vc-chevron-otantik-macar-1819c", color: "Otantik Macar (1819C)" },
      ],
      description: t('flooring.vc_chevron_desc'),
      specs: ["8mm", "AC4 Resistance (32)", "HDF Core", "Turkish Made"],
    },
    {
      id: "vc-naturel-line",
      name: "VarioClick Naturel Line",
      brand: "VarioClick",
      variants: [
        { image: "flooring/vc-naturel-line-alto-73c", color: "Alto (73C)" },
        { image: "flooring/vc-naturel-line-arya-74c", color: "Arya(74C)" },
        { image: "flooring/vc-naturel-line-lento-75c", color: "Lento (75C)" },
        { image: "flooring/vc-naturel-line-melody-76c", color: "Melody ()76C" },
        { image: "flooring/vc-naturel-line-movido-77c", color: "Movido (77C)" },
        { image: "flooring/vc-naturel-line-rapsodi-78c", color: "Rapsodi (78C)" },
        { image: "flooring/vc-naturel-line-symphony-80c", color: "Symphony (80C)" },
        { image: "flooring/vc-naturel-line-serenad-81c", color: "Serenad (81C)" },
      ],
      description: t('flooring.vc_naturel_line_desc'),
      specs: ["8mm", "AC5 Resistance (33)", "v4 Groove", "HDF Core", "Turkish Made"],
    },
  ];

  return (
    <ProductCatalogPage
      icon={Layers}
      title={t('flooring.title')}
      subtitle={t('flooring.subtitle')}
      description={t('flooring.description')}
      contactCategory="Laminate Flooring"
      filters={["AGT", "TerraClick", "VarioClick"]}
      filterKey={(p) => p.brand ?? ""}
      products={products}
    />
  );
}
