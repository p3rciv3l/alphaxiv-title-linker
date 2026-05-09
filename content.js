(function () {
  const pathMatch = window.location.pathname.match(/^\/abs\/(.+)$/);
  if (!pathMatch) return;

  const arxivId = pathMatch[1]
    .replace(/\/$/, "")
    .replace(/v\d+$/, "");
  if (!arxivId) return;

  const title = document.querySelector("#abs h1.title, h1.title");
  if (!title || title.querySelector("a[data-alphaxiv-title-link]")) return;

  const link = document.createElement("a");
  link.href = `https://alphaxiv.org/abs/${arxivId}`;
  link.dataset.alphaxivTitleLink = "true";

  const descriptor = title.querySelector(":scope > .descriptor");
  if (descriptor) {
    while (descriptor.nextSibling) {
      link.appendChild(descriptor.nextSibling);
    }
    title.appendChild(link);
    return;
  }

  while (title.firstChild) {
    link.appendChild(title.firstChild);
  }
  title.appendChild(link);
})();
