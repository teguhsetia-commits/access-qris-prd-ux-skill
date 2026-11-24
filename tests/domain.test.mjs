import test from 'node:test';
import assert from 'node:assert/strict';
import {createOrder,statusOf,qrStatus,qrIdentity,transition,parseState,validateSearch,WINDOW_MS,QR_WINDOW_MS} from '../dist/domain.mjs';
const now=1800000000000;
const make=()=>createOrder('jayabaya',now,{nonce:'TEST1234'});
test('opening QR again keeps the original absolute deadline and identity',()=>{
 const order=make(),copy=parseState(JSON.stringify({version:1,orders:[order]})).orders[0];
 assert.equal(copy.deadline,now+WINDOW_MS);assert.equal(copy.id,order.id);
 assert.equal(statusOf(copy,now+WINDOW_MS-1),'pending');assert.equal(statusOf(copy,now+WINDOW_MS),'expired');
});
test('expired order cannot be paid or cancelled',()=>{
 const order=make();assert.deepEqual(transition(order,'PAY',order.deadline),order);assert.deepEqual(transition(order,'CANCEL',order.deadline),order);
});
test('verification prevents duplicate payments and expiry after debit',()=>{
 const order=transition(make(),'PAY',now+1000);
 assert.equal(statusOf(order,now+WINDOW_MS*2),'verifying');
 assert.deepEqual(transition(order,'PAY',now+2000),order);
 assert.deepEqual(transition(order,'CANCEL',now+2000),order);
 assert.equal(transition(order,'CHECK',now+3000).status,'paid');
});
test('temporary check failure preserves uncertain outcome and supports retry',()=>{
 let order={...transition(make(),'PAY',now),failNext:true};
 order=transition(order,'CHECK',now+1);assert.equal(order.status,'verifying');assert.equal(order.checks,0);assert.equal(order.failNext,false);
 order=transition(order,'CHECK',now+2);assert.equal(order.status,'paid');
});
test('delayed scenario has bounded progress and paid cannot revert',()=>{
 let order={...transition(make(),'PAY',now),delayed:true};
 order=transition(order,'CHECK',now+1);assert.equal(order.status,'verifying');
 order=transition(order,'CHECK',now+2);assert.equal(order.status,'verifying');
 order=transition(order,'CHECK',now+3);assert.equal(order.status,'paid');
 assert.deepEqual(transition(order,'PAY',now+4),order);assert.deepEqual(transition(order,'CHECK',now+5),order);
});
test('cancelled order cannot accept payment',()=>{const order=transition(make(),'CANCEL',now+1);assert.equal(order.status,'cancelled');assert.deepEqual(transition(order,'PAY',now+2),order);});
test('storage rejects malformed data, unknown trips, duplicate identity and over-limit orders',()=>{
 for(const state of [{}, {version:1,orders:[{...make(),tripId:'missing'}]}, {version:1,orders:[make(),make()]}, {version:1,orders:Array(11).fill(make())}])assert.throws(()=>parseState(JSON.stringify(state)));
 assert.deepEqual(parseState('{"version":1,"orders":[]}'),{version:2,orders:[]});
});
test('QR can expire while the same order remains active and cannot accept payment',()=>{
 const o=make(),later=now+QR_WINDOW_MS;
 assert.equal(qrStatus(o,later),'expired');assert.equal(statusOf(o,later),'pending');
 assert.deepEqual(transition(o,'PAY',later),o);
});
test('reopening preserves QR identity, both deadlines, and version',()=>{
 const o=make(),restored=parseState(JSON.stringify({version:2,orders:[o]})).orders[0];
 assert.equal(qrIdentity(restored),qrIdentity(o));assert.equal(restored.qrDeadline,o.qrDeadline);assert.equal(restored.deadline,o.deadline);
});
test('renewal changes only QR identity and expiry, never the order deadline',()=>{
 const o=make(),renewed=transition(o,'RENEW_QR',now+QR_WINDOW_MS+1000);
 assert.equal(renewed.id,o.id);assert.equal(renewed.deadline,o.deadline);assert.equal(renewed.qrVersion,2);
 assert.notEqual(qrIdentity(renewed),qrIdentity(o));assert.equal(renewed.qrDeadline,o.deadline);
 assert.deepEqual(transition(renewed,'RENEW_QR',now+QR_WINDOW_MS+2000),renewed);
 assert.deepEqual(transition(o,'RENEW_QR',o.deadline),o);
});
test('local fixture uses observed automatic seat without overriding intercity choice',()=>{
 assert.equal(createOrder('supas',now,{seat:'9D'}).seat,'6D');
 assert.equal(createOrder('jayabaya',now,{seat:'9D'}).seat,'9D');
});
test('form rejects equal stations, missing date, invalid passenger quantity',()=>{
 assert.deepEqual(validateSearch({from:'SGU',to:'ML',date:'2026-11-28',passengers:'1'}),{});
 const errors=validateSearch({from:'SGU',to:'SGU',date:'',passengers:'99'});assert.ok(errors.to);assert.ok(errors.date);assert.ok(errors.passengers);
 assert.ok(validateSearch({from:'SGU',to:'ML',date:'2026-02-31',passengers:'1'}).date);
});
