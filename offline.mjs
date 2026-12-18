import { readFileSync, writeFileSync } from "node:fs";
const read = (path) => readFileSync("dist/" + path, "utf8");
let html = read("index.html").replace(
  /<script[^>]+src="([^"]+)"[^>]*><\/script>/,
  (_, path) =>
    '<script type="module">' +
    read(path).replaceAll("</script", "<\\/script") +
    "</script>",
);
html = html.replace(
  /<link[^>]+href="([^"]+\.css)"[^>]*>/,
  (_, path) =>
    "<style>" +
    read(path).replace(
      /url\(["']?(\/[^"')]+)["']?\)/g,
      (_, url) =>
        "url(data:" +
        (url.endsWith("woff2") ? "font/woff2" : "image/webp") +
        ";base64," +
        readFileSync("dist/" + url, "base64") +
        ")",
    ) +
    "</style>",
);
writeFileSync("dist/Aftrap-2027.html", html);
