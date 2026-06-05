/* CITRINA — Homepage sections + shared ProductCard. */

function ProductCard({ p, onOpen, onAdd, faved, onFav }) {
  const money = window.CITRINA.money;
  return (
    <article className="pcard" onClick={() => onOpen(p)}>
      <div className="pcard-media">
        <div className="pcard-badges">
          {p.tag === 'new' && <span className="tag tag-new">Ново</span>}
          {p.tag === 'sale' && <span className="tag tag-sale">Намалено</span>}
        </div>
        <button className={'pcard-fav' + (faved ? ' on' : '')} aria-label="Зачувај"
          onClick={(e) => { e.stopPropagation(); onFav(p.id); }}>
          <Icon name="heart" fill={faved} stroke={faved ? 0 : 1.75} />
        </button>
        <CitrusSlice fruit={p.fruit} />
        <div className="pcard-quick" onClick={(e) => e.stopPropagation()}>
          <button className="btn btn-solid btn-block btn-sm" onClick={() => onAdd(p)}>
            <Icon name="bag" /> Додај во кошничка
          </button>
        </div>
      </div>
      <div className="pcard-body">
        <span className="pcard-mat">{p.material}</span>
        <h3 className="pcard-title">{p.name}</h3>
        <div className="pcard-foot">
          <span className="price">
            {p.was && <span className="price was" style={{ marginRight: 8, fontSize: '0.7em' }}>{money(p.was)}</span>}
            {money(p.price)}
          </span>
          <span className="pcard-rate"><Icon name="star" fill stroke={0} style={{ width: 13, height: 13, color: 'var(--lead)' }} />{p.rating.toFixed(1)}</span>
        </div>
      </div>
    </article>
  );
}

function Hero({ onShop, onOpenProduct }) {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-copy reveal">
          <div className="hero-kicker eyebrow">Рачно изработено во Скопје</div>
          <h1>Носи малку<br /><span className="pop">сонце</span><br />на твојот <span className="leaf">ракав</span>.</h1>
          <p className="lead-copy">Накит со цитруси во мали серии — смола, емајл и маслиново дрво, леани и полирани рачно. Светли работи за сиви денови.</p>
          <div className="hero-cta">
            <button className="btn btn-lead btn-lg" onClick={onShop}><Icon name="bag" /> Купи од цитрус колекцијата</button>
            <button className="btn btn-ghost btn-lg" onClick={onShop}>Разгледај колекции <Icon name="arrowR" /></button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><div className="n">240+</div><div className="l">Изработени парчиња</div></div>
            <div className="hero-stat"><div className="n">4.9</div><div className="l">Просечна оценка</div></div>
            <div className="hero-stat"><div className="n">100%</div><div className="l">Рачна изработка</div></div>
          </div>
        </div>
        <div className="hero-art reveal">
          <div className="hero-plate">
            <image-slot id="citrina-hero" placeholder="Пушти главна фотографија — модел што носи цитрус парчиња"></image-slot>
          </div>
          <CitrusSlice fruit="lemon" className="hero-float f1" style={{ '--rot': '-12deg' }} />
          <CitrusSlice fruit="lime" className="hero-float f2" style={{ '--rot': '8deg' }} />
          <CitrusSlice fruit="orange" className="hero-float f3" style={{ '--rot': '18deg' }} />
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  const items = [
    { i: 'droplet', t: 'Рачно леана смола' },
    { i: 'sparkle', t: 'Емајл печен во печка' },
    { i: 'truck', t: 'Бесплатна достава над 2.500 ден' },
    { i: 'gift', t: 'Спакувано за подарок' },
    { i: 'rotate', t: 'Лесно враќање за 30 дена' },
  ];
  return (
    <div className="trust">
      <div className="wrap">
        {items.map((x) => (
          <div className="trust-item" key={x.t}><Icon name={x.i} /> {x.t}</div>
        ))}
      </div>
    </div>
  );
}

