const assert = require('node:assert/strict')
const look = require('../shared/look')
for (const theme of ['system','light','dark',undefined]) {
 const opts = {theme,style:'glass',accent:'#ff0000'}
 const native = {themeSource:'light'}
 look.applyTheme(native, theme)
 assert.equal(native.themeSource,'dark')
 assert.equal(look.view(opts).theme,'dark')
 assert.equal(look.view(opts).style,'simple')
 assert.equal(look.ground(opts,false),look.ground(opts,true))
}
console.log('Dark appearance passed')
