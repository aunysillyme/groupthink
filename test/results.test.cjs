const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

function result() {
  const html = fs.readFileSync(require.resolve('../index.html'), 'utf8');
  const source = html.slice(html.indexOf('function killersOf('), html.indexOf('/* ---------- Izzy ---------- */'));
  const copy = {};
  const sheet = { querySelectorAll: () => [] };
  const S = {
    q: 'What next?', people: ['Ann','Jo'], signed: {}, reopened: {}, opts: ['Walk','Run'], optBy: {},
    votes: { Ann: {Walk:{v:'great'},Run:{v:'fine'}}, Jo: {Walk:{v:'fine'},Run:{v:'great'}} }
  };
  const sandbox = {
    S, DOT:' ', HUES:['red','blue'], esc: String, setIzzy() {}, syncScene() {},
    $: id => ({ copy, resSheet: sheet })[id],
    navigator: { clipboard: { async writeText(text) { copy.text = text; } } },
  };
  vm.runInNewContext(source, sandbox);
  return {
    S, sheet,
    render() { sandbox.drawResults(); },
    async exportText() { sandbox.drawResults(); await copy.onclick(); return copy.text; }
  };
}

test('an unsigned or partially signed proposal is not exported as decided', async () => {
  const r = result();
  assert.match(await r.exportText(), /Proposed: Walk/);
  r.S.signed.Ann = true;
  assert.match(await r.exportText(), /Proposed: Walk[\s\S]*Signed: Ann/);
  r.S.signed.Jo = true;
  assert.match(await r.exportText(), /Decided: Walk[\s\S]*Signed: Ann, Jo/);
  r.S.signed.Jo = false;
  assert.doesNotMatch(await r.exportText(), /Decided:/);
});

test('a tie does not claim the other option was worse', () => {
  const r = result();
  r.render();
  assert.doesNotMatch(r.sheet.innerHTML, /Every surviving alternative had someone worse off/);
});

test('multiple possible flexes still ask one question, without claiming uniqueness', () => {
  const r = result();
  r.S.votes.Ann.Run = {v:'cant',why:'late'};
  r.S.votes.Jo.Walk = {v:'cant',why:'rain'};
  r.render();
  assert.doesNotMatch(r.sheet.innerHTML, /only option blocked|exactly one small way out/);
  assert.equal((r.sheet.innerHTML.match(/id="flexYes"/g) || []).length, 1);
});
