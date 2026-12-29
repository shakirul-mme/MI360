'use strict';
const fs = require('fs');
const vm = require('vm');
const path = require('path');

class FakeElement {
  constructor(id='') {
    this.id=id; this.children=[]; this.dataset={}; this.listeners={};
    this.classList={toggle(){},add(){},remove(){}};
    this.hidden=false; this.value=''; this.textContent=''; this._innerHTML='';
  }
  set innerHTML(v){this._innerHTML=String(v);}
  get innerHTML(){return this._innerHTML;}
  addEventListener(type,fn){(this.listeners[type] ||= []).push(fn);}
  replaceChildren(...items){this.children=[...items];}
  append(item){this.children.push(item);}
  querySelectorAll(){return [];}
  closest(){return new FakeElement('closest');}
  setAttribute(){}
}
const ids=['chSoftwareGrid','chCategoryGrid','chMethodFamilyGrid','chMethodRows','chLearningGrid','chResultCount','chEmpty','chActiveFilter','chSearch','chAccessFilters','chClearFilters'];
const elements=Object.fromEntries(ids.map(id=>[id,new FakeElement(id)]));
const document={
  getElementById:id=>elements[id]||null,
  querySelector:sel=>elements[sel.replace(/^#/,'')]||new FakeElement(sel),
  querySelectorAll:()=>[],
  createElement:()=>new FakeElement(),
  documentElement:{lang:'en'},
  body:{classList:{toggle(){}}}
};
const window={addEventListener(){}};
const context={window,document,console,Array,String,Object,JSON,RegExp,Set,Map};
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../js/computational-data.js'),'utf8'),context,{filename:'computational-data.js'});
const registry=window.MI360_COMPUTATIONAL_REGISTRY;
if(!registry) throw new Error('Computational registry did not load');
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../js/computational-hub.js'),'utf8'),context,{filename:'computational-hub.js'});
const softwareHTML=elements.chSoftwareGrid.innerHTML;
const categoryCount=elements.chCategoryGrid.children.length;
const methodCount=(elements.chMethodFamilyGrid.innerHTML.match(/class="ch-method-family-card"/g)||[]).length;
const softwareCount=(softwareHTML.match(/class="ch-software-card"/g)||[]).length;
const resultCount=Number(elements.chResultCount.textContent);
const checks={registryLoaded:!!registry,softwareCount:softwareCount===registry.software.length&&softwareCount===63,resultCount:resultCount===63,categoryControls:categoryCount===11,methodFamilyTiles:methodCount===8};
for(const [name,ok] of Object.entries(checks)) console.log(`${ok?'PASS':'FAIL'} | ${name}`);
console.log(`Rendered ${softwareCount} software cards, ${categoryCount} category controls, ${methodCount} method-family tiles.`);
if(Object.values(checks).some(v=>!v)) process.exit(1);
