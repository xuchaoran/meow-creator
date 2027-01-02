// Optional SDK 6 and 7 entry point for Node. JXA and Node share the same review rules.
// Use only a trusted local executable and the previews it generated.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const {createHash, randomUUID} = require('node:crypto')
const {execFileSync} = require('node:child_process')
const {checklist,beginMotion,verifyDelivery} = require('./self-check.js')
const {board,boardParams} = require('./sheet.js')

const usage = 'Usage: node meow.js --exe ABSOLUTE_MEOW_EXECUTABLE COMMAND [ARGS]'
const sha = bytes => createHash('sha256').update(bytes).digest('hex')
const decode = bytes => new TextDecoder('utf-8',{fatal:true}).decode(bytes)
const parse = bytes => JSON.parse(decode(bytes))
const encode = value => JSON.stringify(value,null,2)+'\n'

function check(ok,message) {
  if (!ok) throw Error(message)
}

function regular(file) {
  const stat = fs.lstatSync(file)
  check(stat.isFile(), 'Expected a regular file: '+file)
  return stat
}

function read(file,limit=16777215) {
  const before = regular(file)
  check(before.size <= limit, 'File too large: '+file)
  const fd = fs.openSync(file, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0))
  try {
    const now = fs.fstatSync(fd)
    check(now.isFile() && now.dev===before.dev && now.ino===before.ino && now.size===before.size,
      'Input changed: '+file)
    const data = fs.readFileSync(fd)
    check(data.length===before.size, 'Input changed: '+file)
    return data
  } finally { fs.closeSync(fd) }
}

function requireBuild(identity) {
  check(((identity.version==='1.0.0' && identity.sdk===6 && identity.build===1) ||
         (identity.version==='1.1.0' && identity.sdk===7 && identity.build===2) ||
         (identity.version==='1.1.1' && identity.sdk===7 && identity.build===3)) &&
    identity.petFormat==='1.0' && identity.importRoundTrip===true,
    'Select Meow 1.1.1 Build 3 or 1.1.0 Build 2 with SDK 7 or Meow 1.0.0 Build 1 with SDK 6 and Pet Format 1.0.')
}

function connect(exe) {
  const win = process.platform==='win32'
  check(path.isAbsolute(exe) && (win ? /^[a-z]:[\\/][^:]+[\\/]Meow\.exe$/i.test(exe) :
    process.platform==='darwin' && exe.endsWith('/Contents/MacOS/Meow')), usage)
  regular(exe)
  const root = path.join(path.dirname(exe), win ? '' : '..','Resources')
  const sdk = path.join(root,'creator')
  const invoke = (...args) => {
    const result = execFileSync(exe,['creator',...args],{shell:false,windowsHide:true,
      timeout:1250000,maxBuffer:16777216,stdio:['ignore','pipe','pipe']})
    return parse(result)
  }
  // Verify the installed SDK, including the hash of the actual starter.
  const sample = path.join(sdk,'templates','hybrid.json')
  const raw = read(sample,131072)
  const result = invoke('validate',sample)
  requireBuild(result)
  check(result.template==='hybrid' && result.sha256===sha(raw),'Mismatched Creator starter.')
  if (result.sdk===7) {
    for (const key of ['shiba','stoat','knitscarf','bandana','heroscarf']) {
      const companion = parse(read(path.join(sdk,'templates',key+'.json'),131072))
      check(companion.format==='meow.pet' && companion.version==='1.0' &&
        companion.template==='companion' && companion.model===key,'Mismatched companion starter.')
    }
    for (const name of ['companion.js','companion-models.js','companion-motion.js'])
      regular(path.join(root,'web','lib',name))
  }
  return {root,sdk,invoke,selected:result.build+'/'+result.sdk}
}

function readReport(app,dir) {
  check(fs.lstatSync(dir).isDirectory(),'Expected a local report directory.')
  const raw = read(path.join(dir,'report.json'))
  const report = parse(raw)
  requireBuild(report)
  check(report.build+'/'+report.sdk===app.selected,'Audit this pet again with the selected app and SDK.')
  const review = parse(read(path.join(dir,'review.json')))
  const page = read(path.join(dir,'index.html'))
  check(report.passed===true && /^[a-f0-9]{64}$/.test(report.sha256) &&
    review.fileSHA256===report.sha256 && review.reportSHA256===sha(raw) &&
    report.previewSHA256===sha(page),'Failed or mismatched report, review or preview.')
  const manifest = parse(read(path.join(app.sdk,'runtime.json')))
  const runtime = manifest.map(name=>read(path.join(app.root,'web',name)))
  const checks = ['audit.js','controller.js','rig-probe.js','species.js'].map(name=>read(path.join(app.sdk,name)))
  const digest = parts=>sha(parts.map(decode).join('\0'))
  check(digest(runtime)===report.runtimeSHA256 && digest(checks)===report.checksSHA256,
    'The renderer or checks changed. Run a new audit.')
  return {report,review,page,runtime,probe:checks[2]}
}

function writeNew(file,data) {
  fs.writeFileSync(file,data,{flag:'wx',mode:0o600})
}

