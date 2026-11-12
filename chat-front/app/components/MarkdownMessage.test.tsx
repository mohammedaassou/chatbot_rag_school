import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MarkdownMessage } from "./MarkdownMessage";
import { markdownCases, tableMarkdown, taskMarkdown, unsafeMarkdown } from "./markdown.fixtures";

describe("MarkdownMessage", () => {
  it.each(markdownCases)("renders $name", ({ content, expected }) => {
    // Each Markdown example should produce the expected semantic HTML.
    const actual = renderToStaticMarkup(<MarkdownMessage content={content} />);
    const actualContent = actual.slice(actual.indexOf(">") + 1, actual.lastIndexOf("</div>"));
    expect(actualContent).toBe(expected);
  });

  it("renders GitHub tables with header and data cells", () => {
    // Table syntax should become a readable table instead of pipe characters.
    const content = tableMarkdown;
    const actual = renderToStaticMarkup(<MarkdownMessage content={content} />);
    expect(actual).toContain("<table>");
    expect(actual).toContain("<th>Document</th>");
    expect(actual).toContain("<td>Prêt</td>");
  });

  it("renders task lists as disabled checkboxes", () => {
    // Model-generated task lists are display-only.
    const content = taskMarkdown;
    const actual = renderToStaticMarkup(<MarkdownMessage content={content} />);
    expect(actual).toContain('type="checkbox" disabled="" checked=""');
    expect(actual).toContain('type="checkbox" disabled=""');
  });

  it("renders empty content without an error", () => {
    // An empty response should leave an empty wrapper.
    const content = "";
    const actual = renderToStaticMarkup(<MarkdownMessage content={content} />);
    expect(actual).toMatch(/^<div class="[^"]*"><\/div>$/);
  });

  it("omits raw HTML while preserving Markdown", () => {
    // Untrusted HTML must not introduce scripts or event handlers.
    const content = unsafeMarkdown.html;
    const actual = renderToStaticMarkup(<MarkdownMessage content={content} />);
    expect(actual).not.toContain("<script");
    expect(actual).not.toContain("<img");
    expect(actual).not.toContain("onerror");
    expect(actual).toContain("<strong>Texte sûr</strong>");
  });

  it("removes executable link destinations", () => {
    // Link text remains visible, but JavaScript URLs cannot execute.
    const content = unsafeMarkdown.link;
    const actual = renderToStaticMarkup(<MarkdownMessage content={content} />);
    expect(actual).toContain('<a href="">Ouvrir</a>');
    expect(actual).not.toContain("javascript:");
  });

  it("escapes HTML inside code examples", () => {
    // Code examples should show literal markup without creating HTML elements.
    const content = unsafeMarkdown.code;
    const actual = renderToStaticMarkup(<MarkdownMessage content={content} />);
    expect(actual).toContain("&lt;script&gt;");
    expect(actual).not.toContain("<script>");
  });
});
