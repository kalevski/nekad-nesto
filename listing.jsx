/* nekadnesto.mk — Product listing / shop-all page with filters + sort. */

function FilterOpt({ on, label, count, onClick, radio }) {
  return (
    <button className={'fopt' + (on ? ' on' : '')} onClick={onClick}>
      <span className={'box' + (radio ? ' radio' : '')}>{!radio && <Icon name="check" stroke={3} />}</span>
      <span>{label}</span>
      {count != null && <span className="cnt">{count}</span>}
    </button>
  );
}

function ListingPage({ products, onOpen, onAdd, favs, onFav, initialCategory }) {
  const fr = window.CITRINA.FRUITS;
  const validCat = (c) => c && products.some((p) => p.category === c) ? c : 'Сите';
  const [cat, setCat] = React.useState(validCat(initialCategory));
  const [citrus, setCitrus] = React.useState([]);     // selected fruit keys
  const [price, setPrice] = React.useState('any');    // any | lo | mid | hi
  const [sort, setSort] = React.useState('featured');
  const [open, setOpen] = React.useState(false);      // mobile filters

  React.useEffect(() => { setCat(validCat(initialCategory)); }, [initialCategory]);

  // derive categories with counts
  const cats = React.useMemo(() => {
    const m = {};
    products.forEach((p) => { m[p.category] = (m[p.category] || 0) + 1; });
    return [{ name: 'Сите', count: products.length }, ...Object.keys(m).map((k) => ({ name: k, count: m[k] }))];
  }, [products]);

  const citrusList = React.useMemo(() => {
    const set = new Set();
    products.forEach((p) => (p.swatches || [p.fruit]).forEach((f) => set.add(f)));
    return [...set];
  }, [products]);

  const PRICE = {
    any: () => true,
    lo: (p) => p.price < 1000,
    mid: (p) => p.price >= 1000 && p.price <= 2000,
    hi: (p) => p.price > 2000,
  };
  const priceOpts = [
    { id: 'any', label: 'Сите цени' },
    { id: 'lo', label: 'до 1.000 ден' },
    { id: 'mid', label: '1.000 – 2.000 ден' },
    { id: 'hi', label: 'над 2.000 ден' },
  ];

  const toggleCitrus = (f) => setCitrus((c) => c.includes(f) ? c.filter((x) => x !== f) : [...c, f]);

  let list = products.filter((p) => {
    if (cat !== 'Сите' && p.category !== cat) return false;
    if (citrus.length && !(p.swatches || [p.fruit]).some((f) => citrus.includes(f))) return false;
    if (!PRICE[price](p)) return false;
    return true;
  });

  const SORT = {
    featured: (a, b) => 0,
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
    newest: (a, b) => (b.tag === 'new' ? 1 : 0) - (a.tag === 'new' ? 1 : 0),
  };
  list = [...list].sort(SORT[sort]);

  const hasFilters = cat !== 'Сите' || citrus.length > 0 || price !== 'any';
  const clearAll = () => { setCat('Сите'); setCitrus([]); setPrice('any'); };

  const activeChips = [];
  if (cat !== 'Сите') activeChips.push({ k: 'cat', label: cat, clear: () => setCat('Сите') });
  citrus.forEach((f) => activeChips.push({ k: 'c-' + f, label: fr[f].label, clear: () => toggleCitrus(f) }));
  if (price !== 'any') activeChips.push({ k: 'price', label: priceOpts.find((x) => x.id === price).label, clear: () => setPrice('any') });

  return (
    <main>
      <div className="listing-hero">
        <div className="wrap">
          <nav className="crumb" style={{ paddingTop: 0, paddingBottom: 16 }}>
            <a href="#" onClick={(e) => { e.preventDefault(); clearAll(); }}>Почетна</a>
            <Icon name="chevR" />
            <span className="cur">Сите парчиња</span>
          </nav>
          <div className="eyebrow">Цела колекција</div>
          <h1>Сите парчиња</h1>
          <p>Рачно леани цитруси во смола, емајл, маслиново дрво и месинг. Филтрирај по категорија, овошје или цена и најди го твоето.</p>
        </div>
      </div>

      <div className="wrap">
        <div className="listing">
          {/* filters */}
          <aside>
            <button className="btn btn-ghost btn-sm filter-toggle" onClick={() => setOpen(!open)} style={{ marginBottom: open ? 16 : 0 }}>
              <Icon name="menu" /> {open ? 'Сокриј филтри' : 'Прикажи филтри'}
            </button>
            <div className={'filters' + (open ? ' open' : '')}>
              <div className="fgroup">
                <h4 className="fgroup-title">Категорија</h4>
                {cats.map((c) => (
                  <FilterOpt key={c.name} radio on={cat === c.name} label={c.name} count={c.count}
                    onClick={() => setCat(c.name)} />
                ))}
              </div>

              <div className="fgroup">
                <h4 className="fgroup-title">Цитрус</h4>
                <div className="f-citrus">
                  {citrusList.map((f) => (
                    <button key={f} className={'citrus-chip' + (citrus.includes(f) ? ' on' : '')} onClick={() => toggleCitrus(f)}>
                      <CitrusSlice fruit={f} />{fr[f].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="fgroup">
                <h4 className="fgroup-title">Цена</h4>
                {priceOpts.map((o) => (
                  <FilterOpt key={o.id} radio on={price === o.id} label={o.label} onClick={() => setPrice(o.id)} />
                ))}
              </div>

              {hasFilters && (
                <button className="f-clear" onClick={clearAll}><Icon name="x" /> Исчисти ги филтрите</button>
              )}
            </div>
          </aside>

          {/* results */}
          <div className="listing-main">
            <div className="listing-bar">
              <span className="listing-count"><b>{list.length}</b> {list.length === 1 ? 'парче' : 'парчиња'}</span>
              <div className="sort-wrap">
                <label htmlFor="sort">Подреди</label>
                <select id="sort" className="sort-sel" value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="featured">Препорачано</option>
                  <option value="priceAsc">Цена: ниска → висока</option>
                  <option value="priceDesc">Цена: висока → ниска</option>
                  <option value="rating">Највисока оцена</option>
                  <option value="newest">Најнови</option>
                </select>
              </div>
            </div>

            {activeChips.length > 0 && (
              <div className="active-filters">
                {activeChips.map((c) => (
                  <span className="afilter" key={c.k}>{c.label}
                    <button onClick={c.clear} aria-label="Отстрани филтер"><Icon name="x" /></button>
                  </span>
                ))}
              </div>
            )}

            {list.length === 0 ? (
              <div className="listing-empty">
                <CitrusSlice fruit="grapefruit" />
                <h3>Ниедно парче не одговара</h3>
                <p>Олабави некој филтер за да видиш повеќе цитруси.</p>
                <button className="btn btn-lead" onClick={clearAll}>Исчисти ги филтрите</button>
              </div>
            ) : (
              <div className="listing-grid">
                {list.map((p) => (
                  <div className="reveal" key={p.id}>
                    <ProductCard p={p} onOpen={onOpen} onAdd={onAdd} faved={favs.includes(p.id)} onFav={onFav} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

Object.assign(window, { ListingPage });
