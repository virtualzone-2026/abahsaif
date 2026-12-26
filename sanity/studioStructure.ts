import type { StructureResolver } from "sanity/structure";
import { informationPages } from "../lib/site-content";

export const structure: StructureResolver = (S) => S.list().title("Konten Website").items([
  S.documentTypeListItem("post").title("Konten Utama"),
  S.divider(),
  S.listItem().title("Halaman Informasi").id("information-pages").child(
    S.list().title("Halaman Informasi").items(
      informationPages.map(page => S.listItem().id(page.id).title(page.title).child(
        S.document().schemaType("informationPage").documentId(page.id).title(page.title).initialValueTemplate(page.id)
      ))
    )
  ),
]);
