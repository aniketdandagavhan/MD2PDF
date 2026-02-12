# Markdown → Mermaid → PDF Generator

Convert Markdown files into beautifully formatted, multi-page A4 PDFs with fully rendered Mermaid diagrams using a real Chromium rendering engine.

---

## ✨ Features

- ✅ Multi-page A4 PDF generation
- ✅ Mermaid diagrams rendered as vector SVG
- ✅ GitHub Flavored Markdown (GFM) support
- ✅ Beautiful table rendering
- ✅ Repeating table headers across pages
- ✅ No row splitting
- ✅ Professional typography
- ✅ Headless Chromium-based rendering

---

## 🚀 Installation

```bash
npm install
```

---

## 🛠 Usage

```bash
node generate-pdf.js README.md output.pdf
```

---

## 📌 Supported Markdown Elements

### Headings

# H1 Heading  
## H2 Heading  
### H3 Heading  
#### H4 Heading  

---

### Paragraphs

This tool converts Markdown into a properly formatted PDF using a real browser engine, ensuring accurate layout, pagination, and rendering.

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl sit amet consectetur interdum, nisl nisi tincidunt nunc, vitae egestas nunc nisl sit amet lorem.

---

### Inline Code

Use inline code like this: `const example = true;`

---

### Code Blocks

```js
function generatePDF(input, output) {
  console.log("Generating PDF...");
}
```

```python
def greet(name):
    print(f"Hello, {name}")
```

---

## 📊 Tables

### Small Table

| Feature | Supported | Notes |
|----------|------------|--------|
| Mermaid | ✅ Yes | SVG rendering |
| Tables | ✅ Yes | Styled & paginated |
| Multi-page | ✅ Yes | A4 format |
| Page Break Control | ✅ Yes | No row splitting |

---

### Large Table (Pagination Demo)

| ID | Name    | Role      | Department | Status |
|----|---------|----------|------------|--------|
| 1  | Alice   | Engineer | Backend    | Active |
| 2  | Bob     | Engineer | Frontend   | Active |
| 3  | Charlie | Designer | UX         | Active |
| 4  | David   | Manager  | Product    | Active |
| 5  | Eva     | Engineer | DevOps     | Active |
| 6  | Frank   | Analyst  | Data       | Active |
| 7  | Grace   | Engineer | Backend    | Active |
| 8  | Henry   | Engineer | Frontend   | Active |
| 9  | Isla    | Designer | UX         | Active |
| 10 | Jack    | Manager  | Product    | Active |
| 11 | Kevin   | Engineer | DevOps     | Active |
| 12 | Laura   | Analyst  | Data       | Active |
| 13 | Mike    | Engineer | Backend    | Active |
| 14 | Nina    | Engineer | Frontend   | Active |
| 15 | Oscar   | Designer | UX         | Active |
| 16 | Paul    | Manager  | Product    | Active |
| 17 | Quinn   | Engineer | DevOps     | Active |
| 18 | Rachel  | Analyst  | Data       | Active |
| 19 | Sam     | Engineer | Backend    | Active |
| 20 | Tina    | Engineer | Frontend   | Active |

---

## 📈 Mermaid Diagrams

### Flowchart

```mermaid
graph TD
    A[Markdown Input] --> B[Marked Parser]
    B --> C[HTML Rendered]
    C --> D[Mermaid Processed]
    D --> E[Chromium Renders]
    E --> F[PDF Generated]
```

---

### Sequence Diagram

```mermaid
sequenceDiagram
    participant User
    participant CLI
    participant Chromium

    User->>CLI: Provide Markdown
    CLI->>Chromium: Render HTML
    Chromium-->>CLI: Rendered Page
    CLI-->>User: PDF File
```

---

### Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ DOCUMENT : creates
    DOCUMENT ||--|{ PAGE : contains
    PAGE ||--o{ DIAGRAM : includes
```

---

## 📋 Lists

### Unordered List

- Markdown parsing
- Mermaid rendering
- Chromium-based PDF generation
- Page-break management

### Nested List

1. Install dependencies
   - Puppeteer
   - Marked
   - Mermaid
2. Run CLI
3. Generate PDF

---

## 🧾 Blockquote

> This tool ensures pixel-perfect PDF generation using a real browser engine.
>
> — Project Documentation

---

## ➖ Horizontal Rule

---

## 📄 Pagination Stress Test

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum euismod, nisi vel consectetur interdum, nisl nisi tincidunt nunc, vitae egestas nunc nisl sit amet lorem. Sed vulputate, tortor nec pellentesque suscipit, magna urna feugiat magna, sit amet dictum elit nulla id neque.

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum euismod, nisi vel consectetur interdum, nisl nisi tincidunt nunc, vitae egestas nunc nisl sit amet lorem.

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum euismod, nisi vel consectetur interdum, nisl nisi tincidunt nunc, vitae egestas nunc nisl sit amet lorem.

---

## 🏁 Conclusion

This README demonstrates:

- Typography
- Tables
- Pagination
- Code blocks
- Mermaid diagrams
- Lists
- Blockquotes
- Multi-page behavior

If this README converts properly to PDF, the renderer is production-ready.

---

## 📜 License

MIT License © 2026
