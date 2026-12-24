// Stand-in for Shopify's basket, so the preview works without a store. Not part of the theme.
{
  let items = [];
  try { items = JSON.parse(sessionStorage.getItem('oddfire') || '[]'); } catch {}
  document.body.insertAdjacentHTML('beforeend', '<dialog id="basket" aria-label="Basket"><div><button class="x" aria-label="Close">×</button><h2>Basket</h2><ul></ul><p class="tot"><span>Total</span><span></span></p><button class="btn">Check out</button><small role="status">Preview only. In a real store this goes to Shopify checkout.</small></div></dialog>');
  const box = document.getElementById('basket');
  const draw = () => {
    try { sessionStorage.setItem('oddfire', JSON.stringify(items)); } catch {}
    document.querySelector('[data-cart-count]').textContent = items.reduce((n, i) => n + i.n, 0);
    box.querySelector('ul').replaceChildren(...items.map((item, k) => {
      const li = document.createElement('li');
      li.innerHTML = '<img alt=""><div><h3></h3><span></span><br><button>Remove</button></div><b></b>';
      li.querySelector('img').src = item.img;
      li.querySelector('h3').textContent = item.name;
      li.querySelector('span').textContent = (item.option ? item.option + ', ' : '') + 'quantity ' + item.n;
      li.querySelector('b').textContent = '$' + item.price * item.n;
      li.querySelector('button').onclick = () => { items.splice(k, 1); draw(); box.querySelector('.x').focus(); };
      return li;
    }));
    box.querySelector('.tot span:last-child').textContent = '$' + items.reduce((t, i) => t + i.price * i.n, 0);
    box.querySelector('.btn').disabled = !items.length;
  };
  document.querySelector('.cart-link').onclick = (e) => { e.preventDefault(); box.showModal(); };
  box.querySelector('.x').onclick = () => box.close();
  box.onclick = (e) => { if (e.target === box) box.close(); };
  box.querySelector('.btn').onclick = () => { box.querySelector('small').textContent = 'This is a design sample, so there is nothing to pay.'; };
  document.querySelector('[data-product-form]')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.querySelector('.buy h1').textContent.trim();
    const option = document.querySelector('[data-option]:checked')?.value || '';
    const price = +document.querySelector('[data-price]').textContent.replace(/[^\d.]/g, '');
    const n = Math.max(1, +e.target.quantity.value || 1);
    const same = items.find((i) => i.name === name && i.option === option);
    if (same) same.n += n; else items.push({ name, option, price, n, img: document.querySelector('.product .pic img').getAttribute('src') });
    draw(); box.showModal();
  });
  draw();
}
