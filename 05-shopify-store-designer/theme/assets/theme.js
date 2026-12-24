// Product page: match the chosen options to a variant, then update price, button and link.
document.querySelectorAll('[data-product-form]').forEach((form) => {
  const variants = JSON.parse(form.querySelector('[data-variants]').textContent);
  const price = document.querySelector('[data-price]');
  const button = form.querySelector('[type=submit]');
  form.addEventListener('change', () => {
    const chosen = [...form.querySelectorAll('[data-option]:checked')].map((input) => input.value);
    if (!chosen.length) return;
    const match = variants.find((variant) => variant.options.every((value, i) => value === chosen[i]));
    button.disabled = !match || !match.available;
    button.textContent = match && match.available ? button.dataset.add : button.dataset.sold;
    if (!match) return;
    form.querySelector('[name=id]').value = match.id;
    price.textContent = match.price;
  });
});
