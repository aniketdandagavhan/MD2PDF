const fs = require("fs");
const puppeteer = require("puppeteer");
const { marked } = require("marked");

async function generatePDF(markdownPath, outputPath) {
  const markdown = fs.readFileSync(markdownPath, "utf8");

  // Enable GitHub Flavored Markdown (tables, etc.)
  marked.setOptions({
    gfm: true,
    breaks: false,
    headerIds: false,
    mangle: false
  });

  const htmlContent = marked.parse(markdown);

  const fullHTML = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <script src="https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js"></script>

    <style>
      body {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
        padding: 40px;
        line-height: 1.6;
        color: #24292e;
        font-size: 14px;
      }

      h1 {
        font-size: 28px;
        border-bottom: 2px solid #eaecef;
        padding-bottom: 8px;
        margin-top: 40px;
      }

      h2 {
        font-size: 22px;
        border-bottom: 1px solid #eaecef;
        padding-bottom: 6px;
        margin-top: 30px;
      }

      h3 {
        font-size: 18px;
        margin-top: 20px;
      }

      p {
        margin: 10px 0;
      }

      pre {
        background: #f6f8fa;
        padding: 16px;
        border-radius: 6px;
        overflow-x: auto;
      }

      code {
        background: #f6f8fa;
        padding: 2px 6px;
        border-radius: 4px;
        font-size: 13px;
      }

      /* 🔥 BEAUTIFUL TABLES */
      table {
        border-collapse: collapse;
        width: 100%;
        margin: 20px 0;
        font-size: 13px;
      }

      thead {
        background-color: #f6f8fa;
        display: table-header-group; /* repeat header on new page */
      }

      th, td {
        border: 1px solid #d0d7de;
        padding: 10px 12px;
        text-align: left;
        vertical-align: top;
      }

      th {
        font-weight: 600;
      }

      tr:nth-child(even) {
        background-color: #fafbfc;
      }

      tr {
        page-break-inside: avoid;
      }

      blockquote {
        border-left: 4px solid #d0d7de;
        padding-left: 12px;
        color: #57606a;
        margin: 16px 0;
      }

      svg {
        max-width: 100%;
      }

      @page {
        size: A4;
        margin: 20mm;
      }

      .mermaid {
        page-break-inside: avoid;
      }
    </style>
  </head>

  <body>

  ${htmlContent}

  <script>
    // Convert markdown mermaid blocks into div.mermaid
    document.querySelectorAll("code.language-mermaid").forEach(block => {
      const parent = block.parentElement;
      const div = document.createElement("div");
      div.className = "mermaid";
      div.textContent = block.textContent;
      parent.replaceWith(div);
    });

    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "loose"
    });

    // Store promise so Puppeteer can await
    window.mermaidRendered = mermaid.run();
  </script>

  </body>
  </html>
  `;

  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();

  await page.setContent(fullHTML, { waitUntil: "networkidle0" });

  // Wait for Mermaid render to complete
  await page.evaluate(() => window.mermaidRendered);
  await page.waitForSelector(".mermaid svg", { timeout: 10000 }).catch(() => {});

  await page.pdf({
    path: outputPath,
    format: "A4",
    printBackground: true
  });

  await browser.close();
}

const inputFile = process.argv[2];
const outputFile = process.argv[3] || "output.pdf";

if (!inputFile) {
  console.log("Usage: node generate-pdf.js input.md output.pdf");
  process.exit(1);
}

generatePDF(inputFile, outputFile)
  .then(() => console.log("✅ PDF generated successfully:", outputFile))
  .catch(err => console.error(err));

