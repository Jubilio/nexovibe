const { test } = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const fs = require('node:fs');

function setup(id) {
  const source = fs.readFileSync('src/lib/analytics.ts','utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022}
  }).outputText;
  const api = {}, window = {};
  new Function('exports','window','process',compiled)(api, window, {env:{NEXT_PUBLIC_GA_MEASUREMENT_ID:id}});
  return {api,window};
}
test('only consented leads enter the GA queue, even before the script loads',()=>{
  const {api, window} = setup('G-TEST123');
  const send = () => api.trackEvent('generate_lead',{service:'convites'});
  send();
  assert.equal(window.dataLayer,undefined);
  api.setMeasurementConsent(true);
  api.setMeasurementConsent(true);
  send();
  api.setMeasurementConsent(false);
  send();
  assert.deepEqual(window.dataLayer.map(args=>args[0]),['js','config','event']);
  assert.equal(window.dataLayer[2][1],'generate_lead');
});
test('missing measurement ID disables measurement',()=>{
  const {api, window} = setup('');
  api.setMeasurementConsent(true);
  api.trackEvent('generate_lead');
  assert.equal(window.dataLayer,undefined);
});
