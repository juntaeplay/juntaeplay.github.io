// Execute na raiz com node testes/reconexao61.cjs. Nenhuma chamada externa.
const assert = require('node:assert/strict');
const vm = require('node:vm');
const src = require('node:fs').readFileSync('js/online/online.js','utf8');
const pollCode = src.slice(src.indexOf('async function poll()'),src.indexOf('async function enterRoom('));
const response = () => ({
 revision: 4, serverTime: 10000, host:'A', members:[{id:'A'}],
 state:{phase:'play',players:[{id:'A'}],lastAction:5},
 actions:[{id:7},{id:6},{id:6},{id:4}]
});
async function test(){
 let calls=0, now=10000, next, saved;
 const applied=[];
 const ctx={
  Date:{now:()=>now},navigator:{onLine:false},polling:false,roomOpen:true,
  roomId:'A',demo:null,session61:1,backoff60:0,failures60:0,ms60:null,
  reconnecting:false,queued43:false,snapshot:response(),sending:false,offset:0,
  rpc:async()=>{calls++;return next()},myIcon:()=>0,host:()=>true,
  presence60(){},toast(){},render(){},$:()=>null,body:{insertAdjacentHTML(){}},
  clone:structuredClone,timeouts:()=>false,process:(s,m,a)=>applied.push(a.id),
  updateState:async s=>{saved=s}
 };
 vm.runInNewContext(pollCode,ctx);
 await ctx.poll();assert.equal(calls,0);
 ctx.navigator.onLine=true;
 next=()=>{throw Error('offline')};
 for(const delay of [1000,2000,4000,8000,8000]){
  await ctx.poll();assert.equal(ctx.backoff60-now,delay);
  const count=calls;now+=delay-1;await ctx.poll();assert.equal(calls,count);now++;
 }
 let release;
 next=()=>new Promise(resolve=>{release=resolve});
 const pending=ctx.poll();await ctx.poll();assert.equal(calls,6);
 // A pessoa saiu e entrou novamente com o mesmo código.
 ctx.session61++;release(response());await pending;
 assert.deepEqual(applied,[],'Resposta de uma sessão anterior');
 next=response;await ctx.poll();
 assert.deepEqual(applied,[6,7]);assert.equal(saved.lastAction,7);
 assert.equal(ctx.reconnecting,false);assert.equal(ctx.failures60,0);
 assert.equal(ctx.backoff60,0);
 console.log('Reconexão, espera progressiva, reentrada e ações duplicadas OK');
}
test().catch(e=>{console.error(e);process.exitCode=1});
