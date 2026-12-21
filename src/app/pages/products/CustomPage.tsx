import { Settings2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProductPage } from "../../components/ProductPage";

export function CustomPage() {
  const { t } = useTranslation();

  return (
    <ProductPage
      icon={Settings2}
      title={t('custom_mfg.title')}
      subtitle={t('custom_mfg.subtitle')}
      description={t('custom_mfg.description')}
      features={[
        t('custom_mfg.f1'),
        t('custom_mfg.f2'),
        t('custom_mfg.f3'),
        t('custom_mfg.f4'),
      ]}
      details={t('custom_mfg.details')}
      contactCategory="Custom Manufacturing"
      imageId="pages/custom-workshop"
    />
  );
}
