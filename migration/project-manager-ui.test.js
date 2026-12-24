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

test('Project Manager exposes Gantt dates and task dependencies',()=>{
 assert.ok(html.includes('start_date:ts.value'));
 assert.ok(html.includes('dependency_refs:tdep.value'));
 assert.ok(html.includes('gantt-chart'));
});
test('Project Manager includes RACI, document register and approval records',()=>{
 for(const marker of ['pm.responsibility.push','pm.documents.push','pm.approvals.push']) assert.ok(html.includes(marker),marker);
});
test('approval UI clearly states its legal limitation',()=>{
 assert.ok(html.includes('qualified electronic signature'));
 assert.ok(html.includes('qualifizierte elektronische Signatur'));
});

test('Project Manager exposes dependency selector, start dates and Gantt timeline',()=>{
 assert.ok(html.includes('dependency_refs:tdep.value'));
 assert.ok(html.includes('start_date:ts.value'));
 assert.ok(html.includes('gantt-chart'));
});
test('Project Manager includes RACI, document and approval registers',()=>{
 for(const marker of ['pm.responsibility.push','pm.documents.push','pm.approvals.push']) assert.ok(html.includes(marker),marker);
});

test('Language menu is ordered German, English, Romanian, Russian with one globe icon',()=>{
 const header=html.slice(html.indexOf('<header>'),html.indexOf('</header>'));
 assert.match(header,/class="language-icon"/);
 assert.doesNotMatch(header,/class="language-switch"/);
 assert.match(header,/<select id="lang"[^>]*>[\\s\\S]*?<option value="de">DE<\\/option><option value="en">EN<\\/option><option value="ro">RO<\\/option><option value="ru">RU<\\/option>/);
 assert.equal((header.match(/<select id="lang"/g)||[]).length,1);
});
