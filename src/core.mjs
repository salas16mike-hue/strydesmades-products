const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 })
export const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
const field = (key, label, max = 100000000) => ({ key, label, max })
export const products = {
  pipeline: {
    name: 'PipelineIQ', category: 'Commercial', icon: 'trend', color: 'blue',
    purpose: 'Prioritize open quotes and record follow-up outcomes.', noun: 'quote',
    title: 'Account / quote', fields: [field('value', 'Quote value ($)'), field('margin', 'Gross margin (%)', 100), field('age', 'Days since last contact at entry', 3650)],
    actions: ['Log follow-up', 'Mark won', 'Mark lost']
  },
  executive: {
    name: 'Strydes EI', category: 'Executive', icon: 'chart', color: 'violet',
    purpose: 'Model the gross profit at stake in a sales forecast.', noun: 'scenario',
    title: 'Scenario name', fields: [field('value', 'Forecast sales ($)'), field('margin', 'Gross margin (%)', 100), field('confidence', 'Estimated close rate (%)', 100)],
    actions: ['Record review']
  },
  supply: {
    name: 'SupplyIQ', category: 'Procurement', icon: 'cube', color: 'teal',
    purpose: 'Compare stock on hand with demand through supplier lead time.', noun: 'stock item',
    title: 'Item / supplier', fields: [field('stock', 'Units on hand'), field('daily', 'Daily demand (units)'), field('lead', 'Lead time (days)', 3650)],
    actions: ['Log replenishment review']
  },
  customer: {
    name: 'CustomerIQ', category: 'Accounts', icon: 'users', color: 'amber',
    purpose: 'Spot changes in account spend and plan a check-in.', noun: 'account',
    title: 'Account name', fields: [field('previous', 'Previous period spend ($)'), field('current', 'Current period spend ($)')],
    actions: ['Log account review']
  },
  ops: {
    name: 'OpsIQ', category: 'Operations', icon: 'layers', color: 'coral',
    purpose: 'Track open exceptions, deadlines and the work they block.', noun: 'exception',
    title: 'Exception / task', fields: [field('blocked', 'Affected orders'), field('overdue', 'Days overdue at entry', 3650)],
    actions: ['Resolve exception']
  },
  agents: {
    name: 'Strydes Agents', category: 'Automation', icon: 'agent', color: 'indigo',
    purpose: 'Approve an internal handoff and create a linked OpsIQ task.', noun: 'handoff'
  }
}
export const levels = ['Review now', 'Plan next', 'Monitor']
export function inspect(row, now = new Date()) {
  const d = row.data
  const days = Math.max(0, Math.floor((now - new Date(row.asOf)) / 86400000))
  switch (row.product) {
    case 'pipeline': {
      const age = days + d.age
      return { tier: age >= 14 ? 0 : age >= 7 ? 1 : 2, weight: d.value * d.margin / 100, metric: money(d.value), label: 'Quoted value', why: age + ' days since last contact. ' + money(d.value * d.margin / 100) + ' gross profit if won.' }
    }
    case 'executive': {
      const profit = d.value * d.margin * d.confidence / 10000
      return { tier: d.confidence < 40 ? 0 : d.confidence < 70 ? 1 : 2, weight: profit, metric: money(profit), label: 'Weighted gross profit', why: money(d.value) + ' in forecast sales × ' + d.margin + '% margin × ' + d.confidence + '% estimated close rate.' }
    }
    case 'supply': {
      const gap = Math.max(0, Math.ceil(d.daily * d.lead - d.stock))
      return { tier: gap > 0 ? 0 : d.stock <= d.daily * (d.lead + 3) && d.daily > 0 ? 1 : 2, weight: gap, metric: number.format(gap) + ' units', label: 'Lead-time shortfall', why: number.format(d.stock) + ' on hand against ' + number.format(d.daily * d.lead) + ' units of demand over ' + d.lead + ' days.' }
    }
    case 'customer': {
      const delta = d.current - d.previous
      return { tier: d.previous && delta <= -d.previous * 0.2 ? 0 : delta < 0 ? 1 : 2, weight: -delta, metric: (delta > 0 ? '+' : '') + money(delta), label: 'Spend change', why: 'Spend moved from ' + money(d.previous) + ' to ' + money(d.current) + ' across the two periods.' }
    }
    case 'ops': {
      const late = d.overdue + days
      return { tier: late >= 3 || d.blocked >= 5 ? 0 : late || d.blocked ? 1 : 2, weight: d.blocked, metric: String(d.blocked), label: 'Affected orders', why: d.blocked + ' affected orders. ' + late + ' days overdue.' }
    }
    default: throw Error('Unknown product')
  }
}
const sample = [
  ['pipeline', 'Atlas Industrial · RFQ 1048', {value:26800, margin:32, age:18}],
  ['pipeline', 'Horizon Tool · RFQ 1053', {value:14200, margin:27, age:9}],
  ['pipeline', 'Whitman Supply · RFQ 1061', {value:8400, margin:34, age:3}],
  ['executive', 'Q1 service expansion', {value:180000,margin:35,confidence:55}],
  ['executive', 'MRO contract renewal', {value:92000,margin:30,confidence:80}],
  ['supply', '6205 bearings · North warehouse', {stock:160,daily:32,lead:8}],
  ['supply', 'M12 hex bolts · East warehouse', {stock:2500,daily:100,lead:10}],
  ['customer', 'Meridian Fabrication', {previous:52000,current:37000}],
  ['customer', 'Northline Electric', {previous:24000,current:22500}],
  ['ops', 'Expedite PO 4812', {blocked:4,overdue:3}],
  ['ops', 'Confirm dock appointment', {blocked:2,overdue:1}]
]
export function initialState(now = new Date()) {
  return {version:1, rows:sample.map(([product,title,data],i)=>({id:'sample-'+i,product,title,data:{...data},asOf:now.toISOString(),status:'Open',sample:true})), log:[], handoffs:[]}
}
export function ranked(state, now = new Date()) {
  return state.rows.filter(r=>r.status==='Open').map(row=>({row,...inspect(row,now)})).sort((a,b)=>a.tier-b.tier || (a.row.product===b.row.product ? b.weight-a.weight : Object.keys(products).indexOf(a.row.product)-Object.keys(products).indexOf(b.row.product)) || a.row.title.localeCompare(b.row.title))
}
export function eligible(state, now = new Date()) {
  return ranked(state,now).filter(x=>x.tier===0 && x.row.product!=='ops' && !state.handoffs.includes(x.row.id))
}
export function recordAction(state, id, action, note, now = new Date()) {
  const row = state.rows.find(x=>x.id===id)
  if (!row || row.status!=='Open') throw Error('This record has already changed.')
  if (action==='Approve handoff') {
    if (!eligible(state,now).some(x=>x.row.id===id)) throw Error('This handoff is no longer pending.')
    const taskId = crypto.randomUUID()
    state.rows.push({id:taskId,product:'ops',title:'Review: '+row.title,data:{blocked:0,overdue:0},source:id,status:'Open',sample:!!row.sample,asOf:now.toISOString()})
    state.handoffs.push(id)
    state.log.unshift({id:taskId,title:row.title,product:'agents',action,note,at:now.toISOString()})
    return
  }
  if (!products[row.product].actions.includes(action)) throw Error('Unsupported action.')
  if (action==='Log follow-up') { row.data.age=0; row.asOf=now.toISOString() }
  else row.status=({'Mark won':'Won','Mark lost':'Lost','Resolve exception':'Resolved'})[action] || 'Reviewed'
  state.log.unshift({id,title:row.title,product:row.product,action,note,at:now.toISOString()})
}
