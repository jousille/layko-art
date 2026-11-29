const catalog = [
  {
    "id": "disco",
    "title": "ДИСКОТЕКА",
    "image": "IMG_3642.jpeg",
    "category": "ART",
    "project": "9BUKV",
    "price": null,
    "currency": "RUB",
    "status": "inquiry",
    "size": null,
    "technique": null,
    "year": null,
    "purchaseUrl": "https://www.instagram.com/9bukv/"
  },
  {
    "id": "huilingus",
    "title": "HUILINGUS",
    "image": "IMG_3643.jpeg",
    "category": "ART",
    "project": "9BUKV",
    "price": null,
    "currency": "RUB",
    "status": "inquiry",
    "size": null,
    "technique": null,
    "year": null,
    "purchaseUrl": "https://www.instagram.com/9bukv/"
  }
];
(() => {
const detail=document.getElementById('product-detail');
if(detail){
const p=catalog.find(x=>x.id===new URLSearchParams(location.search).get('id'));
const make=(tag,t)=>{const n=document.createElement(tag);if(t)n.textContent=t;return n};
if(!p){detail.textContent='Работа не найдена.';return;}
document.title=p.title+' — LAYKO/';
detail.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:32px;align-items:start';
const img=make('img');img.src=p.image;img.alt=p.title;img.style.cssText='width:100%;height:auto;aspect-ratio:1;object-fit:contain;display:block';detail.append(img);
const info=make('div');info.style.cssText='display:grid;gap:16px';
info.append(make('small',p.category+' / '+p.project));
const h=make('h1',p.title);h.style.cssText='font-size:clamp(32px,5vw,72px);line-height:1.05;margin:0;overflow-wrap:anywhere';info.append(h);
for(const [label,value] of [['Размер',p.size],['Материалы и техника',p.technique],['Год',p.year]])if(value)info.append(make('p',label+': '+value));
info.append(make('strong',p.price==null?'Стоимость — по запросу':new Intl.NumberFormat('ru-RU',{style:'currency',currency:p.currency,maximumFractionDigits:0}).format(p.price)),make('p',({available:'В наличии',reserved:'Зарезервировано',sold:'Продано',inquiry:'Наличие — по запросу'})[p.status]||'Наличие — по запросу'));
if(!['sold','reserved'].includes(p.status)){const a=make('a',p.status==='available'?'КУПИТЬ РАБОТУ ↗︎':'ЗАПРОСИТЬ ПОКУПКУ ↗︎');a.className='outline-btn dark';a.href=p.purchaseUrl;a.target='_blank';a.rel='noopener noreferrer';a.style.justifySelf='start';info.append(a);}
if(p.project==='9BUKV'){const a=make('a','О ПРОЕКТЕ 9BUKV ↗︎');a.href='9bukv.html';info.append(a);}
detail.append(info);return;
}
const root=document.querySelector('[data-catalog]'); if(!root)return;
const el=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n};
const project=root.dataset.catalog==='project';
function render(category='ВСЕ'){
const items=catalog.filter(p=>(!project||p.project===root.dataset.project)&&(category==='ВСЕ'||p.category===category));
root.replaceChildren();
for(const p of items){
const card=el(project?'figure':'article');card.style.margin='0';
const img=el('img');img.src=p.image;img.alt=p.title;img.style.cssText='display:block;width:100%;height:auto;aspect-ratio:1;object-fit:contain';card.append(img);
const body=el('div');body.style.cssText='display:grid;gap:10px;padding:18px 0';
if(!project)body.append(el('small',p.category+' / '+p.project));
const title=el(project?'figcaption':'h3',p.title);title.style.cssText='margin:0;font-weight:800;'+(!project?'font-size:clamp(22px,4vw,36px)':'');const link=el('a');link.href='product.html?id='+encodeURIComponent(p.id);link.style.cssText='color:inherit;text-decoration:none';link.append(title);body.append(link);const imageLink=el('a');imageLink.href=link.href;imageLink.setAttribute('aria-label','Подробнее: '+p.title);img.replaceWith(imageLink);imageLink.append(img);
const details=[p.size,p.technique,p.year].filter(Boolean);if(details.length)body.append(el('small',details.join(' · ')));
const status={available:'В наличии',reserved:'Зарезервировано',sold:'Продано',inquiry:'Наличие — по запросу'}[p.status]||'Наличие — по запросу';
body.append(el('span',p.price==null?'Стоимость — по запросу':new Intl.NumberFormat('ru-RU',{style:'currency',currency:p.currency,maximumFractionDigits:0}).format(p.price)),el('small',status));
if(p.status!=='sold'&&p.status!=='reserved'){const a=el('a',p.status==='available'?'КУПИТЬ РАБОТУ ↗︎':'ЗАПРОСИТЬ ПОКУПКУ ↗︎');a.className='outline-btn dark';a.style.justifySelf='start';a.href=p.purchaseUrl;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label','Запросить покупку '+p.title);body.append(a)}
card.append(body);root.append(card);
}
const empty=document.getElementById('empty');if(empty)empty.hidden=items.length>0;
}
render();
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>{const active=x===b;x.setAttribute('aria-pressed',active);x.style.background=active?'#111':'transparent';x.style.color=active?'#fff':'#111'});render(b.dataset.filter)}));
})();