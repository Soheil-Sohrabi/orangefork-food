import { useEffect, useState } from 'preact/hooks';

const REST = [
  { id: 'rose', name: 'Rose Garden Restaurant', tags: 'Burger · Chicken · Wings', img: 'platter', rating: 4.7, fee: 0, mins: 20 },
  { id: 'spicy', name: 'Spicy Restaurant', tags: 'Burger · Sandwich · Pizza', img: 'spicy', rating: 4.5, fee: 1.49, mins: 25 },
  { id: 'uttora', name: 'Uttora Coffee House', tags: 'Pizza · Coffee · Bakes', img: 'pizza2', rating: 4.6, fee: 0.99, mins: 30 },
];
const FOOD = [
  { id: 'calzone', name: 'Pizza Calzone European', cat: 'Pizza', rest: 'uttora', img: 'pizza', price: 12.5, desc: 'Prosciutto and mushroom pizza on a slow-proved base with San Marzano tomato.', sizes: true },
  { id: 'veggie', name: 'Garden Margherita', cat: 'Pizza', rest: 'uttora', img: 'pizza2', price: 10.5, desc: 'Fior di latte, basil, cherry tomatoes and olive oil.', sizes: true },
  { id: 'bistro', name: 'Burger Bistro', cat: 'Burger', rest: 'rose', img: 'burger', price: 11.0, desc: 'Double smashed beef, cheddar, tomato, lettuce and house sauce in a sesame bun.' },
  { id: 'ferguson', name: 'Burger Ferguson', cat: 'Burger', rest: 'spicy', img: 'burger3', price: 9.5, desc: 'Single beef patty, pickles, onion, mustard mayo.' },
  { id: 'rockin', name: 'Rockin’ Burgers', cat: 'Burger', rest: 'spicy', img: 'burger4', price: 10.0, desc: 'Beef, smoked cheese, crispy onions and chipotle.' },
  { id: 'tower', name: 'Tower Stack', cat: 'Burger', rest: 'rose', img: 'burger2', price: 13.5, desc: 'Three patties, three cheeses, for the very hungry.' },
  { id: 'platter', name: 'Sharing Grill Platter', cat: 'Sharing', rest: 'rose', img: 'platter', price: 24.0, desc: 'Sliced steak, chicken wings, salad and dips for two.' },
  { id: 'board', name: 'Spicy Sharing Board', cat: 'Sharing', rest: 'spicy', img: 'spicy', price: 18.0, desc: 'Crackers, cheese, berries, chutney and figs.' },
];
const CATS = ['All', 'Burger', 'Pizza', 'Sharing'];
const SIZES = [['10″', 0], ['14″', 3], ['16″', 5]];
const STEPS = ['Order placed', 'Being prepared', 'Out for delivery', 'Delivered'];
const gbp = n => '£' + n.toFixed(2);
const restOf = f => REST.find(r => r.id === f.rest);

function useStore(key, init) {
  const [v, setV] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) ?? init; } catch { return init; } });
  useEffect(() => localStorage.setItem(key, JSON.stringify(v)), [key, v]);
  return [v, setV];
}
const read = () => { const [p, id] = location.hash.slice(2).split('/'); return { p: p || 'home', id }; };
const go = (p, id) => { location.hash = '/' + p + (id ? '/' + id : ''); };

const I = {
  home: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z',
  bag: 'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  back: 'M15 18l-6-6 6-6',
  star: 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z',
  truck: 'M1 3h15v13H1zM16 8h4l3 3v5h-7M5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  pin: 'M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
};
const Ic = ({ n, s = 20, fill }) => <svg viewBox="0 0 24 24" width={s} height={s} class={'ic' + (fill ? ' fill' : '')} aria-hidden="true"><path d={I[n]} /></svg>;
const Meta = ({ r }) => <p class="meta"><span><Ic n="star" s={15} fill />{r.rating}</span><span><Ic n="truck" s={15} />{r.fee ? gbp(r.fee) : 'Free'}</span><span><Ic n="clock" s={15} />{r.mins} min</span></p>;

