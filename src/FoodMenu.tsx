import { useRef, useState } from 'react';
import { menu, type MenuItem, type MenuCategory } from './menu';

function MenuTable({ items, category }: { items: MenuItem[]; category: MenuCategory }) {
  return <table className="menu-table"><caption className="menu-sr-only">{category.label} prices in Indian rupees</caption><thead><tr><th scope="col">THE LINEUP</th>{category.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead><tbody>{items.map(item => <tr key={item.name}><th scope="row">{item.name}</th>{item.prices.map((price, i) => <td key={i}><span className="menu-rupee">₹</span>{price}</td>)}</tr>)}</tbody></table>;
}

export default function FoodMenu() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const category = menu[selected];
  const midpoint = Math.ceil(category.items.length / 2);
  const select = (index: number, focus = false) => {
    setSelected(index);
    scroller.current?.scrollTo({ top: 0, behavior: 'instant' });
    if (focus) tabs.current?.querySelectorAll<HTMLButtonElement>('button')[index]?.focus();
  };
  return <section className="food-menu" id="menu" aria-labelledby="menu-title">
    <div className="menu-heading"><div><p className="menu-eyebrow">06 / THE KOYLA MENU</p><h2 id="menu-title">PICK YOUR NEXT<br/><em>OBSESSION.</em></h2></div><div className="menu-heading-aside"><span>Made for cravings.</span><p>Shawarma. Salads. Platters.<br/>Find your kind of Koyla.</p></div></div>
    <div className="menu-board"><div className="menu-tabs" role="tablist" aria-label="Menu categories" ref={tabs} onKeyDown={event => {
      let next = selected;
      if (event.key === 'ArrowRight') next = (selected + 1) % menu.length;
      else if (event.key === 'ArrowLeft') next = (selected + menu.length - 1) % menu.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = menu.length - 1;
      else return;
      event.preventDefault(); select(next, true);
    }}>{menu.map((item, index) => <button type="button" role="tab" id={`menu-tab-${item.id}`} aria-controls={`menu-panel-${item.id}`} aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} onClick={() => select(index)} key={item.id}><span className="menu-tab-index">0{index + 1}</span>{item.label}<span className="menu-tab-count">{item.items.length}</span></button>)}</div>
      <div className="menu-panel" role="tabpanel" id={`menu-panel-${category.id}`} aria-labelledby={`menu-tab-${category.id}`} tabIndex={0} key={category.id}>
        <div className="menu-category-intro"><div><h3>{category.title}</h3><p>{category.note}</p></div><span>{String(category.items.length).padStart(2,'0')} WAYS TO CRAVE</span></div>
        <div className="menu-scroll" ref={scroller} tabIndex={0} role="region" aria-label={`${category.label} item list, scroll for all items`}><div className="menu-columns"><MenuTable category={category} items={category.items.slice(0,midpoint)}/><MenuTable category={category} items={category.items.slice(midpoint)}/></div></div>
        <div className="menu-board-bottom"><span>ALL PRICES IN ₹ / INR</span><span>{category.id === 'platters' ? 'MADE TO SHARE · SERVES 2' : category.id === 'shawarma' ? 'YOUR SIZE. YOUR SHAWARMA.' : 'FIND YOUR BOWL.'}</span></div>
      </div>
    </div>
    <div className="menu-footer"><p>Found your favourite? <span>Follow the heat.</span></p><a href="#outlets">FIND YOUR NEAREST KOYLA <span aria-hidden="true">↗</span></a></div>
  </section>;
}
