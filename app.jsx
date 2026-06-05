/* CITRINA — app shell: header, mini-cart, footer, toast, routing, tweaks. */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "leadFruit": "lemon",
  "roundness": "soft",
  "floatingFruit": true,
  "announce": "Рачно изработено во Скопје · Бесплатна достава над 2.500 ден"
}/*EDITMODE-END*/;

const ROUND = {
  sharp: { xs: '2px', sm: '3px', md: '5px', lg: '8px', xl: '12px' },
  soft:  { xs: '6px', sm: '10px', md: '14px', lg: '20px', xl: '30px' },
  round: { xs: '12px', sm: '18px', md: '24px', lg: '34px', xl: '46px' },
};

function Header({ cartCount, onCart, onHome, onShop, route }) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <header className="site" style={scrolled ? { boxShadow: 'var(--shadow-1)' } : {}}>
      <div className="wrap">
        <nav className="nav">
          <div className="nav-left">
            <a className={'nav-link' + (route === 'home' ? ' active' : '')} href="#" onClick={(e) => { e.preventDefault(); onShop(); }}>Продавница</a>
            <a className="nav-link" href="#" onClick={(e) => { e.preventDefault(); onShop(); }}>Колекции</a>
          </div>
          <Brand onClick={(e) => { e.preventDefault(); onHome(); }} />
          <div className="nav-right">
            <button className="iconbtn" aria-label="Профил"><Icon name="user" /></button>
            <button className="iconbtn" aria-label="Кошничка" onClick={onCart}>
              <Icon name="bag" />
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}

