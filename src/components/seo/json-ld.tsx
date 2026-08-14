/**
 * Renders one JSON-LD `<script>` block. `<` is escaped so a stray
 * `</script>` inside string content (a service summary, say) can never
 * break out of the tag — cheap insurance since every caller's data
 * ultimately comes from `src/content/`, not raw user input, but structured
 * data still deserves the same care as any other injected script.
 */
export function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
