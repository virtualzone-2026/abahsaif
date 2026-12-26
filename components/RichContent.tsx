import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "@/lib/sanity.client";
import { safeContentLink } from "@/lib/site-content";
import type { PortableTextBlock } from "@portabletext/types";
const builder = createImageUrlBuilder(client);
const components: PortableTextComponents = {
  types: {
    image: ({ value }) => value?.asset?._ref ? <figure>
      <img src={builder.image(value).width(1000).fit("max").auto("format").url()} alt={value.alt || ""} loading="lazy" />
      {value.caption && <figcaption>{value.caption}</figcaption>}
    </figure> : null,
  },
  marks: {
    link: ({ children, value }) => {
      const href = safeContentLink(value?.href);
      return href ? <a href={href}>{children}</a> : <>{children}</>;
    },
  },
  block: { normal: ({ children }) => <p dir="auto">{children}</p>, blockquote: ({children}) => <blockquote dir="auto">{children}</blockquote> },
};
export default function RichContent({ value }: { value?: PortableTextBlock[] }) {
  return <div className="rich-content">{value?.length ? <PortableText value={value} components={components} /> : null}</div>;
}
