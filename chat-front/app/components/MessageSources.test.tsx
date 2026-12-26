import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MessageSources } from "./MessageSources";

describe("MessageSources", () => {
  it("renders nothing when sources list is empty", () => {
    const html = renderToStaticMarkup(<MessageSources sources={[]} />);
    expect(html).toBe("");
  });

  it("renders formatted PDF badges and page numbers", () => {
    const html = renderToStaticMarkup(
      <MessageSources
        sources={[
          {
            file: "07_Note_de_service_2026-14.pdf",
            pages: [1, 2],
            excerpt: "La durée minimale du PFE est de 18 semaines.",
          },
          {
            file: "02_Guide_stages_PFE_2026.pdf",
            pages: [4],
          },
        ]}
      />,
    );

    expect(html).toContain("Sources consultées (2)");
    expect(html).toContain("07 Note de service 2026-14");
    expect(html).toContain("p. 1, 2");
    expect(html).toContain("02 Guide stages PFE 2026");
    expect(html).toContain("p. 4");
  });
});
