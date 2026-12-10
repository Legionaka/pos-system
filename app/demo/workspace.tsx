'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';

type Section = 'Overview' | 'Point of sale' | 'Products' | 'Inventory' | 'Sales history' | 'Reports';
const nav: Array<{ label: Section; mark: string }> = [
  { label: 'Overview', mark: 'OV' }, { label: 'Point of sale', mark: 'POS' },
  { label: 'Products', mark: 'PR' }, { label: 'Inventory', mark: 'IN' },
  { label: 'Sales history', mark: 'SA' }, { label: 'Reports', mark: 'RE' },
];
const initialProducts = [
  { name: 'House blend coffee', sku: 'DRK-001', category: 'Drinks', price: 42, stock: 18, reorder: 12, color: 'coffee' },
  { name: 'Oat milk', sku: 'DRK-014', category: 'Drinks', price: 28, stock: 6, reorder: 10, color: 'oat' },
  { name: 'Butter croissant', sku: 'BAK-003', category: 'Bakery', price: 32, stock: 24, reorder: 8, color: 'bread' },
  { name: 'Sourdough loaf', sku: 'BAK-008', category: 'Bakery', price: 58, stock: 4, reorder: 6, color: 'loaf' },
  { name: 'Chocolate brownie', sku: 'BAK-011', category: 'Bakery', price: 36, stock: 15, reorder: 8, color: 'brownie' },
  { name: 'Ceramic takeaway cup', sku: 'MER-002', category: 'Merchandise', price: 145, stock: 9, reorder: 5, color: 'cup' },
];
const recentSales = [
  ['TM-1048', 'Today, 14:32', 'Lerato M.', 'Card', 186], ['TM-1047', 'Today, 14:18', 'James K.', 'Cash', 74],
  ['TM-1046', 'Today, 13:56', 'Lerato M.', 'QR', 132], ['TM-1045', 'Today, 13:41', 'Anika S.', 'EFT', 58],
];
const money = (value: number) => `R${value.toFixed(2)}`;

export function DemoWorkspace() {
  const [section, setSection] = useState<Section>('Overview');
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [search, setSearch] = useState('');
  const [notice, setNotice] = useState('');
  const [range, setRange] = useState('Last 7 days');
  const cartTotal = products.reduce((sum, product) => sum + product.price * (cart[product.name] ?? 0), 0);
  const filteredProducts = useMemo(() => products.filter(product => `${product.name} ${product.sku} ${product.category}`.toLowerCase().includes(search.toLowerCase())), [products, search]);

  function announce(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2200);
  }
  function addProduct(name: string) {
    setCart(current => ({ ...current, [name]: (current[name] ?? 0) + 1 }));
    announce(`${name} added to the basket`);
  }
  function adjustStock(name: string, change: number) {
    setProducts(current => current.map(product => product.name === name ? { ...product, stock: Math.max(0, product.stock + change) } : product));
  }

  return <div className="demo-app">
    <aside className="demo-sidebar">
      <button className="demo-brand" onClick={() => setSection('Overview')} aria-label="TrueMarket overview">
        <Image src="/logo/truemarket-symbol-light.svg" alt="" width={36} height={36} /><span>TrueMarket<small>STORE WORKSPACE</small></span>
      </button>
      <div className="demo-nav-label">WORKSPACE</div>
      <nav aria-label="Demo workspace">
        {nav.map(item => <button key={item.label} className={section === item.label ? 'is-active' : ''} onClick={() => { setSection(item.label); setNotice(''); }}>
          <span className="demo-nav-mark">{item.mark}</span><span>{item.label}</span>{item.label === 'Inventory' && <i className="demo-nav-count">2</i>}
        </button>)}
      </nav>
      <div className="demo-sidebar-foot"><span className="demo-avatar">TM</span><span><b>Demo workspace</b><small>Owner view · Sample data</small></span><span className="demo-dots">···</span></div>
    </aside>

    <main className="demo-main">
      <header className="demo-topbar"><div className="demo-breadcrumb"><span>TrueMarket</span><b>/</b><strong>{section}</strong></div><div className="demo-top-actions"><span className="demo-demo-pill"><i /> DEMO MODE</span><a className="demo-signin" href="/login">Staff sign in <span>↗</span></a></div></header>
      <div className="demo-content">
        {section === 'Overview' && <Overview setSection={setSection} />}
        {section === 'Point of sale' && <PointOfSale products={products} cart={cart} setCart={setCart} cartTotal={cartTotal} addProduct={addProduct} announce={announce} />}
        {section === 'Products' && <Products products={filteredProducts} search={search} setSearch={setSearch} addProduct={addProduct} announce={announce} />}
        {section === 'Inventory' && <Inventory products={products} adjustStock={adjustStock} announce={announce} />}
        {section === 'Sales history' && <SalesHistory announce={announce} />}
        {section === 'Reports' && <Reports range={range} setRange={setRange} />}
      </div>
      <footer className="demo-footer"><span>TrueMarket point of sale</span><span>Presentation workspace · All activity is simulated</span></footer>
    </main>
    {notice && <div className="demo-toast" role="status">✓ &nbsp;{notice}</div>}
  </div>;
}

