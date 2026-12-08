import { jsxs, jsx } from "react/jsx-runtime";
import { usePage, Head } from "@inertiajs/react";
function SeoHead({
  title,
  description,
  robots,
  canonical,
  seo: propSeo,
  schemas: propSchemas
}) {
  const pageProps = usePage().props;
  const seo = propSeo ?? pageProps.seo;
  const schemas = propSchemas ?? pageProps.schemas ?? [];
  const resolvedTitle = seo?.title || title || "CarMart";
  const resolvedDescription = seo?.description || description || "";
  const resolvedRobots = seo?.robots || robots || "index, follow";
  const resolvedCanonical = seo?.canonical || canonical;
  const ogTitle = seo?.og?.title || resolvedTitle;
  const ogDescription = seo?.og?.description || resolvedDescription;
  const ogImage = seo?.og?.image;
  const ogUrl = seo?.og?.url || resolvedCanonical;
  const ogType = seo?.og?.type || "website";
  return /* @__PURE__ */ jsxs(Head, { title: resolvedTitle, children: [
    resolvedDescription && /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "description",
        name: "description",
        content: resolvedDescription
      }
    ),
    /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "robots",
        name: "robots",
        content: resolvedRobots
      }
    ),
    resolvedCanonical && /* @__PURE__ */ jsx(
      "link",
      {
        "head-key": "canonical",
        rel: "canonical",
        href: resolvedCanonical
      }
    ),
    /* @__PURE__ */ jsx("meta", { "head-key": "og:type", property: "og:type", content: ogType }),
    /* @__PURE__ */ jsx("meta", { "head-key": "og:title", property: "og:title", content: ogTitle }),
    ogDescription && /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "og:description",
        property: "og:description",
        content: ogDescription
      }
    ),
    ogUrl && /* @__PURE__ */ jsx("meta", { "head-key": "og:url", property: "og:url", content: ogUrl }),
    ogImage && /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "og:image",
        property: "og:image",
        content: ogImage
      }
    ),
    /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "twitter:card",
        name: "twitter:card",
        content: ogImage ? "summary_large_image" : "summary"
      }
    ),
    /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "twitter:title",
        name: "twitter:title",
        content: ogTitle
      }
    ),
    ogDescription && /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "twitter:description",
        name: "twitter:description",
        content: ogDescription
      }
    ),
    ogImage && /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "twitter:image",
        name: "twitter:image",
        content: ogImage
      }
    ),
    schemas.map((schema, index) => /* @__PURE__ */ jsx(
      "script",
      {
        "head-key": `schema-${index}`,
        type: "application/ld+json",
        dangerouslySetInnerHTML: {
          __html: JSON.stringify(schema)
        }
      },
      `schema-${index}`
    ))
  ] });
}
export {
  SeoHead as S
};
