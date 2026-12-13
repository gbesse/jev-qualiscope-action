import test from 'node:test';
import assert from 'node:assert/strict';
import { alignIndicatorSeries } from '../src/index.mjs';
test('matching finite inputs cannot emit an infinite indicator difference',()=>{
 const row=value=>({year:2026,value,facility:'a',scope:'whole',indicator:'x'});
 assert.throws(()=>alignIndicatorSeries([row(-1e308)],[row(1e308)]));
 assert.equal(alignIndicatorSeries([row(-3)],[row(5)]).matched[0].delta,8);
});
