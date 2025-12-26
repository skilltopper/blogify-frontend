import DOMPurify from "dompurify";

export const normalizeQuillHtml = (html) => {
  if (!html) return "";

  let clean = DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
  });

  // Fix Quill lists
  clean = clean
    .replace(/<li data-list="bullet">/g, "<li>")
    .replace(/<li data-list="ordered">/g, "<li>");

  // Fix code blocks
  clean = clean.replace(
    /<pre class="ql-syntax"/g,
    '<pre class="code-block"'
  );

  // Remove empty paragraphs
  clean = clean.replace(/<p><br><\/p>/g, "");

  return clean;
};
