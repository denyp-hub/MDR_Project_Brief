'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
test('Project Manager navigation entry is present',()=>{
 assert.match(html, /\["manager","MDR Project Manager\|MDR Project Manager/);
 assert.match(html, /if\(s\[0\]==='manager'\)managerPanel\(p\)/);
});
test('Project Manager UI JavaScript parses without syntax errors',()=>{
 const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
 assert.ok(scripts.length>0,'Expected application script');
 for(const script of scripts) new vm.Script(script[1]);
});
test('Project Manager supports task, milestone, decision, risk, issue and change registers',()=>{
 for(const marker of ['pm.tasks.push','pm.milestones.push','pm.decisions.push','pm.risks.push','pm.issues.push','pm.changes.push']) assert.ok(html.includes(marker),marker);
});
