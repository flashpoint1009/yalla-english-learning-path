import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const origin = "https://farida.storhup.com";
export default function PageMetadata() {
  const { pathname, search } = useLocation();
  const home = pathname === "/";
  const privatePage = !home || new URLSearchParams(search).has("preview");
  const title = home ? "فريدة — تعلم الإنجليزي للأطفال بشرح بالمصري" : pathname === "/builder" ? "استوديو بناء الدروس | فريدة" : "الصفحة مش موجودة | فريدة";
  return <Helmet>
    <title>{title}</title>
    <meta name="robots" content={privatePage ? "noindex, nofollow" : "index, follow, max-image-preview:large"} />
    <link rel="canonical" href={`${origin}${pathname}`} />
    <meta property="og:url" content={`${origin}${pathname}`} />
  </Helmet>;
}
