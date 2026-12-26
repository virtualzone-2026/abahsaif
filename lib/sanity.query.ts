import { client } from "./sanity.client";
import { cache } from "react";
import { parentCategory, searchPatterns, type InformationPageDefinition } from "./site-content";
import type { PortableTextBlock } from "@portabletext/types";

export type PostSummary = {
  _id: string; title: string; slug: string; image?: string | null;
  publishedAt?: string; category: string; subCategory?: string; excerpt?: string;
};
export type PostDetail = PostSummary & {
  body?: PortableTextBlock[]; author?: string; attachmentUrl?: string; attachmentDescription?: string;
};
export type InformationPage = {
  _id: string; title: string; summary?: string; body?: PortableTextBlock[]; image?: string; imageAlt?: string; _updatedAt: string;
};
const options = { next: { revalidate: 0 } };
const projection = `_id, title, "slug": slug.current, "image": mainImage.asset->url, publishedAt, category, subCategory`;
const valid = `_type == "post" && defined(slug.current) && defined(title)`;
const ordered = `order(coalesce(publishedAt, _createdAt) desc)`;
const excerpt = `"excerpt": array::join(string::split(pt::text(body), "")[0...150], "")`;
const detail = `${projection}, body, author, "attachmentUrl": attachment.asset->url, "attachmentDescription": attachment.description`;

export const getAllPosts = cache(async () => client.fetch<PostSummary[]>(
  `*[${valid}] | ${ordered}[0...15]{${projection}}`, {}, options
));
export const getNewsPosts = cache(async () => client.fetch<PostSummary[]>(
  `*[${valid} && category == "berita"] | ${ordered}[0...8]{${projection}}`, {}, options
));
export const getArticlePosts = cache(async () => client.fetch<PostSummary[]>(
  `*[${valid} && category == "artikel"] | ${ordered}[0...5]{${projection}}`, {}, options
));
export const getKhutbahPosts = cache(async () => client.fetch<PostSummary[]>(
  `*[${valid} && category == "khutbah"] | ${ordered}[0...5]{${projection}}`, {}, options
));
export async function getPostsByCategory(category: string) {
  const parent = parentCategory(category);
  if (!parent) return [];
  return client.fetch<PostSummary[]>(
    `*[${valid} && category == $parent && ($parent == $category || subCategory == $category)] | ${ordered}{${projection}, ${excerpt}}`,
    { parent, category }, options
  );
}
export const getSinglePost = cache(async (category: string, slug: string) => {
  if (!slug || !parentCategory(category)) return null;
  const parent = parentCategory(category);
  return client.fetch<PostDetail | null>(
    `*[${valid} && slug.current == $slug && category == $parent && ($parent == $category || subCategory == $category)][0]{${detail}}`,
    { slug, parent, category }, options
  );
});
export async function getPostByUniqueSlug(slug: string) {
  if (!slug) return null;
  const posts = await client.fetch<PostSummary[]>(
    `*[${valid} && slug.current == $slug][0...2]{${projection}}`, { slug }, options);
  return posts.length === 1 ? posts[0] : null;
}
export async function getRelatedPosts(category: string, currentSlug: string) {
  return client.fetch<PostSummary[]>(
    `*[${valid} && category == $category && slug.current != $currentSlug] | ${ordered}[0...3]{${projection}}`,
    { category: parentCategory(category), currentSlug }, options
  );
}
export async function searchPosts(query: string) {
  const patterns = searchPatterns(query);
  if (!patterns.length) return [];
  return client.fetch<PostSummary[]>(
    `*[${valid} && (title match $patterns || pt::text(body) match $patterns)] | ${ordered}[0...40]{${projection}, ${excerpt}}`,
    { patterns }, options
  );
}
export const getInformationPage = cache(async (id: InformationPageDefinition["id"]) =>
  client.fetch<InformationPage | null>(
    `*[_type == "informationPage" && _id == $id][0]{_id,title,summary,body,"image":mainImage.asset->url,"imageAlt":mainImage.alt,_updatedAt}`,
    { id }, options
  )
);
