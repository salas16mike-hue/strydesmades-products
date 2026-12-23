import {test} from 'node:test'
import assert from 'node:assert/strict'
import {products,inspect,initialState,ranked,eligible,recordAction} from '../src/core.mjs'
const now=new Date('2026-12-22T12:00:00Z')
test('overview counts every open record once across the six products',()=>{
  const s=initialState(now), list=ranked(s,now)
  assert.equal(Object.keys(products).length,6)
  assert.deepEqual([0,1,2].map(t=>list.filter(x=>x.tier===t).length),[4,4,3])
})
test('commercial, forecast, procurement and account calculations use entered evidence',()=>{
  const s=initialState(now)
  for(const [index,expected] of [[0,'$26,800'],[3,'$34,650'],[5,'96 units'],[7,'-$15,000'],[9,'4']]){
    assert.equal(inspect(s.rows[index],now).metric,expected)
  }
})
test('follow-up resets age, then winning the quote closes it with history',()=>{
  const s=initialState(now)
  recordAction(s,'sample-0','Log follow-up','Called buyer',now)
  assert.equal(inspect(s.rows[0],now).tier,2)
  assert.equal(inspect(s.rows[0],new Date(+now+14*86400000)).tier,0)
  recordAction(s,'sample-0','Mark won','PO received',now)
  assert.ok(!ranked(s,now).some(x=>x.row.id==='sample-0'))
  assert.equal(s.log[0].note,'PO received')
})
test('approving a handoff creates a linked task once and it can be resolved',()=>{
  const s=initialState(now), id=eligible(s,now)[0].row.id
  recordAction(s,id,'Approve handoff','Verify with sales',now)
  const task=s.rows.at(-1)
  assert.equal(task.source,id)
  assert.equal(task.product,'ops')
  assert.throws(()=>recordAction(s,id,'Approve handoff','',now))
  recordAction(s,task.id,'Resolve exception','Confirmed',now)
  assert.equal(task.status,'Resolved')
})
test('each product accepts only its own actions and closed reviews cannot be repeated',()=>{
  const s=initialState(now)
  for(const row of s.rows.filter(r=>r.product!=='pipeline')){
    assert.throws(()=>recordAction(s,row.id,'Mark won','',now))
    const [action]=products[row.product].actions
    recordAction(s,row.id,action,'',now)
    assert.throws(()=>recordAction(s,row.id,action,'',now))
  }
})
