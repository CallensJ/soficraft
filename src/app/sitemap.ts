import type { MetadataRoute } from "next";
import { URL_SITE } from "../lib/site";

const PAGES = ["", "/a-propos", "/galerie", "/commande", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((page) => ({ url: `${URL_SITE}${page}` }));
}
