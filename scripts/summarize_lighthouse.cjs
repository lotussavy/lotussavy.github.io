#!/usr/bin/env node
const fs=require('node:fs'),path=require('node:path');
const folder=process.env.SITE_AUDIT_OUT||'browser-audit';
const runs=[
 ['Homepage mobile','lighthouse-home-mobile.json'],
 ['Blog desktop','lighthouse-blog-desktop.json'],
 ['Optimization start mobile','lighthouse-optimization-start-mobile.json'],
 ['Optimization OPT-004 mobile','lighthouse-optimization-lesson-mobile.json'],
 ['Optimization OPT-005 mobile','lighthouse-optimization-domains-mobile.json'],
 ['Optimization OPT-006 mobile','lighthouse-optimization-lp-mobile.json'],
 ['Optimization OPT-007 mobile','lighthouse-optimization-integrality-mobile.json'],
 ['Optimization OPT-008 mobile','lighthouse-optimization-validation-mobile.json'],
 ['Optimization OPT-009 mobile','lighthouse-optimization-enumeration-mobile.json'],
 ['Optimization OPT-010 mobile','lighthouse-optimization-relaxation-mobile.json'],
 ['Optimization OPT-011 mobile','lighthouse-optimization-branch-and-bound-mobile.json'],
 ['Optimization OPT-012 mobile','lighthouse-optimization-branch-and-cut-mobile.json'],
 ['Optimization OPT-013 mobile','lighthouse-optimization-heuristics-mobile.json'],
 ['Optimization OPT-014 mobile','lighthouse-optimization-solver-logs-mobile.json']
];
const table=['\n### Lighthouse lab baseline\n','| Page | Performance | Accessibility | SEO | LCP | CLS | TBT |','|---|---:|---:|---:|---:|---:|---:|'];
for(const [name,file] of runs){
 const p=path.join(folder,file);
 if(!fs.existsSync(p))throw Error('Missing Lighthouse report: '+p);
 const r=JSON.parse(fs.readFileSync(p,'utf8'));
 const score=x=>Math.round(100*(r.categories?.[x]?.score??0));
 const metric=x=>r.audits?.[x]?.displayValue??'N/A';
 table.push('| '+name+' | '+score('performance')+' | '+score('accessibility')+' | '+score('seo')+
   ' | '+metric('largest-contentful-paint')+' | '+metric('cumulative-layout-shift')+
   ' | '+metric('total-blocking-time')+' |');
}
table.push('\n_Lighthouse measures simulated/lab performance against a local CI build, not field-user Core Web Vitals or INP._\n');
const summary=table.join('\n');
console.log(summary);
if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,summary);
