const assert = require('node:assert/strict');
const T = require('../tools/third-door/core.js');
let checked = 0;
for (const name of T.names) {
  const answers = new Set();
  for (const pack of T.letters) {
    const rows = T.solve(name, pack);
    assert.equal(rows.length, 1);
    assert(T.validOrder(rows[0]));
    assert(T.assess(name, pack, rows[0]).every(x => x.pass));
    assert.equal(T.slips(name, pack).length, 5);
    answers.add(rows[0][2]);
    const code = T.encode(name, pack, rows[0]);
    assert.deepEqual(T.decode(code), {caseName:name, pack, row:rows[0]});
    checked++;
  }
  assert.equal(answers.size, 6);
}
assert.equal(T.decode('TD1-Bell-A-111111'), null);
assert.equal(T.parseInvite('#case=Unknown&pack=A'), null);
console.log(checked + ' packs verified.');
