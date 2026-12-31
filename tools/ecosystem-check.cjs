const fs=require('fs'),cp=require('child_process'),assert=require('assert'),path=require('path')
const pkg=JSON.parse(fs.readFileSync('windows/package.json'))
assert.equal(pkg.productName,'Ecosystem')
assert.equal(pkg.author,'Palash Goswami')
for(const dir of ['mac','linux','windows']){
 const source=fs.readFileSync(dir+'/ui-about.js','utf8')
 assert(source.includes('Palash Goswami')&&!source.includes('inukaasith.com'))
 assert(fs.readFileSync(dir+(dir==='mac'?'/control.html':'/app.html'),'utf8').includes('Ecosystem'))
}
for(const file of ['android/app/src/main/AndroidManifest.xml','android-tv/app/src/main/res/values/strings.xml','ios/TwinDesk/Info.plist','web/index.html'])assert(fs.readFileSync(file,'utf8').includes('Ecosystem'),file)
const tests='qr-pairing pairsync pairlimit ble-pairing-id connection-doctor kvm-link-reconnect inputlane-protocol wired-ice drive-reconnect pair-control-api pairsync-mesh.test web-i18n web-parts web-usbc webrtc-ice chats clipsync clipqueue files-fallback filedrop-mesh fastfile-regressions clipimage clippoll'.split(' ')
for(const t of tests){
 const r=cp.spawnSync(process.execPath,['shared/test/'+t+'.js'],{encoding:'utf8',timeout:30000,env:{...process.env,NODE_PATH:path.resolve('windows/node_modules')}})
 if(r.status!==0) throw new Error(t+' '+r.stderr)
 console.log('PASS '+t)
}
console.log('23 tests passed and 7 client branding checks passed')
