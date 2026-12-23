import './workspace.css'
import { products, levels, initialState, inspect, ranked, eligible, recordAction } from './core.mjs'

const paths = {
  trend:'M3 17l6-6 4 4 8-9 M15 6h6v6',chart:'M4 20V12m5 8V6m5 14v-9m5 9V3',
  cube:'M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10',users:'M15 20v-2a5 5 0 00-10 0v2 M10 5a3 3 0 100 6 3 3 0 000-6 M17 6a3 3 0 010 6m1 3a4 4 0 013 4',
  layers:'M3 7l9-5 9 5-9 5z M3 12l9 5 9-5 M3 17l9 5 9-5',agent:'M4 9l5-4 9 4v8l-7 3-7-5z M4 9l7 4 7-4 M11 13v7',
  grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',clock:'M12 3a9 9 0 100 18 9 9 0 000-18 M12 7v5l3 2',
  plus:'M12 5v14 M5 12h14',book:'M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3z',close:'M6 6l12 12M6 18L18 6',menu:'M3 6h18M3 12h18M3 18h18'
}
const icon = (key,cls='') => `<svg class="${cls}" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`
const escape = v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const badge = n=>`<span class="badge t${n}">${levels[n]}</span>`
const entries=Object.entries(products)
const key='strydesmade.workspace.v1'
const app=document.querySelector('#app')
const dialog=document.createElement('dialog')
document.body.append(dialog)
let state, error='', filter='open', menu=false
function read() {
  const raw=localStorage.getItem(key)
  if (!raw) return initialState()
  const saved=JSON.parse(raw)
  if(saved?.version!==1 || !['rows','handoffs','log'].every(k=>Array.isArray(saved[k]))) throw Error('Workspace data could not be loaded.')
  return saved
}
try {state=read(); if(!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify(state))}
catch {state=initialState();error='Local storage is unavailable or unreadable. Showing sample records in read-only mode.'}
function mutate(change) {
  if(error) throw Error(error)
  const fresh=read()
  change(fresh)
  localStorage.setItem(key,JSON.stringify(fresh))
  state=fresh
}
const view=()=>decodeView(location.hash.slice(1))
function decodeView(v){return Object.hasOwn(products,v)||v==='activity'?v:'overview'}
const mark=p=>`<span class="mark ${p.color}">${icon(p.icon)}</span>`
function link(id,label,glyph){
  return `<a href="#${id}" ${view()===id?'aria-current="page"':''}>${icon(glyph)}<span>${label}</span></a>`
}
function navigation(){
  return `<aside class="${menu?'shown':''}"><div class="brand"><span class="brandmark" aria-hidden="true">≋</span>Strydesmade</div><nav aria-label="Workspace"><div class="nav-label">Workspace</div>${link('overview','Overview','grid')}${link('activity','Activity','clock')}<div class="nav-label">Products</div>${entries.map(([id,p])=>link(id,p.name,p.icon)).join('')}</nav><a class="concept" href="./concepts.html">${icon('book')} Product concepts</a></aside>`
}
function header(title,sub,action=''){
  return `<header><div><h1>${escape(title)}</h1><p>${escape(sub)}</p></div>${action}</header>`
}
function overview(){
  const queue=ranked(state), pending=eligible(state)
  const counts=levels.map((_,i)=>queue.filter(x=>x.tier===i).length)
  return header('Workspace overview','Your daily view across sales, supply and operations.')+
    `<section class="summary"><div class="summary-head"><h2>Decision workload</h2><span>Open records</span></div><div class="numbers">${counts.map((n,i)=>`<div><strong>${n}</strong><span><i class="dot t${i}"></i>${levels[i]}</span></div>`).join('')}</div><div class="bar" aria-hidden="true">${counts.map((n,i)=>n?`<i class="t${i}" style="flex:${n}"></i>`:'').join('')}</div></section>
    <h2 class="section-title">Products</h2><div class="product-grid">${entries.map(([id,p])=>{
      const n=id==='agents'?pending.length:queue.filter(x=>x.row.product===id).length
      return `<a class="tile" href="#${id}"><div class="tile-top">${mark(p)}<span>${p.category}</span></div><h3>${p.name}</h3><p>${p.purpose}</p><footer>${n} ${id==='agents'?'awaiting approval':'open'}</footer></a>`
    }).join('')}</div>`
}
function recordList(items,agent=false){
  if(!items.length) return '<p class="empty">No records in this view.</p>'
  return `<div class="records">${items.map(({row,tier,metric,label,why})=>`<button class="record" data-detail="${escape(row.id)}"><div><div class="record-tags">${badge(tier)}${row.sample?'<small>Sample</small>':''}</div><strong>${escape(row.title)}</strong><p>${escape(why)}</p></div><div class="metric"><b>${escape(metric)}</b><small>${escape(label)}</small></div><span class="open-detail">${agent?'Review handoff':row.status==='Open'?'View record':escape(row.status)}</span></button>`).join('')}</div>`
}
function productPage(id){
  const p=products[id], agent=id==='agents'
  const add=agent?'':`<button class="primary" data-new>${icon('plus')} Add ${p.noun}</button>`
  const closed=state.rows.filter(r=>r.product===id && r.status!=='Open').map(row=>({row,...inspect(row,new Date(state.log.find(x=>x.id===row.id)?.at||row.asOf))}))
  const open=agent?eligible(state):ranked(state).filter(x=>x.row.product===id)
  return header(p.name,p.purpose,add)+`<section class="panel"><div class="panel-head"><h2>${agent?'Pending approvals':'Work queue'}</h2>${agent?'':`<div class="tabs">${[['open',open],['closed',closed]].map(([f,items])=>`<button data-filter="${f}" aria-pressed="${filter===f}">${f==='open'?'Open':'Closed'} · ${items.length}</button>`).join('')}</div>`}</div>${agent?'<p class="hint">Each approval creates one internal OpsIQ task linked to the source record.</p>':''}${recordList(agent||filter==='open'?open:closed,agent)}</section>`
}
function activity(){
  return header('Activity','Decisions and outcomes recorded in this browser.')+`<section class="panel"><div class="panel-head"><h2>Activity history</h2><small>${state.log.length} events</small></div>${state.log.length?state.log.map(l=>`<article class="event">${mark(products[l.product])}<div><small>${products[l.product].name} · ${escape(new Date(l.at).toLocaleString())}</small><h3>${escape(l.action)}</h3><p>${escape(l.title)}</p>${l.note?`<p class="note">${escape(l.note)}</p>`:''}</div></article>`).join(''):'<p class="empty">Your first recorded action will appear here.</p>'}</section>`
}
function render(){
  const id=view()
  app.innerHTML=`<div class="shell">${navigation()}<main><div class="topline"><button class="mobile-menu" aria-label="Toggle navigation" aria-expanded="${menu}" data-menu>${icon('menu')}</button><span>Strydesmade <b>/</b> ${products[id]?.name|| (id==='activity'?'Activity':'Overview')}</span><small>Local workspace</small></div><div class="content">${error?`<p role="alert">${escape(error)}</p>`:''}${id==='overview'?overview():id==='activity'?activity():productPage(id)}</div></main></div>`
}
function show(body){
  dialog.innerHTML=`<button class="dismiss" aria-label="Close dialog" data-close>${icon('close')}</button>${body}<p role="alert" class="form-error"></p>`
  dialog.setAttribute('aria-labelledby','dialog-title')
  dialog.showModal()
}
function newForm(){
  const p=products[view()]
  show(`<h2 id="dialog-title">Add ${p.noun}</h2><form data-create><label>${p.title}<input name="title" maxlength="100" required autofocus></label>${p.fields.map(f=>`<label>${f.label}<input type="number" name="${f.key}" step="${['age','lead','overdue','blocked','stock'].includes(f.key)?'1':'0.01'}" min="0" max="${f.max}" required></label>`).join('')}<button class="primary">Save ${p.noun}</button></form>`)
}
function details(id){
  const row=state.rows.find(x=>x.id===id),p=products[row.product], agent=view()==='agents'
  const last=state.log.find(x=>x.id===id)
  const info=inspect(row,row.status==='Open'?new Date():new Date(last?.at||row.asOf))
  const source=row.source && state.rows.find(r=>r.id===row.source)
  const actions=agent?['Approve handoff']:p.actions
  show(`<div class="dialog-kicker">${p.name} · ${row.sample?'Sample record':'Workspace record'}</div><h2 id="dialog-title">${escape(row.title)}</h2>${badge(info.tier)}<p>${escape(info.why)}</p>${source?`<p>Source: ${products[source.product].name} · ${escape(source.title)}</p>`:''}<dl>${p.fields.map(f=>`<div><dt>${f.label}</dt><dd>${escape(row.data[f.key])}</dd></div>`).join('')}</dl>${row.status==='Open'?`<form data-action="${escape(id)}"><label>Action<select name="action">${actions.map(a=>`<option>${a}</option>`).join('')}</select></label><label>Note (optional)<textarea name="note" maxlength="500" rows="2"></textarea></label><button class="primary">${agent?'Approve and create OpsIQ task':'Record action'}</button></form>`:`<p>Status: ${escape(row.status)}</p>`}`)
}
app.addEventListener('click',e=>{
  const b=e.target.closest('button,a')
  if(!b)return
  if(b.hasAttribute('data-menu')){menu=!menu;render()}
  if(b.matches('nav a') && menu){menu=false;render()}
  if(b.hasAttribute('data-new'))newForm()
  if(b.dataset.filter){filter=b.dataset.filter;render()}
  if(b.dataset.detail)details(b.dataset.detail)
})
dialog.addEventListener('click',e=>{if(e.target.closest('[data-close]'))dialog.close()})
dialog.addEventListener('submit',e=>{
  e.preventDefault()
  const values=new FormData(e.target)
  try{
    if(e.target.hasAttribute('data-create')){
      const product=view(), title=String(values.get('title')).trim(), asOf=new Date().toISOString()
      if(!title)throw Error('Enter a name for this record.')
      const data=Object.fromEntries(products[product].fields.map(f=>[f.key,Number(values.get(f.key))]))
      mutate(s=>{
        const id=crypto.randomUUID()
        s.rows.push({id,product,title,data,asOf,status:'Open'})
        s.log.unshift({id,title,product,action:'Record added',at:asOf})
      })
      filter='open'
    }else mutate(s=>recordAction(s,e.target.dataset.action,values.get('action'),String(values.get('note')).trim()))
    dialog.close();render()
  }catch(err){dialog.querySelector('.form-error').textContent=err.message}
})
window.addEventListener('hashchange',()=>{if(dialog.open)dialog.close();menu=false;filter='open';render();window.scrollTo(0,0)})
window.addEventListener('storage',e=>{if(e.key===key){try{state=read();render()}catch{error='Workspace data could not be loaded.';render()}}})
render()