function MiniCart({ open, onClose, items, onQty, onRemove, onShop }) {
  const money = window.CITRINA.money;
  const fr = window.CITRINA.FRUITS;
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const free = 2500;
  const progress = Math.min(100, Math.round((subtotal / free) * 100));
  return (
    <React.Fragment>
      <div className={'drawer-scrim' + (open ? ' open' : '')} onClick={onClose}></div>
      <aside className={'drawer' + (open ? ' open' : '')} aria-hidden={!open}>
        <div className="drawer-head">
          <h3><Icon name="bag" /> Твоја кошничка {items.length > 0 && <span style={{ font: '500 13px/1 var(--font-mono)', color: 'var(--ink-3)' }}>({items.reduce((s, i) => s + i.qty, 0)})</span>}</h3>
          <button className="iconbtn" onClick={onClose} aria-label="Затвори"><Icon name="x" /></button>
        </div>
        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <CitrusSlice fruit="lemon" />
              <p style={{ font: '600 17px/1.3 var(--font-display)', color: 'var(--ink-1)', margin: '0 0 6px' }}>Кошничката е празна</p>
              <p style={{ margin: '0 0 18px', fontSize: 14 }}>Малку цитрус никому не наштетил.</p>
              <button className="btn btn-lead" onClick={() => { onClose(); onShop(); }}>Започни со купување</button>
            </div>
          ) : (
            <React.Fragment>
              <div style={{ padding: '12px 0 6px' }}>
                {subtotal >= free ? (
                  <div className="row" style={{ gap: 8, color: 'var(--leaf)', font: '600 13px/1.2 var(--font-body)' }}><Icon name="check" /> Отклучи бесплатна достава</div>
                ) : (
                  <div style={{ font: '500 12.5px/1.2 var(--font-body)', color: 'var(--ink-2)' }}>Додај {money(free - subtotal)} за бесплатна достава</div>
                )}
                <div style={{ height: 6, borderRadius: 6, background: 'var(--well)', marginTop: 8, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: progress + '%', background: 'var(--lead)', transition: 'width .3s var(--ease)' }}></div>
                </div>
              </div>
              {items.map((it) => (
                <div className="citem" key={it.key}>
                  <div className="citem-media"><CitrusSlice fruit={it.fruit} /></div>
                  <div className="citem-info">
                    <div className="t">{it.name}</div>
                    <div className="v">{fr[it.fruit].label}{it.size ? ' · бр. ' + it.size : ''}</div>
                    <div className="citem-bot">
                      <div className="citem-qty">
                        <button onClick={() => onQty(it.key, -1)} aria-label="Помалку"><Icon name="minus" /></button>
                        <span className="n">{it.qty}</span>
                        <button onClick={() => onQty(it.key, 1)} aria-label="Повеќе"><Icon name="plus" /></button>
                      </div>
                      <span className="citem-price">{money(it.price * it.qty)}</span>
                    </div>
                    <button className="citem-rm" onClick={() => onRemove(it.key)} style={{ marginTop: 8 }}>Отстрани</button>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )}
        </div>
        {items.length > 0 && (
          <div className="drawer-foot">
            <div className="drawer-line"><span>Меѓузбир</span><span className="price" style={{ '--ps': '15px' }}>{money(subtotal)}</span></div>
            <div className="drawer-line"><span>Достава</span><span style={{ color: subtotal >= free ? 'var(--leaf)' : 'var(--ink-2)', font: '500 13px/1 var(--font-mono)' }}>{subtotal >= free ? 'Бесплатно' : 'од 150 ден'}</span></div>
            <div className="drawer-line total"><span>Вкупно</span><span className="price">{money(subtotal + (subtotal >= free ? 0 : 150))}</span></div>
            <button className="btn btn-solid btn-block btn-lg" style={{ marginTop: 4 }}>Кон плаќање <Icon name="arrowR" /></button>
            <div style={{ textAlign: 'center', marginTop: 10, font: '500 11.5px/1 var(--font-mono)', color: 'var(--ink-3)' }}>Безбедно плаќање · овозможено од EverShop</div>
          </div>
        )}
      </aside>
    </React.Fragment>
  );
}

function Footer({ onShop }) {
  const cols = [
    { h: 'Продавница', links: ['Обетки', 'Ѓердани', 'Прстени', 'Нараквици', 'Брошеви'] },
    { h: 'Студио', links: ['Нашата приказна', 'Како се прави', 'Одржливост', 'Продажни места'] },
    { h: 'Помош', links: ['Достава', 'Враќање', 'Водич за големини', 'Нега', 'Контакт'] },
  ];
  return (
    <footer className="site">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <a className="brand" href="#" onClick={(e) => { e.preventDefault(); onShop(); }}><BrandMark /><span className="word">nekadnesto<b>.mk</b></span></a>
            <p className="foot-about">Накит со цитруси во мали серии, леан и полиран рачно во Скопје. Светли работи за сиви денови.</p>
            <div className="foot-soc">
              <a href="#" aria-label="Instagram" onClick={(e) => e.preventDefault()}><Icon name="insta" /></a>
              <a href="#" aria-label="Facebook" onClick={(e) => e.preventDefault()}><Icon name="fb" /></a>
              <a href="#" aria-label="TikTok" onClick={(e) => e.preventDefault()}><Icon name="tiktok" /></a>
              <a href="#" aria-label="Email" onClick={(e) => e.preventDefault()}><Icon name="mail" /></a>
            </div>
          </div>
          {cols.map((c) => (
            <div className="foot-col" key={c.h}>
              <h4>{c.h}</h4>
              {c.links.map((l) => <a href="#" key={l} onClick={(e) => { e.preventDefault(); onShop(l); }}>{l}</a>)}
            </div>
          ))}
        </div>
        <div className="foot-bot">
          <span>© 2026 nekadnesto.mk · Изработено во Скопје 🇲🇰</span>
          <span>Овозможено од EverShop · Приватност · Услови</span>
        </div>
      </div>
    </footer>
  );
}

function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className="toast-wrap">
      <div className="toast" key={toast.id}>
        <span className="ic"><Icon name="check" /></span>
        <div><b>Додадено во кошничка</b><br /><span>{toast.name}</span></div>
      </div>
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const { PRODUCTS } = window.CITRINA;
  const [route, setRoute] = React.useState('home');     // 'home' | 'product'
  const [current, setCurrent] = React.useState(PRODUCTS[0]);
  const [cart, setCart] = React.useState([]);
  const [favs, setFavs] = React.useState([]);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const [listCat, setListCat] = React.useState(null);

  // apply tweaks
  React.useEffect(() => { document.documentElement.dataset.lead = t.leadFruit; }, [t.leadFruit]);
  React.useEffect(() => {
    const r = ROUND[t.roundness] || ROUND.soft; const s = document.documentElement.style;
    s.setProperty('--r-xs', r.xs); s.setProperty('--r-sm', r.sm); s.setProperty('--r-md', r.md);
    s.setProperty('--r-lg', r.lg); s.setProperty('--r-xl', r.xl);
  }, [t.roundness]);
  React.useEffect(() => {
    document.querySelectorAll('.hero-float').forEach((el) => { el.style.display = t.floatingFruit ? '' : 'none'; });
  }, [t.floatingFruit, route]);

  // reveal on scroll
  React.useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((ents) => {
      ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [route, current]);

  const showToast = (name) => { const id = Date.now(); setToast({ id, name }); setTimeout(() => setToast((x) => (x && x.id === id ? null : x)), 2600); };

  const addToCart = (p, opts = {}) => {
    const fruit = opts.fruit || p.fruit; const size = opts.size || null; const qty = opts.qty || 1;
    const key = p.id + '|' + fruit + '|' + (size || '');
    setCart((c) => {
      const ex = c.find((i) => i.key === key);
      if (ex) return c.map((i) => i.key === key ? { ...i, qty: i.qty + qty } : i);
      return [...c, { key, id: p.id, name: p.name, price: p.price, fruit, size, qty }];
    });
    showToast(p.name);
    setCartOpen(true);
  };
  const changeQty = (key, d) => setCart((c) => c.map((i) => i.key === key ? { ...i, qty: Math.max(1, i.qty + d) } : i));
  const removeItem = (key) => setCart((c) => c.filter((i) => i.key !== key));
  const toggleFav = (id) => setFavs((f) => f.includes(id) ? f.filter((x) => x !== id) : [...f, id]);
  const openProduct = (p) => { setCurrent(p); setRoute('product'); window.scrollTo(0, 0); };
  const goHome = () => { setRoute('home'); window.scrollTo(0, 0); };
  const goList = (category) => { setListCat(typeof category === 'string' ? category : null); setRoute('list'); window.scrollTo(0, 0); };
  const goShop = goList;

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <React.Fragment>
      <div className="announce"><span className="dot"></span>{t.announce}<span className="dot"></span></div>
      <Header cartCount={cartCount} onCart={() => setCartOpen(true)} onHome={goHome} onShop={goShop} route={route} />

      {route === 'home' && <HomePage products={PRODUCTS} onOpen={openProduct} onAdd={addToCart} favs={favs} onFav={toggleFav} onShop={goList} />}
      {route === 'list' && <ListingPage products={PRODUCTS} onOpen={openProduct} onAdd={addToCart} favs={favs} onFav={toggleFav} initialCategory={listCat} />}
      {route === 'product' && <ProductPage product={current} products={PRODUCTS} onOpen={openProduct} onAdd={addToCart} favs={favs} onFav={toggleFav} onShop={goList} onHome={goHome} />}

      <Footer onShop={goList} />

      <MiniCart open={cartOpen} onClose={() => setCartOpen(false)} items={cart} onQty={changeQty} onRemove={removeItem} onShop={goShop} />
      <Toast toast={toast} />

      <TweaksPanel>
        <TweakSection label="Главно овошје" />
        <TweakRadio label="Акцент" value={t.leadFruit} options={[{ value: 'lemon', label: 'Лимон' }, { value: 'orange', label: 'Портокал' }, { value: 'lime', label: 'Лимета' }]} onChange={(v) => setTweak('leadFruit', v)} />
        <TweakSection label="Форма и движење" />
        <TweakRadio label="Агли" value={t.roundness} options={[{ value: 'sharp', label: 'Остри' }, { value: 'soft', label: 'Меки' }, { value: 'round', label: 'Тркалезни' }]} onChange={(v) => setTweak('roundness', v)} />
        <TweakToggle label="Лебдечко овошје" value={t.floatingFruit} onChange={(v) => setTweak('floatingFruit', v)} />
        <TweakSection label="Лента за најава" />
        <TweakText label="Текст" value={t.announce} onChange={(v) => setTweak('announce', v)} />
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
