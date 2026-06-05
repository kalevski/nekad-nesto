/* CITRINA — Product detail page. */

function Accordion({ items }) {
  const [open, setOpen] = React.useState(0);
  return (
    <div className="acc">
      {items.map((it, i) => (
        <div className={'acc-item' + (open === i ? ' open' : '')} key={it.t}>
          <button className="acc-head" onClick={() => setOpen(open === i ? -1 : i)}>
            {it.t} <Icon name="plus" />
          </button>
          <div className="acc-body" style={{ maxHeight: open === i ? '320px' : '0' }}>
            <div className="acc-body-inner">{it.body}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ProductPage({ product, onOpen, onAdd, onShop, onHome, favs, onFav, products }) {
  const money = window.CITRINA.money;
  const fr = window.CITRINA.FRUITS;
  const [fruit, setFruit] = React.useState(product.fruit);
  const [size, setSize] = React.useState(product.sizes ? (product.sizes.find((s) => !(product.outSizes || []).includes(s))) : null);
  const [qty, setQty] = React.useState(1);
  const [view, setView] = React.useState(0);

  React.useEffect(() => {
    setFruit(product.fruit);
    setSize(product.sizes ? product.sizes.find((s) => !(product.outSizes || []).includes(s)) : null);
    setQty(1); setView(0);
    window.scrollTo(0, 0);
  }, [product.id]);

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);
  const views = [fruit, ...(product.swatches || [product.fruit]).filter((f) => f !== fruit)].slice(0, 4);

  return (
    <main>
      <div className="wrap">
        <nav className="crumb">
          <a href="#" onClick={(e) => { e.preventDefault(); onHome(); }}>Почетна</a>
          <Icon name="chevR" />
          <a href="#" onClick={(e) => { e.preventDefault(); onShop(product.category); }}>{product.category}</a>
          <Icon name="chevR" />
          <span className="cur">{product.name}</span>
        </nav>

        <div className="pdp">
          {/* gallery */}
          <div className="gallery">
            <div className="thumbs">
              {views.map((f, i) => (
                <button className={'thumb' + (view === i ? ' active' : '')} key={f + i} onClick={() => { setView(i); setFruit(f); }}>
                  <CitrusSlice fruit={f} />
                </button>
              ))}
            </div>
            <div className="gallery-main">
              <div className="badges">
                {product.tag === 'new' && <span className="tag tag-new">Ново</span>}
                {product.tag === 'sale' && <span className="tag tag-sale">Намалено</span>}
                <span className="tag tag-soft">{fr[fruit].label}</span>
              </div>
              <CitrusSlice fruit={fruit} />
            </div>
          </div>

          {/* info */}
          <div className="pdp-info">
            <div className="eyebrow">{product.category} · {product.material}</div>
            <h1>{product.name}</h1>
            <div className="pdp-rate">
              <Stars n={product.rating} />
              <span>{product.rating.toFixed(1)} · {product.reviews} рецензии</span>
            </div>
            <div className="pdp-price">
              <span className="price">{money(product.price)}</span>
              {product.was && <span className="price was">{money(product.was)}</span>}
              {product.was && <span className="tag tag-sale">Заштеди {money(product.was - product.price)}</span>}
            </div>
            <div className="pdp-tax">Со вклучен ДДВ · изработка по нарачка за 3–5 дена</div>

            <p className="pdp-desc">{product.blurb}</p>

            {/* fruit / colour */}
            <div className="opt-block">
              <div className="opt-label">Цитрус <span className="val">{fr[fruit].label}</span></div>
              <div className="swatches">
                {(product.swatches || [product.fruit]).map((f) => (
                  <button className={'swatch' + (fruit === f ? ' active' : '')} key={f}
                    onClick={() => { setFruit(f); setView(0); }} aria-label={fr[f].label}>
                    <CitrusSlice fruit={f} />
                  </button>
                ))}
              </div>
            </div>

            {/* size (rings) */}
            {product.sizes && (
              <div className="opt-block">
                <div className="opt-label">Големина (ЕУ) <a href="#" className="val" style={{ textDecoration: 'underline' }} onClick={(e) => e.preventDefault()}>Водич за големини</a></div>
                <div className="sizes">
                  {product.sizes.map((s) => {
                    const out = (product.outSizes || []).includes(s);
                    return (
                      <button className={'size' + (size === s ? ' active' : '') + (out ? ' out' : '')} key={s}
                        disabled={out} onClick={() => !out && setSize(s)}>{s}</button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* buy */}
            <div className="buy-row">
              <div className="qty">
                <button onClick={() => setQty(Math.max(1, qty - 1))} disabled={qty <= 1} aria-label="Намали"><Icon name="minus" /></button>
                <span className="n">{qty}</span>
                <button onClick={() => setQty(qty + 1)} aria-label="Зголеми"><Icon name="plus" /></button>
              </div>
              <button className="btn btn-lead btn-lg" onClick={() => onAdd(product, { fruit, size, qty })}>
                <Icon name="bag" /> Додај во кошничка — {money(product.price * qty)}
              </button>
              <button className={'iconbtn' + (favs.includes(product.id) ? '' : '')} style={favs.includes(product.id) ? { color: 'var(--coral)', borderColor: 'var(--coral)' } : {}}
                onClick={() => onFav(product.id)} aria-label="Зачувај">
                <Icon name="heart" fill={favs.includes(product.id)} stroke={favs.includes(product.id) ? 0 : 1.75} />
              </button>
            </div>

            <div className="assure">
              <div className="assure-item"><Icon name="package" /><div className="tx"><b>Изработка по нарачка</b><span>Леано свежо, стигнува за 3–5 дена</span></div></div>
              <div className="assure-item"><Icon name="truck" /><div className="tx"><b>Бесплатно над 2.500 ден</b><span>Со следење низ Ц. Македонија</span></div></div>
              <div className="assure-item"><Icon name="shield" /><div className="tx"><b>1 година поправка</b><span>Ги поправаме нашите парчиња, бесплатно</span></div></div>
              <div className="assure-item"><Icon name="gift" /><div className="tx"><b>Спакувано за подарок</b><span>Рециклирана кутија + порака</span></div></div>
            </div>

            <Accordion items={[
              { t: 'Детали и димензии', body: (<ul>{product.details.map((d) => <li key={d}>{d}</li>)}</ul>) },
              { t: 'Материјали и нега', body: (<span>Избриши со мека сува крпа. Држи ја смолата подалеку од директно сонце долго време и подалеку од парфем. Металите се без никел и рециклирани каде што е можно.</span>) },
              { t: 'Достава и враќање', body: (<span>Изработка по нарачка и испрака за 3–5 работни дена. Бесплатна достава со следење во Северна Македонија над 2.500 ден. Враќање во рок од 30 дена за неносени парчиња — го покриваме и парчето ако стигне оштетено.</span>) },
            ]} />
          </div>
        </div>

        {/* related */}
        <section className="section">
          <div className="sec-head">
            <div><div className="eyebrow">Се совпаѓа со</div><h2>Повеќе од градината</h2></div>
            <a className="sec-link" href="#" onClick={(e) => { e.preventDefault(); onShop(); }}>Погледни ги сите <Icon name="arrowUR" /></a>
          </div>
          <div className="pgrid">
            {related.map((p) => (
              <ProductCard key={p.id} p={p} onOpen={onOpen} onAdd={(pp) => onAdd(pp)} faved={favs.includes(p.id)} onFav={onFav} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

Object.assign(window, { ProductPage });