function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) {
  return <div className="demo-heading"><div><p className="demo-eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}
function Overview({ setSection }: { setSection: (section: Section) => void }) {
  return <>
    <div className="demo-welcome"><div><span className="demo-date"><i /> FRIDAY, 11 DECEMBER 2026</span><h1>Your store, at a glance.</h1><p>A clear view of today’s trade at The Daily Grind.</p></div><button className="demo-primary" onClick={() => setSection('Point of sale')}><span>＋</span> New sale</button></div>
    <section className="demo-metric-grid" aria-label="Today's key figures">
      <Metric label="NET SALES" value="R8,426.50" delta="↑ 12.8%" sub="vs. previous Friday" icon="R" />
      <Metric label="TRANSACTIONS" value="64" delta="↑ 8.4%" sub="vs. previous Friday" icon="#" />
      <Metric label="AVERAGE SALE" value="R131.66" delta="↑ 4.1%" sub="vs. previous Friday" icon="↗" />
      <Metric label="LOW STOCK" value="2 items" delta="Review now" sub="need replenishing" icon="!" warn />
    </section>
    <div className="demo-overview-grid">
      <section className="demo-panel demo-sales-panel"><div className="demo-panel-head"><div><h2>Sales performance</h2><p>Revenue through the week · 5–11 Dec</p></div><button className="demo-select" onClick={() => setSection('Reports')}>This week <span>⌄</span></button></div><div className="demo-chart"><div className="demo-chart-y"><span>R10k</span><span>R7.5k</span><span>R5k</span><span>R2.5k</span><span>R0</span></div><div className="demo-chart-body"><div className="demo-chart-grid"><i/><i/><i/><i/><i/></div><svg viewBox="0 0 680 210" preserveAspectRatio="none" role="img" aria-label="Sales chart rising through the week"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4b8062" stopOpacity=".2"/><stop offset="1" stopColor="#4b8062" stopOpacity="0"/></linearGradient></defs><path d="M0,151 C50,142 60,133 98,139 S153,116 196,120 S246,104 294,111 S345,82 390,91 S444,70 490,78 S546,50 590,59 S642,31 680,35 L680,210 L0,210Z" fill="url(#area)"/><path d="M0,151 C50,142 60,133 98,139 S153,116 196,120 S246,104 294,111 S345,82 390,91 S444,70 490,78 S546,50 590,59 S642,31 680,35" fill="none" stroke="#367452" strokeWidth="3" strokeLinecap="round"/><circle cx="680" cy="35" r="5" fill="#fff" stroke="#367452" strokeWidth="3"/></svg><div className="demo-chart-x"><span>Sat</span><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span></div></div></div><div className="demo-chart-legend"><i/> Net sales <b>R42,680.20</b><span>·</span><small>7 day period</small></div></section>
      <section className="demo-panel demo-low-stock"><div className="demo-panel-head"><div><h2>Needs attention</h2><p>Replenishment alerts</p></div><button className="demo-text-button" onClick={() => setSection('Inventory')}>View inventory →</button></div><StockAlert name="Oat milk" sku="DRK-014" stock={6} reorder={10} /><StockAlert name="Sourdough loaf" sku="BAK-008" stock={4} reorder={6} /><button className="demo-outline-wide" onClick={() => setSection('Inventory')}>Review stock levels <span>→</span></button></section>
    </div>
    <section className="demo-panel demo-recent"><div className="demo-panel-head"><div><h2>Recent sales</h2><p>Your latest transactions</p></div><button className="demo-text-button" onClick={() => setSection('Sales history')}>All sales →</button></div><SalesTable compact /></section>
  </>;
}
function Metric({ label, value, delta, sub, icon, warn = false }: { label: string; value: string; delta: string; sub: string; icon: string; warn?: boolean }) {
  return <article className={`demo-metric${warn ? ' is-warn' : ''}`}><div className="demo-metric-top"><span>{label}</span><i>{icon}</i></div><strong>{value}</strong><div className="demo-metric-bottom"><b>{delta}</b><span>{sub}</span></div></article>;
}
function StockAlert({ name, sku, stock, reorder }: { name: string; sku: string; stock: number; reorder: number }) {
  return <article className="demo-stock-row"><div className="demo-product-art oat"><span>✳</span></div><div><b>{name}</b><small>{sku}</small></div><div className="demo-stock-right"><b>{stock} <small>/ {reorder}</small></b><span>Below reorder</span></div></article>;
}
function PageAction({ children, onClick, secondary = false }: { children: React.ReactNode; onClick: () => void; secondary?: boolean }) {
  return <button onClick={onClick} className={secondary ? 'demo-outline' : 'demo-primary'}>{children}</button>;
}
function PointOfSale({ products, cart, setCart, cartTotal, addProduct, announce }: { products: typeof initialProducts; cart: Record<string, number>; setCart: (cart: Record<string, number>) => void; cartTotal: number; addProduct: (name: string) => void; announce: (message: string) => void }) {
  const [query, setQuery] = useState('');
  const matching = products.filter(item => item.name.toLowerCase().includes(query.toLowerCase()) || item.sku.toLowerCase().includes(query.toLowerCase()));
  return <><PageHeading eyebrow="CHECKOUT / REGISTER 01" title="Point of sale" description="Build a basket and take payment. This demo checkout is simulated." action={<span className="demo-open-status"><i/> Register open</span>} />
    <div className="demo-pos-layout"><section className="demo-panel demo-pos-products"><div className="demo-pos-toolbar"><label className="demo-search"><span>⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a product or scan barcode"/><kbd>/</kbd></label><button className="demo-filter">All products <span>⌄</span></button></div><div className="demo-pos-grid">{matching.map(product => <button className="demo-pos-product" key={product.sku} onClick={() => addProduct(product.name)}><div className={`demo-product-art ${product.color}`}><span>{product.color === 'coffee' ? '◒' : product.color === 'bread' || product.color === 'loaf' ? '◖' : product.color === 'cup' ? '▱' : '✳'}</span><i>＋</i></div><b>{product.name}</b><small>{product.category}</small><strong>{money(product.price)}</strong></button>)}</div></section>
      <aside className="demo-panel demo-basket"><div className="demo-basket-head"><div><span className="demo-eyebrow">CURRENT SALE</span><h2>Basket <i>{Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)}</i></h2></div><button className="demo-kebab">···</button></div><div className="demo-customer"><span className="demo-customer-icon">◎</span><span><b>Walk-in customer</b><small>Tap to add a customer</small></span><span>＋</span></div><div className="demo-basket-items">{Object.entries(cart).filter(([, quantity]) => quantity > 0).map(([name, quantity]) => { const product = products.find(item => item.name === name)!; return <div className="demo-basket-row" key={name}><div><b>{name}</b><small>{quantity} × {money(product.price)}</small></div><strong>{money(product.price * quantity)}</strong><button onClick={() => addProduct(name)}>＋</button></div>; })}{!Object.keys(cart).length && <div className="demo-basket-empty"><span>＋</span><b>Your basket is empty</b><small>Select a product to start a sale</small></div>}</div><div className="demo-basket-totals"><div><span>Subtotal</span><b>{money(cartTotal)}</b></div><div><span>VAT included</span><b>{money(cartTotal * 15 / 115)}</b></div><div className="demo-total"><span>Total due</span><strong>{money(cartTotal)}</strong></div></div><button className="demo-pay-button" disabled={!cartTotal} onClick={() => { setCart({}); announce('Demo checkout complete. No payment was processed.'); }}>Take payment <span>{money(cartTotal)}　→</span></button><p className="demo-payment-note">Cash · Card · EFT · QR</p></aside></div>
  </>;
}
function Products({ products, search, setSearch, addProduct, announce }: { products: typeof initialProducts; search: string; setSearch: (value: string) => void; addProduct: (name: string) => void; announce: (message: string) => void }) {
  return <><PageHeading eyebrow="STORE MANAGEMENT / CATALOG" title="Products" description="Browse your catalog, check pricing, and keep product details in one place." action={<PageAction onClick={() => announce('Product creation is disabled in demo mode.')}>＋ Add product</PageAction>} /><section className="demo-panel demo-table-panel"><div className="demo-list-toolbar"><label className="demo-search"><span>⌕</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search products or SKU"/></label><button className="demo-filter">All categories <span>⌄</span></button><button className="demo-filter">Active <span>⌄</span></button><span className="demo-result-count">{products.length} products</span></div><div className="demo-table-wrap"><table className="demo-table"><thead><tr><th>PRODUCT</th><th>SKU</th><th>CATEGORY</th><th>PRICE</th><th>IN STOCK</th><th>STATUS</th><th></th></tr></thead><tbody>{products.map(product => <tr key={product.sku}><td><span className={`demo-product-art mini ${product.color}`}><span>✳</span></span><b>{product.name}</b></td><td className="demo-code">{product.sku}</td><td>{product.category}</td><td className="demo-money">{money(product.price)}</td><td>{product.stock} units</td><td><span className="demo-status"><i/> Active</span></td><td><button className="demo-row-link" onClick={() => addProduct(product.name)}>Add to sale</button></td></tr>)}</tbody></table>{!products.length && <p className="demo-empty-state">No products match that search.</p>}</div></section><p className="demo-data-note">Product catalog · Sample data</p></>;
}
function Inventory({ products, adjustStock, announce }: { products: typeof initialProducts; adjustStock: (name: string, change: number) => void; announce: (message: string) => void }) {
  const low = products.filter(product => product.stock <= product.reorder).length;
  const onHand = products.reduce((sum, product) => sum + product.stock, 0);
  return <><PageHeading eyebrow="STORE MANAGEMENT / STOCK CONTROL" title="Inventory" description="Keep stock accurate, catch low items early, and plan your next supplier order." action={<PageAction onClick={() => announce('Demo mode: no supplier order was created.')}>Create purchase order　→</PageAction>} /><section className="demo-metric-grid demo-inventory-metrics"><Metric label="ACTIVE PRODUCTS" value={String(products.length)} delta="All categories" sub="currently stocked" icon="▦"/><Metric label="LOW STOCK ITEMS" value={String(low)} delta="Needs attention" sub="at or below reorder level" icon="!" warn/><Metric label="STOCK ON HAND" value={`${onHand} units`} delta={`Across ${products.length} products`} sub="current store quantity" icon="⌑"/><Metric label="LAST DELIVERY" value="Today" delta="09:42 AM" sub="from Cape Supply Co." icon="↓"/></section><section className="demo-panel demo-table-panel"><div className="demo-panel-head demo-inventory-head"><div><h2>Stock levels</h2><p>Update quantities to preview how inventory controls work.</p></div><span className="demo-sample-chip">SAMPLE INVENTORY</span></div><div className="demo-table-wrap"><table className="demo-table"><thead><tr><th>PRODUCT</th><th>SKU</th><th>ON HAND</th><th>REORDER AT</th><th>STOCK STATUS</th><th>ADJUST</th></tr></thead><tbody>{products.map(product => {const isLow = product.stock <= product.reorder; return <tr key={product.sku}><td><span className={`demo-product-art mini ${product.color}`}><span>✳</span></span><b>{product.name}</b></td><td className="demo-code">{product.sku}</td><td className="demo-money">{product.stock} units</td><td>{product.reorder} units</td><td><span className={`demo-stock-status${isLow ? ' is-low' : ''}`}><i/>{isLow ? 'Reorder now' : 'In stock'}</span></td><td><div className="demo-adjust"><button aria-label={`Remove one ${product.name}`} onClick={() => adjustStock(product.name, -1)}>−</button><button aria-label={`Add one ${product.name}`} onClick={() => adjustStock(product.name, 1)}>＋</button></div></td></tr>; })}</tbody></table></div></section><p className="demo-data-note">Adjustments stay in this browser session and are reset when the page reloads.</p></>;
}
function SalesHistory({ announce }: { announce: (message: string) => void }) {
  return <><PageHeading eyebrow="TRANSACTIONS / STORE RECORDS" title="Sales history" description="Find completed transactions and review how each sale was paid." action={<PageAction secondary onClick={() => announce('Demo export prepared.')}>↓ Export</PageAction>} /><section className="demo-metric-grid demo-sales-metrics"><Metric label="SALES TODAY" value="64" delta="↑ 8.4%" sub="vs. previous Friday" icon="#"/><Metric label="NET SALES" value="R8,426.50" delta="↑ 12.8%" sub="after refunds and discounts" icon="R"/><Metric label="REFUNDS" value="2" delta="R186.00" sub="across 2 transactions" icon="↶"/><Metric label="PAYMENT METHODS" value="4" delta="All methods active" sub="cash · card · EFT · QR" icon="◉"/></section><section className="demo-panel demo-table-panel"><div className="demo-list-toolbar"><label className="demo-search"><span>⌕</span><input placeholder="Search receipt or cashier"/></label><button className="demo-filter">Today <span>⌄</span></button><button className="demo-filter">All statuses <span>⌄</span></button><span className="demo-result-count">64 transactions</span></div><SalesTable /></section></>;
}
function SalesTable({ compact = false }: { compact?: boolean }) {
  return <div className="demo-table-wrap"><table className="demo-table"><thead><tr><th>RECEIPT</th><th>TIME</th><th>CASHIER</th><th>PAYMENT</th><th>STATUS</th><th className="align-right">TOTAL</th></tr></thead><tbody>{recentSales.slice(0, compact ? 3 : 4).map(sale => <tr key={sale[0]}><td className="demo-code">{sale[0]}</td><td>{sale[1]}</td><td>{sale[2]}</td><td><span className="demo-payment-tag">{sale[3] === 'Card' ? '▣' : sale[3] === 'Cash' ? '◉' : sale[3] === 'QR' ? '▦' : '↗'} &nbsp;{sale[3]}</span></td><td><span className="demo-status"><i/> Completed</span></td><td className="demo-money align-right">{money(Number(sale[4]))}</td></tr>)}</tbody></table></div>;
}
function Reports({ range, setRange }: { range: string; setRange: (range: string) => void }) {
  const values = range === 'Today' ? ['R8,426.50', '64', 'R131.66', 'R3,904.20'] : range === 'This month' ? ['R186,420.80', '1,482', 'R125.79', 'R84,218.50'] : ['R42,680.20', '326', 'R130.92', 'R19,840.00'];
  return <><PageHeading eyebrow="STORE MANAGEMENT / PERFORMANCE" title="Sales reports" description="Understand what is selling, track daily targets, and make better store decisions." action={<button className="demo-filter demo-report-filter" onClick={() => setRange(range === 'Today' ? 'Last 7 days' : range === 'Last 7 days' ? 'This month' : 'Today')}>{range} <span>⌄</span></button>} /><section className="demo-metric-grid demo-report-metrics"><Metric label="NET SALES" value={values[0]} delta="↑ 12.8%" sub="compared to last period" icon="R"/><Metric label="TRANSACTIONS" value={values[1]} delta="↑ 8.4%" sub="completed sales" icon="#"/><Metric label="AVERAGE SALE" value={values[2]} delta="↑ 4.1%" sub="per transaction" icon="↗"/><Metric label="GROSS PROFIT" value={values[3]} delta="42.6% margin" sub="estimated gross profit" icon="◌"/></section><div className="demo-overview-grid demo-report-grid"><section className="demo-panel demo-sales-panel"><div className="demo-panel-head"><div><h2>Sales over time</h2><p>Daily net sales · {range.toLowerCase()}</p></div><span className="demo-sample-chip">ZAR · VAT INCLUSIVE</span></div><div className="demo-chart demo-report-chart"><div className="demo-chart-y"><span>R10k</span><span>R7.5k</span><span>R5k</span><span>R2.5k</span><span>R0</span></div><div className="demo-chart-body"><div className="demo-chart-grid"><i/><i/><i/><i/><i/></div><svg viewBox="0 0 680 210" preserveAspectRatio="none" role="img" aria-label="Weekly sales bar chart"><g fill="#c8dccd"><rect x="20" y="100" width="54" height="110" rx="5"/><rect x="112" y="82" width="54" height="128" rx="5"/><rect x="204" y="118" width="54" height="92" rx="5"/><rect x="296" y="70" width="54" height="140" rx="5"/><rect x="388" y="48" width="54" height="162" rx="5"/><rect x="480" y="85" width="54" height="125" rx="5"/><rect x="572" y="28" width="54" height="182" rx="5" fill="#367452"/></g></svg><div className="demo-chart-x"><span>Sat</span><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span></div></div></div></section><section className="demo-panel demo-payment-mix"><div className="demo-panel-head"><div><h2>Payment mix</h2><p>By transaction value</p></div></div><div className="demo-donut"><div><strong>326</strong><small>SALES</small></div></div><div className="demo-mix-legend"><span><i className="cash"/>Cash <b>25%</b></span><span><i className="card"/>Card <b>55%</b></span><span><i className="eft"/>EFT <b>12%</b></span><span><i className="qr"/>QR <b>8%</b></span></div></section></div><section className="demo-panel demo-target-panel"><div><span className="demo-eyebrow">DAILY STORE TARGET</span><h2>Great pace today.</h2><p>You’re <b>84%</b> of the way to your R10,000 target.</p></div><div className="demo-target-progress"><div><span/></div><b>R8,426 <small>of R10,000</small></b></div></section></>;
}
