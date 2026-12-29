/* Standalone structural QA for MI 360 Research Arena route data.
   Run from the MI-360-Website directory: node tools/validate-research-arena.js */
'use strict';
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const files = [
  'data/research-arena-data.js',
  'js/research-arena-journey-data.js',
  'js/research-arena-niche-guides-batch2.js',
  'js/research-arena-batch1-routes.js',
  'js/research-arena-batch2-routes.js',
  'js/research-arena-adaptive-batch2.js',
  'js/research-arena-niche-recommendations.js',
  'js/research-arena-pilot-batch3b.js',
  'js/research-arena-niche-mapping-batch3c.js'
];
const context = { window: {} };
vm.createContext(context);
for (const file of files) vm.runInContext(fs.readFileSync(path.resolve(file), 'utf8'), context, { filename: file });
const issues = [];
let total = 0;
const nested = (value, route, field) => {
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) return value.forEach((item, index) => nested(item, route, `${field}[${index}]`));
  for (const [key, child] of Object.entries(value)) {
    if ((key === 'en' || key === 'bn') && child && typeof child === 'object') issues.push(`${route}.guide.${field}.${key} is nested`);
    nested(child, route, `${field}.${key}`);
  }
};
const toText = (value, language = 'en') => {
  if (value == null) return '';
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  if (Array.isArray(value)) return value.map(item => toText(item, language)).filter(Boolean).join('; ');
  if (typeof value === 'object') {
    const selected = value[language] ?? value.en ?? value.bn ?? value.text ?? value.label ?? value.title ?? value.name ?? value.description ?? value.value ?? value.content;
    return selected == null || selected === value ? '' : toText(selected, language);
  }
  return '';
};
const allRoutes = {
  ...(context.window.MI360_RA_BATCH1?.routes || {}),
  ...(context.window.MI360_RA_BATCH2?.routes || {}),
  ...(context.window.MI360_RA_BATCH3?.routes || {})
};
for (const [id, route] of Object.entries(allRoutes)) {
  total++;
  for (const stage of ['focus', 'where', 'question', 'activity', 'outcome']) {
    const options = route[stage] || [];
    const substantive = options.filter(option => option[0] !== 'none-of-these').length;
    if (substantive < 6 || options.at(-1)?.[0] !== 'none-of-these') issues.push(`${id}.${stage}: expected >=6 options and final None`);
  }
  const guide = route.guide || {};
  for (const field of ['bridge', 'foundation', 'questions', 'methods', 'tools', 'variables', 'starter', 'keywords']) {
    if (!guide[field] || (Array.isArray(guide[field]) && !guide[field].length)) issues.push(`${id}.guide.${field}: missing`);
  }
  nested(guide, id, '');
  for (const [field, value] of Object.entries(guide)) {
    if (toText(value).includes('[object Object]') || toText(value, 'bn').includes('[object Object]')) issues.push(`${id}.guide.${field}: object coercion leak`);
  }
}
const nicheMap = context.window.MI360_RA_NICHE_MAPPING_BATCH3C?.routes || {};
const modeCounts = Object.values(nicheMap).reduce((acc, route) => {
  acc[route.mode] = (acc[route.mode] || 0) + 1;
  return acc;
}, {});
console.log(`Routes checked: ${total}`);
console.log(`Interests with Batch 3C niche mapping: ${Object.keys(nicheMap).length}`);
console.log(`Mapping modes: ${JSON.stringify(modeCounts)}`);
console.log(`Unmapped interests: ${total - Object.keys(nicheMap).length}`);
if (issues.length) {
  console.error(`FAILED (${issues.length} issue(s))`);
  for (const issue of issues) console.error(` - ${issue}`);
  process.exit(1);
}
console.log('PASS: route stages, final None option, guide completeness, bilingual nesting and object-coercion checks.');
