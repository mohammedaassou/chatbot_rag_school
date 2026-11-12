export const markdownCases = [
  { name: "plain French text", content: "Bonjour, étudiant.", expected: "<p>Bonjour, étudiant.</p>" },
  { name: "headings and emphasis", content: "## Études\n\n**Important** et *utile*", expected: "<h2>Études</h2>\n<p><strong>Important</strong> et <em>utile</em></p>" },
  { name: "unordered lists", content: "- Stage\n- Examens", expected: "<ul>\n<li>Stage</li>\n<li>Examens</li>\n</ul>" },
  { name: "ordered lists", content: "1. Déposer\n2. Valider", expected: "<ol>\n<li>Déposer</li>\n<li>Valider</li>\n</ol>" },
  { name: "safe links", content: "[Guide](https://example.com/guide)", expected: '<p><a href="https://example.com/guide">Guide</a></p>' },
  { name: "inline code", content: "Utiliser `uv sync`.", expected: "<p>Utiliser <code>uv sync</code>.</p>" },
  { name: "fenced code", content: '```python\nprint("Bonjour")\n```', expected: '<pre><code class="language-python">print(&quot;Bonjour&quot;)\n</code></pre>' },
  { name: "strikethrough", content: "~~Ancien~~", expected: "<p><del>Ancien</del></p>" },
];

export const tableMarkdown = "| Document | Statut |\n| --- | --- |\n| Guide | Prêt |";
export const taskMarkdown = "- [x] Lire\n- [ ] Envoyer";
export const unsafeMarkdown = {
  html: '<script>alert("xss")</script>\n\n<img src="x" onerror="alert(1)">\n\n**Texte sûr**',
  link: "[Ouvrir](javascript:alert%281%29)",
  code: '```html\n<script>alert("xss")</script>\n```',
};

export const mixedMessages = [
  { role: "assistant" as const, content: "**Réponse**" },
  { role: "user" as const, content: "**Question**\nSuite" },
];
