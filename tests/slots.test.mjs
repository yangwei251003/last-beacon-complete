import test from 'node:test';
import assert from 'node:assert/strict';
import {saveSession,loadSession,clearSession} from '../src/save.js';
test('legacy sandbox and campaign resume independently',()=>{
 const m=new Map();
 globalThis.localStorage={getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};
 const old={state:{sandbox:true,wave:2}};
 m.set('last-beacon-complete:session',JSON.stringify({version:2,data:old}));
 saveSession({state:{sandbox:false,wave:5}});
 assert.deepEqual(loadSession(true),old);
 saveSession({state:{sandbox:true,wave:7}});
 assert.equal(loadSession(true).state.wave,7);
 clearSession(true);
 assert.equal(loadSession(true),null);
 assert.equal(loadSession().state.wave,5);
});
