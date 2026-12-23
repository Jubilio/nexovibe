const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const ts=require('typescript');
const React=require('react');
const {renderToStaticMarkup}=require('react-dom/server');

// Inject test-only data without writing client examples to the production catalog.
function render(testimonials) {
  const source=fs.readFileSync('src/components/sections/ProofSection.tsx','utf8');
  const code=ts.transpileModule(source,{fileName:'ProofSection.tsx',compilerOptions:{
    jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022
  }}).outputText;
  const api={};
  const load=name=>{
    if(name==='@/lib/proof')return {testimonials,clientResults:[]};
    if(name==='@/components/ui/JsonLd')return {default:({data})=>JSON.stringify(data)};
    return require(name);
  };
  new Function('require','exports',code)(load,api);
  return renderToStaticMarkup(React.createElement(api.default));
}
test('no quotes, ratings or review metadata without authorised entries',()=>{
  const html=render([]);
  assert.match(html,/mailto:nexovibecontact/);
  assert.doesNotMatch(html,/blockquote|reviewBody|aggregateRating/);
});
test('quotes show attribution and source, ratings only when supplied',()=>{
  const item={quote:'Test fixture',author:'Test author',role:'Test role',source:'https://example.org/review',date:'2026-01-01'};
  const html=render([item]);
  for(const value of Object.values(item))assert.ok(html.includes(value));
  assert.match(html,/blockquote/);
  assert.doesNotMatch(html,/aggregateRating/);
  assert.match(render([{...item,rating:4}]),/aggregateRating/);
});
