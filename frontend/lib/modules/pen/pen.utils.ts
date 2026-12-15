function buildPenHtml(
  title: string,
  body: string,
  head: string,
  css: string,
  js: string
) {
  return `
<html>
  <head>
  <title>${title}</title>
  <style>
${css}
  </style>
${head}
  </head>
  <body>
${body}
    <script>
${js}
    </script>
  </body>
</html>
`.trim();
}

export { buildPenHtml };