function Featured({ products, onOpen, onAdd, favs, onFav, onShop }) {
  return (
    <section className="section" id="shop">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="eyebrow">Свежи избори</div>
            <h2>Овонеделните зрели парчиња</h2>
            <p>Свежо леани, штотуку печени. Секое парче се изработува по нарачка во нашето студио во Скопје.</p>
          </div>
          <a className="sec-link" href="#" onClick={(e) => { e.preventDefault(); onShop(); }}>Погледни ги сите 200+ парчиња <Icon name="arrowUR" /></a>
        </div>
        <div className="pgrid">
          {products.slice(0, 4).map((p) => (
            <div className="reveal" key={p.id}>
              <ProductCard p={p} onOpen={onOpen} onAdd={onAdd} faved={favs.includes(p.id)} onFav={onFav} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Categories({ onShop }) {
  const cats = [
    { name: 'Обетки', fruit: 'lemon' },
    { name: 'Ѓердани', fruit: 'orange' },
    { name: 'Прстени', fruit: 'lime' },
    { name: 'Нараквици', fruit: 'blood' },
    { name: 'Брошеви', fruit: 'grapefruit' },
  ];
  return (
    <section className="section tight" style={{ background: 'var(--cream-850)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="eyebrow">Парче по парче</div>
            <h2>Купувај по категорија</h2>
          </div>
        </div>
        <div className="cat-grid">
          {cats.map((c) => (
            <a className="cat-tile reveal" key={c.name} href="#" onClick={(e) => { e.preventDefault(); onShop(c.name); }}>
              <CitrusSlice fruit={c.fruit} />
              <span className="cat-name">{c.name} <Icon name="arrowUR" /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function StoryBand() {
  const feats = [
    { i: 'scissors', t: 'Сечено и леано рачно' },
    { i: 'recycle', t: 'Рециклирани метали' },
    { i: 'pin', t: 'Изработено во Скопје, МК' },
  ];
  return (
    <section className="story section">
      <div className="wrap">
        <div className="story-copy reveal">
          <div className="eyebrow no-tick">Студиото</div>
          <h2>Две раце, мала печка и многу цитруси.</h2>
          <p>nekadnesto.mk започна на кујнска маса со силиконски калап и тврдоглава идеја: дека накитот може да има вкус на лето без никогаш да се стопи.</p>
          <p>Секое парче е леано, брусено и заштитено рачно — па парчето што ќе пристигне во твоето сандаче е навистина единствено.</p>
          <div className="story-feats">
            {feats.map((x) => (<div className="story-feat" key={x.t}><Icon name={x.i} /> {x.t}</div>))}
          </div>
        </div>
        <div className="story-art reveal">
          <image-slot id="citrina-studio" placeholder="Пушти фотографија од студио / зад сцена"></image-slot>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const REV = window.CITRINA.REVIEWS;
  const fr = window.CITRINA.FRUITS;
  return (
    <section className="section">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="eyebrow">Од уста на уста</div>
            <h2>Сакано, носено, повторено</h2>
            <p>1.400+ петѕвездени рецензии од луѓе што сакаат малку овошје на прстите.</p>
          </div>
          <div className="row" style={{ gap: 10 }}><Stars n={5} /><span className="price" style={{ '--ps': '15px' }}>4.9 / 5</span></div>
        </div>
        <div className="rev-grid">
          {REV.map((r) => (
            <div className="rev reveal" key={r.name}>
              <Stars n={r.stars} />
              <p>“{r.text}”</p>
              <div className="rev-who">
                <span className="rev-av" style={{ background: fr[r.fruit].rind }}>{r.name[0]}</span>
                <div><div className="nm">{r.name}</div><div className="mt">{r.city}</div></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  const [done, setDone] = React.useState(false);
  return (
    <section className="section tight">
      <div className="wrap">
        <div className="news reveal">
          <div className="eyebrow no-tick">10% попуст на твоето прво парче</div>
          <h2>Дознај ги најсвежите новитети први</h2>
          <p>Едно кратко писмо месечно — нови парчиња, надополнувања и по некоја студиска тајна. Без додатоци, ветуваме.</p>
          {done ? (
            <div className="row" style={{ gap: 10, font: '600 16px/1 var(--font-body)' }}><Icon name="check" /> На листата си — провери го сандачето.</div>
          ) : (
            <form className="news-form" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
              <input className="news-input" type="email" required placeholder="tvoe@email.com" aria-label="Е-пошта" />
              <button className="btn btn-solid btn-lg" type="submit">Претплати се</button>
            </form>
          )}
          <CitrusSlice fruit="orange" className="news-deco" />
        </div>
      </div>
    </section>
  );
}

function ClubBand({ onShop }) {
  const perks = [
    'Ново ексклузивно парче во твоето сандаче секој месец',
    'Прв пристап до сите новитети и ограничени серии',
    'Бесплатна достава на сите нарачки, секогаш',
    'Откажи или паузирај во секое време — без обврски',
  ];
  return (
    <section className="section club">
      <div className="wrap">
        <div className="club-card reveal">
          <div className="club-left">
            <div className="eyebrow">Цитрус клуб</div>
            <h2>Ексклузивно парче секој месец</h2>
            <p className="club-lead">Стани член на Цитрус клубот за <b>500 денари месечно</b> и добивај ги сите ексклузивни парчиња што ги изработуваме секој месец — рачно, во ограничена серија и недостапни во продавницата.</p>
            <ul className="club-perks">
              {perks.map((p) => (
                <li key={p}><span className="tick"><Icon name="check" stroke={3} /></span>{p}</li>
              ))}
            </ul>
            <div className="club-cta">
              <button className="btn btn-lead btn-lg" onClick={onShop}><Icon name="gem" /> Стани член</button>
              <span className="club-fine">Се наплаќа месечно · откажи кога сакаш</span>
            </div>
          </div>
          <div className="club-price">
            <span className="club-badge">Членство</span>
            <div className="club-amount">
              <span className="num">500</span>
              <span className="cur">ден</span>
            </div>
            <div className="club-per">/ месечно</div>
            <div className="club-note">Секој член секој месец добива комплет од сите ексклузивни парчиња за тој месец — директно дома.</div>
            <CitrusSlice fruit="orange" className="club-slice" />
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePage(props) {
  return (
    <main>
      <Hero onShop={props.onShop} onOpenProduct={props.onOpen} />
      <TrustStrip />
      <Featured {...props} />
      <Categories onShop={props.onShop} />
      <StoryBand />
      <ClubBand onShop={props.onShop} />
      <Reviews />
      <Newsletter />
    </main>
  );
}

Object.assign(window, { ProductCard, HomePage });
