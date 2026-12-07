(() => {
  const archive = document.querySelector("#past-appearances");
  if (!archive) return;

  const items = [...archive.querySelectorAll(".events-archive-item")];
  const paginations = [...archive.querySelectorAll(".events-archive-pagination")];
  if (!paginations.length) return;

  const pageSize = 5;
  const pageCount = Math.ceil(items.length / pageSize);
  let page = 1;

  const render = () => {
    const start = (page - 1) * pageSize;
    items.forEach((item, index) => {
      item.hidden = index < start || index >= start + pageSize;
    });
    paginations.forEach(pagination => {
      pagination.querySelector("[data-events-previous]").disabled = page === 1;
      pagination.querySelector("[data-events-next]").disabled = page === pageCount;
      pagination.querySelector("[data-events-page-status]").textContent = `Page ${page} of ${pageCount}`;
    });
  };

  paginations.forEach(pagination => {
    const previous = pagination.querySelector("[data-events-previous]");
    const next = pagination.querySelector("[data-events-next]");

    previous.addEventListener("click", () => {
      if (page > 1) page -= 1;
      render();
      if (previous.disabled) next.focus();
    });

    next.addEventListener("click", () => {
      if (page < pageCount) page += 1;
      render();
      if (next.disabled) previous.focus();
    });
  });

  render();
  paginations.forEach(pagination => { pagination.hidden = false; });
})();