// Only begin-motion may update an existing file. Serialize transitions and
// discard the staged result if an editor changed the checked static record.
function transition(file,expected) {
  const lock = file+'.lock'
  const temp = file+'.'+randomUUID()+'.tmp'
  writeNew(lock,'')
  try {
    const stat = regular(file)
    check(stat.nlink===1,'Use a separate local checklist file.')
    const initial = read(file)
    const log = parse(initial)
    beginMotion(log,expected)
    writeNew(temp,encode(log))
    try {
      const current = regular(file)
      check(current.nlink===1 && current.ino===stat.ino && current.dev===stat.dev &&
        read(file).equals(initial),'The checklist changed. Reopen it before continuing.')
      fs.renameSync(temp,file)
    } catch (error) {
      fs.unlinkSync(temp)
      throw error
    }
  } finally { fs.unlinkSync(lock) }
}

// Only accept the selected SDK's static HTML and scripts. The single variable
// section must consist of exactly four JSON assignments. No preview code runs
// in Node. Windows wraps each JSON value in JSON.parse with a string literal.
function trustedPage(app,{report,page,runtime,probe}) {
  const layout = decode(read(path.join(app.sdk,'preview.html'))).split('<!--MEOW_RUNTIME-->')
  const html = decode(page)
  const start = layout[0]+'<script>\nconst CatSounds={voices:{}};\n'
  const end = '\n</script>\n'+[...runtime,probe].map(s=>'<script>\n'+decode(s)+'\n</script>\n').join('')+layout[1]
  check(layout.length===2 && html.startsWith(start) && html.endsWith(end),'Unrecognized SDK preview.')
  const lines = html.slice(start.length,-end.length).split('\n')
  check(lines.length===4,'Invalid preview data.')
  const [pets,target] = ['MeowPets','MeowTargetID','MeowReferenceID','MeowStarter'].map((key,i)=>{
    const prefix = 'window.'+key+'=', line = lines[i]
    check(line.startsWith(prefix) && line.endsWith(';') && !/<\/script/i.test(line),'Invalid preview field.')
    const raw = line.slice(prefix.length,-1)
    if (!raw.startsWith('JSON.parse(')) return JSON.parse(raw)
    check(raw.endsWith(')'),'Invalid preview string.')
    const text = JSON.parse(raw.slice(11,-1))
    check(typeof text==='string','Invalid preview JSON.')
    return JSON.parse(text)
  })
  check(pets[0].id===report.id && target==='user-'+report.id &&
    pets[0].format==='meow.pet' && pets[0].version==='1.0','Wrong preview target.')
  return html
}

async function drawBoard(app,args) {
  const params = boardParams(args)
  const output = path.resolve(args[1])
  check(!fs.lstatSync(output,{throwIfNoEntry:false}),'Use a fresh PNG filename.')
  const html = trustedPage(app,readReport(app,args[0]))
  let chromium
  try { chromium = require('playwright').chromium }
  catch { throw Error('Board rendering needs a trusted local Playwright installation and Microsoft Edge.') }
  const {NODE_PATH,NODE_OPTIONS,...env} = process.env
  const cwd = process.cwd()
  let browser
  try {
    process.chdir(os.tmpdir())
    browser = await chromium.launch({headless:true,channel:'msedge',env})
  } finally { process.chdir(cwd) }
  try {
    const page = await browser.newPage({offline:true,serviceWorkers:'block',acceptDownloads:false,
      viewport:{width:1210,height:860},reducedMotion:'reduce'})
    await page.route('**/*',route=>route.abort())
    await page.setContent(html)
    const encoded = await page.evaluate(board,params)
    const bytes = Buffer.from(encoded,'base64')
    check(bytes.subarray(0,8).toString('hex')==='89504e470d0a1a0a','Invalid board output.')
    writeNew(output,bytes)
    return {board:output}
  } finally { await browser.close() }
}

async function main([flag,exe,action,...args]) {
  check(flag==='--exe' && exe && action,usage)
  const app = connect(exe)
  if (action==='board') return drawBoard(app,args)
  if (['list','new','validate','preview','audit','export','review'].includes(action)) {
    return app.invoke(action,...args)
  }
  const verify = action==='verify-delivery'
  check(verify ? args.length===3 && args[1]==='--report' :
    ['checklist','begin-motion'].includes(action) && args.length===1, usage)
  const folder = args[verify?2:0]
  const {report,review} = readReport(app,folder)
  const expected = checklist(report,review,app.selected)
  const record = path.join(folder,'self-check.json')
  if (verify) {
    const pet = read(args[0],131072)
    check(sha(pet)===report.sha256,'Wrong pet for this report.')
    const result = app.invoke('review',...args)
    check(result.id===report.id && result.sha256===report.sha256 &&
      result.review==='Recorded visual approval','Missing SDK review.')
    return verifyDelivery(parse(read(record)),expected)
  }
  if (action==='checklist') writeNew(record,encode(expected))
  else transition(record,expected)
  return {record,status:action==='checklist'?'pending':'motion-pending'}
}

if (require.main===module) {
  main(process.argv.slice(2)).then(result=>process.stdout.write(encode(result))).catch(error=>{
    console.error(error.stderr?.toString().trim() || error.message)
    process.exitCode = 1
  })
}
module.exports = {main,transition,read,requireBuild,trustedPage}
