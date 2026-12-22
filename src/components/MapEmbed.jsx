import { useTranslation } from "react-i18next";
import { safeGetEmbedUrl } from "../utils/mapsEmbed";

export default function MapEmbed({ address, height = 360, mode = "place" }) {
  const { t } = useTranslation("common");
  const src = safeGetEmbedUrl(address, { mode });

  if (!src) {
    return <div className="map-placeholder">{t("map.unavailable")}</div>;
  }

  return (
    <iframe
      src={src}
      title={t("map.title", { address })}
      width="100%"
      height={height}
      style={{ border: 0 }}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}
