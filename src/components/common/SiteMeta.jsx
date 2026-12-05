import { useEffect } from "react";
import { SITE_URL, absoluteUrl } from "../../constants/site";

function setMeta(property, content) {
  if (!content) return;

  const isOg = property.startsWith("og:");
  const selector = isOg
    ? `meta[property="${property}"]`
    : `meta[name="${property}"]`;

  let node = document.querySelector(selector);
  if (!node) {
    node = document.createElement("meta");
    if (isOg) node.setAttribute("property", property);
    else node.setAttribute("name", property);
    document.head.appendChild(node);
  }
  node.setAttribute("content", content);
}

import { portfolioPages } from "../../constants/pages";

function SiteMeta({ pagePath }) {
  useEffect(() => {
    const pageLabel = portfolioPages[pagePath];
    if (pageLabel) {
      const title = `${pageLabel} | Premitha Chennupati`;
      document.title = title;
      setMeta("og:title", title);
      setMeta("twitter:title", title);
    }

    if (!SITE_URL) return;

    const ogImage = absoluteUrl("/og.png");

    setMeta("og:image", ogImage);
    setMeta("twitter:image", ogImage);
    setMeta("og:url", absoluteUrl(pagePath));

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", absoluteUrl(pagePath));
  }, [pagePath]);

  return null;
}

export default SiteMeta;