export function App() {
  const [route, setRoute] = useState(read);
  const [cart, setCart] = useStore('fork-cart', []);
  const [favs, setFavs] = useStore('fork-favs', []);
  const [orders, setOrders] = useStore('fork-orders', []);
  const [toast, setToast] = useState('');
  useEffect(() => { const f = () => { setRoute(read()); scrollTo(0, 0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  const count = cart.reduce((a, l) => a + l.q, 0);
  const add = (food, size, q) => {
    const key = food.id + (size ? '-' + size : '');
    setCart(c => { const l = c.find(x => x.key === key); return l ? c.map(x => x === l ? { ...x, q: x.q + q } : x) : [...c, { key, id: food.id, size, q, price: food.price + (size ? SIZES.find(s => s[0] === size)[1] : 0) }]; });
    setToast(`${q} × ${food.name} added`); setTimeout(() => setToast(''), 1800);
  };
  const fav = id => setFavs(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id]);
  const p = route.p;
  return (
    <div class="phone">
      {p === 'home' && <Home favs={favs} fav={fav} count={count} />}
      {p === 'rest' && <Restaurant r={REST.find(r => r.id === route.id) || REST[0]} favs={favs} fav={fav} add={add} />}
      {p === 'food' && <Food f={FOOD.find(f => f.id === route.id) || FOOD[0]} favs={favs} fav={fav} add={add} />}
      {p === 'cart' && <Cart cart={cart} setCart={setCart} place={o => { setOrders(x => [o, ...x]); setCart([]); go('orders'); }} />}
      {p === 'favs' && <Favs favs={favs} fav={fav} />}
      {p === 'orders' && <Orders orders={orders} />}
      {toast && <p class="toast" role="status">{toast}</p>}
      <nav class="tabs" aria-label="Main">
        {[['home', 'home', 'Home'], ['favs', 'heart', 'Saved'], ['cart', 'bag', 'Cart'], ['orders', 'clock', 'Orders']].map(([id, ic, l]) =>
          <a href={'#/' + id} aria-current={p === id || (id === 'home' && (p === 'rest' || p === 'food')) ? 'page' : undefined}><span class="ti"><Ic n={ic} />{id === 'cart' && count > 0 && <b>{count}</b>}</span>{l}</a>)}
      </nav>
    </div>
  );
}

function greet() { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; }

function Home({ favs, fav, count }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const s = q.trim().toLowerCase();
  const foods = FOOD.filter(f => (cat === 'All' || f.cat === cat) && (!s || f.name.toLowerCase().includes(s) || f.cat.toLowerCase().includes(s)));
  const rests = REST.filter(r => !s || r.name.toLowerCase().includes(s) || r.tags.toLowerCase().includes(s));
  return (
    <main class="pg">
      <header class="hd">
        <span class="logo" aria-label="Orange Fork">orange<b>fork</b></span>
        <div class="to"><small>Deliver to</small><b>Far Gosford Street ▾</b></div>
        <a href="#/cart" class="cartb" aria-label={`Cart, ${count} items`}><Ic n="bag" />{count > 0 && <b>{count}</b>}</a>
      </header>
      <h1>Hey there, <b>{greet()}!</b></h1>
      <label class="srch"><Ic n="search" s={18} /><input type="search" value={q} onInput={e => setQ(e.currentTarget.value)} placeholder="Search dishes, restaurants" aria-label="Search dishes and restaurants" /></label>
      <section>
        <div class="sh"><h2>All categories</h2></div>
        <div class="chips" role="group" aria-label="Category">{CATS.map(c => <button aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}</div>
        <div class="hscroll">{foods.map(f => <FoodCard f={f} favs={favs} fav={fav} />)}{!foods.length && <p class="none">Nothing matches “{q}”.</p>}</div>
      </section>
      <section>
        <div class="sh"><h2>Open restaurants</h2></div>
        {rests.map(r => <a class="rcard" href={'#/rest/' + r.id}><img src={`/img/${r.img}.webp`} alt="" /><h3>{r.name}</h3><p class="tags">{r.tags}</p><Meta r={r} /></a>)}
      </section>
      <p class="credit">Demo app by Soheil Sohrabi. Design and food photos: “Food Delivery App” by Yamesh_SB, <a href="https://www.figma.com/community/file/1231521889522325040" rel="noopener">Figma Community</a>, CC BY 4.0. Install it: browser menu → Add to Home Screen.</p>
    </main>
  );
}

function FoodCard({ f, favs, fav }) {
  const on = favs.includes(f.id);
  return (
    <article class="fcard">
      <a href={'#/food/' + f.id} class="fimg"><img src={`/img/${f.img}.webp`} alt={f.name} loading="lazy" /></a>
      <button class={'fav' + (on ? ' on' : '')} aria-pressed={on} aria-label={`Save ${f.name}`} onClick={() => fav(f.id)}><Ic n="heart" s={16} fill={on} /></button>
      <a href={'#/food/' + f.id} class="fname">{f.name}</a>
      <small>{restOf(f).name}</small>
      <b>{gbp(f.price)}</b>
    </article>
  );
}

const Back = ({ to = 'home', light }) => <a href={'#/' + to} class={'back' + (light ? ' light' : '')} aria-label="Back" onClick={e => { if (history.length > 1) { e.preventDefault(); history.back(); } }}><Ic n="back" /></a>;

function Restaurant({ r, favs, fav, add }) {
  const items = FOOD.filter(f => f.rest === r.id);
  const cats = [...new Set(items.map(f => f.cat))];
  const [c, setC] = useState(cats[0]);
  return (
    <main class="pg flush">
      <div class="hero"><img src={`/img/${r.img}.webp`} alt="" /><Back light /></div>
      <div class="pad">
        <Meta r={r} />
        <h1 class="t">{r.name}</h1>
        <p class="mut">{r.tags}. Freshly cooked to order and delivered in an insulated bag.</p>
        <div class="chips" role="group" aria-label="Menu section">{cats.map(x => <button aria-pressed={c === x} onClick={() => setC(x)}>{x}</button>)}</div>
        <h2>{c} ({items.filter(f => f.cat === c).length})</h2>
        <div class="grid2">{items.filter(f => f.cat === c).map(f => (
          <article class="mcard"><a href={'#/food/' + f.id}><img src={`/img/${f.img}.webp`} alt={f.name} loading="lazy" /></a><a href={'#/food/' + f.id} class="fname">{f.name}</a><div class="row"><b>{gbp(f.price)}</b><button class="plus" aria-label={`Add ${f.name}`} onClick={() => add(f, f.sizes ? '14″' : null, 1)}>+</button></div></article>))}
        </div>
      </div>
    </main>
  );
}

function Food({ f, favs, fav, add }) {
  const [size, setSize] = useState('14″');
  const [q, setQ] = useState(1);
  const r = restOf(f), on = favs.includes(f.id);
  const unit = f.price + (f.sizes ? SIZES.find(s => s[0] === size)[1] : 0);
  return (
    <main class="pg flush">
      <div class="hero orange"><img src={`/img/${f.img}.webp`} alt={f.name} class="contain" /><Back /><button class={'fav big' + (on ? ' on' : '')} aria-pressed={on} aria-label={`Save ${f.name}`} onClick={() => fav(f.id)}><Ic n="heart" s={18} fill={on} /></button></div>
      <div class="pad">
        <a class="rest" href={'#/rest/' + r.id}><Ic n="pin" s={14} />{r.name}</a>
        <h1 class="t">{f.name}</h1>
        <p class="mut">{f.desc}</p>
        <Meta r={r} />
        {f.sizes && <div class="sizes" role="radiogroup" aria-label="Size"><span>Size:</span>{SIZES.map(([s]) => <button role="radio" aria-checked={size === s} onClick={() => setSize(s)}>{s}</button>)}</div>}
      </div>
      <footer class="buy">
        <div class="row"><b class="price">{gbp(unit * q)}</b>
          <div class="qty"><button aria-label="One less" onClick={() => setQ(Math.max(1, q - 1))}>−</button><span aria-live="polite">{q}</span><button aria-label="One more" onClick={() => setQ(Math.min(20, q + 1))}>+</button></div></div>
        <button class="btn" onClick={() => add(f, f.sizes ? size : null, q)}>Add to cart</button>
      </footer>
    </main>
  );
}

function Cart({ cart, setCart, place }) {
  const [addr, setAddr] = useStore('fork-addr', '');
  const [err, setErr] = useState('');
  const lines = cart.map(l => ({ ...l, f: FOOD.find(f => f.id === l.id) })).filter(l => l.f);
  const sub = lines.reduce((a, l) => a + l.price * l.q, 0);
  const fee = sub === 0 || sub >= 25 ? 0 : 1.99;
  const set = (key, d) => setCart(c => c.map(l => l.key === key ? { ...l, q: l.q + d } : l).filter(l => l.q > 0));
  const submit = e => {
    e.preventDefault();
    if (addr.trim().length < 5) return setErr('Add a delivery address.');
    place({ id: Date.now(), at: Date.now(), total: sub + fee, items: lines.map(l => `${l.q} × ${l.f.name}${l.size ? ' ' + l.size : ''}`), addr });
  };
  if (!lines.length) return <main class="pg"><header class="hd2"><Back /><h1>Cart</h1></header><div class="emptyst"><Ic n="bag" s={48} /><p>Your cart is empty.</p><a class="btn" href="#/home">Browse food</a></div></main>;
  return (
    <main class="pg">
      <header class="hd2"><Back /><h1>Cart</h1><button class="link" onClick={() => setCart([])}>Clear</button></header>
      <ul class="lines">{lines.map(l => <li><img src={`/img/${l.f.img}.webp`} alt="" /><span><b>{l.f.name}</b><small>{l.size ? l.size + ' · ' : ''}{gbp(l.price)}</small></span><div class="qty sm"><button aria-label={`One less ${l.f.name}`} onClick={() => set(l.key, -1)}>−</button><span>{l.q}</span><button aria-label={`One more ${l.f.name}`} onClick={() => set(l.key, 1)}>+</button></div></li>)}</ul>
      <form class="checkout" onSubmit={submit}>
        <label>Delivery address<input value={addr} onInput={e => setAddr(e.currentTarget.value)} placeholder="Street and district, Coventry" autocomplete="street-address" /></label>
        {err && <p class="err" role="alert">{err}</p>}
        <dl><div><dt>Subtotal</dt><dd>{gbp(sub)}</dd></div><div><dt>Delivery</dt><dd>{fee ? gbp(fee) : 'Free'}</dd></div><div class="tot"><dt>Total</dt><dd>{gbp(sub + fee)}</dd></div></dl>
        {fee > 0 && <p class="hint">Spend {gbp(25 - sub)} more for free delivery.</p>}
        <button class="btn">Place order</button>
        <p class="hint">Demo: no payment is taken, the order is saved on this phone.</p>
      </form>
    </main>
  );
}

function Favs({ favs, fav }) {
  const list = FOOD.filter(f => favs.includes(f.id));
  return <main class="pg"><header class="hd2"><Back /><h1>Saved</h1></header>
    {list.length ? <div class="grid2">{list.map(f => <FoodCard f={f} favs={favs} fav={fav} />)}</div> : <div class="emptyst"><Ic n="heart" s={48} /><p>Tap the heart on any dish to save it here.</p></div>}</main>;
}

function Orders({ orders }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  // demo: each step takes 20 seconds
  const step = o => Math.min(3, Math.floor((now - o.at) / 20000));
  if (!orders.length) return <main class="pg"><header class="hd2"><Back /><h1>Orders</h1></header><div class="emptyst"><Ic n="clock" s={48} /><p>No orders yet.</p></div></main>;
  return (
    <main class="pg"><header class="hd2"><Back /><h1>Orders</h1></header>
      {orders.slice(0, 8).map(o => { const s = step(o); return (
        <article class="order">
          <div class="row"><b>#{String(o.id).slice(-5)}</b><span class={'st s' + s}>{STEPS[s]}</span></div>
          <p class="mut">{o.items.join(', ')}</p>
          <ol class="track" aria-label="Order progress">{STEPS.map((x, i) => <li class={i <= s ? 'done' : ''} aria-current={i === s ? 'step' : undefined}>{x}</li>)}</ol>
          <div class="row"><small class="mut">{new Date(o.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</small><b>{gbp(o.total)}</b></div>
        </article>); })}
    </main>
  );
}
