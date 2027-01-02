// Skill-only evidence log. The wrapper verifies the SDK review before calling verify.
// A complete log cannot establish what a reviewer actually saw.
if (typeof ObjC !== 'undefined') ObjC.import('Foundation')

function requireCheck(ok, detail) {
  if (!ok) throw Error(detail)
}

const clips = {idle:32,walk:16,run:12,sit:32,lieDown:32,sleep:32,wake:42,
  pawLeft:16,pawRight:16,pawBoth:20,purr360:40,spinFall:48,roll:24,stretch:24,meow:28}
const criteria = ['silhouetteIntegrity','volumeIntegration','colourContinuity','nativeStyle']
const fixedPoses = ['idle-11','walk-6','run-5','sit-11','lieDown-18','sleep-1']

function angleChecklist() {
  const check = {decision:'pending'}
  for (const mode of ['flat','lit']) {
    const pair = check[mode] = {occlusion:''}
    for (const side of ['D2','D6']) {
      const views = {}
      // One row per locked pose, from front to rear in steps of 15 degrees.
      for (const pose of fixedPoses) views[pose] = '.'.repeat(13)
      pair[side] = {views, surface:''}
    }
  }
  return check
}

function verifySamples(scan, review) {
  requireCheck(scan && scan.mode === 'flat' && scan.line === 0 && scan.directions === 8 &&
    Array.isArray(scan.coats) && scan.coats.length === review.coats.length, 'Missing colour coverage.')
  const poses = Object.keys(clips).map(k=>k+'-'+(1+Math.floor(clips[k]/3)))
    .concat(['lieDown-18','sleep-1','wake-8','spinFall-43'])
  const complete = row=>Array.isArray(row) && row.length===8 && row.every(Number.isSafeInteger)
  review.coats.forEach(({coat},i)=>{
    const entry = scan.coats[i], message = 'Incomplete colour samples for '+coat
    requireCheck(entry && entry.coat===coat && Array.isArray(entry.samples) &&
      entry.samples.length===poses.length, message)
    const remaining = new Set(poses)
    const inks = Object.keys(entry.samples[0].counts).sort().join()
    for(const s of entry.samples) {
      requireCheck(remaining.delete(s.clip+'-'+s.frame) && complete(s.pixels) &&
        s.pixels.every(v=>v>0) && Object.keys(s.counts).sort().join()===inks, message)
      for(const key of Object.keys(s.counts)) {
        const row = s.counts[key]
        requireCheck(complete(row) && row.every((v,d)=>v>=0 && v<=s.pixels[d]),message)
      }
    }
  })
}

// Match each module with the SDK's own audit counters. Successful import
// alone does not establish that the new paths ran during the audited poses.
function pluginChecklist(plugins) {
  requireCheck(plugins && plugins.api === 1 && Array.isArray(plugins.modules) &&
    plugins.modules.length > 0 && plugins.modules.length <= 24, 'Missing plug-in coverage.')
  const names = new Set()
  return plugins.modules.map(({name,kind,calls}) => {
    requireCheck(typeof name === 'string' && /^[A-Za-z_][A-Za-z0-9_]{0,39}$/.test(name) && !names.has(name) &&
      ['renderer','behavior','effects','paint'].includes(kind) && Number.isSafeInteger(calls) && calls > 0,
      'Invalid or inactive plug-in module.')
    names.add(name)
    return {name, kind, calls, observation:''}
  })
}

function checklist(report, review, selected) {
  const coverage = report.coverage, n = coverage.coats
  const sdk4 = report.version === '1.2.0' && report.build === 16 && report.sdk === 4
  const sdk5 = report.sdk === 5 && (
    (report.version === '1.5.0' && report.build === 19) ||
    (report.version === '1.3.0' && [17,18].includes(report.build)))
  const sdk6 = report.sdk === 6 && report.petFormat === '1.0' && (
    (report.version === '1.0.0' && report.build === 1) ||
    (report.version === '1.5.0' && report.build === 19))
  const sdk7 = report.sdk === 7 && report.petFormat === '1.0' && (
    (report.version === '1.1.1' && report.build === 3) ||
    (report.version === '1.1.0' && report.build === 2))
  const companion = ['shiba','stoat','knitscarf','bandana','heroscarf'].includes(report.template)
  requireCheck(!companion || sdk7, 'Companion profiles need a fresh SDK 7 audit.')
  // The SDK reports the starter key. In Format 1.0 both portable starters
  // have template "portable" in the file. Only "hybrid" uses plug-ins.
  const hybrid = report.template === 'hybrid'
  const portable = report.template === 'portable' || hybrid
  requireCheck(!hybrid || sdk7 || sdk6 || sdk5, 'Hybrid profiles need a fresh SDK 7, 6 or 5 audit.')
  requireCheck(!portable || sdk7 || sdk6 || sdk5 || sdk4, 'Portable profiles need a fresh SDK 7, 6, 5 or 4 audit.')
  const selection = String(report.build) + (sdk7 ? '/7' : sdk6 ? '/6' : '')
  requireCheck(selection === selected, 'The report and selected app must use the same release or test build and SDK.')
  requireCheck(sdk7 || sdk6 || (report.sdk < 6 && report.petFormat === undefined), 'Check the report SDK and pet format.')
  requireCheck(hybrid || report.plugins === undefined, 'Unexpected plug-in measurements.')
  const current = sdk7 || sdk6 || sdk5 || sdk4 || (report.version === '1.1.4' && report.build === 14) ||
    (report.version === '1.1.3' && report.build === 13) ||
    (report.version === '1.1.2' && report.build === 12)
  requireCheck(report.template !== 'longhair' || current, 'Longhair needs a fresh Meow 1.1.4, 1.1.3 or 1.1.2 audit on SDK 3. On SDK 4, use Meow 1.2.0. On SDK 5, use Meow 1.5.0 or 1.3.0.')
  requireCheck(report.sdk === (sdk7 ? 7 : sdk6 ? 6 : sdk5 ? 5 : sdk4 ? 4 : 3) && (current || (report.version === '1.1.1' && report.build === 11) ||
    (report.version === '1.1.0' && [9,10].includes(report.build) && (report.build !== 9 || report.template !== 'longhair'))) && report.mode === 'all-coats' &&
    report.passed === true && report.errors.length === 0 && report.importRoundTrip === true &&
    report.style.status !== 'blocked' && report.species.status !== 'blocked' &&
    report.sha256 === review.fileSHA256 && review.coats.length === n && n > 0,
    'Use the matching successful all-coats export.')
  if (current) verifySamples(report.colourContinuity, review)
  const totals = {actions:15, directions:8, fullFrames:3312*n, loops:56*n,
    turnFrames:192*n, reverseFrames:192*n, variants:480*n, referencePairs:480*n}
  for (const key of Object.keys(totals)) {
    requireCheck(coverage[key] === totals[key], 'Incomplete SDK coverage for ' + key)
  }
  const coats = review.coats.map((entry,i) => {
    for (const name of Object.keys(clips)) {
      requireCheck(report.metrics[name+'-'+i].frames === clips[name]*8, 'Check frame count for '+name)
    }
    const staticReview = {}
    for (const key of criteria) staticReview[key] = {decision:'pending', evidence:''}
    Object.assign(staticReview, {assemblyVisible:'pending', reviewer:'', independentDecision:'pending',
      independentAssemblyVisible:'pending', independentEvidence:''})
    const colourContinuity = {reference:'',resting:'',occlusion:'',transitions:'',decision:'pending'}
    return {coat:entry.coat, staticReview, colourContinuity, angleContinuity:angleChecklist(),
      art:'pending', artEvidence:'', openIssues:[]}
  })
  const result = {fileSHA256:review.fileSHA256, reportSHA256:review.reportSHA256, coats}
  // These observations are shared by all coats. The per-coat checks still apply.
  if (portable) result.portableReview = {skeleton:'', geometry:'', animation:'', effects:'', sounds:''}
  if (hybrid) result.pluginReview = pluginChecklist(report.plugins)
  if (companion) {
    const checks = report.species.checks || []
    const required = ['model', 'palettes']
    if (report.template === 'stoat') required.push('audio')
    if (['knitscarf', 'bandana', 'heroscarf'].includes(report.template)) required.push('cloth')
    requireCheck(report.species.rule === report.template &&
      required.every(id=>checks.some(c=>c.id===id && c.pass===true)), 'Incomplete companion model checks.')
    result.companionReview = {surface:'',transitions:'',voice:''}
  }
  return result
}

function motionChecklist() {
  const sequences = {}
  function sequence(name, directions, count) {
    const rows = () => Array(directions).fill('.'.repeat(count))
    sequences[name] = {lit:rows(), flat:rows(), observation:'', colourObservation:''}
  }
  for (const name of Object.keys(clips)) sequence(name, 8, clips[name])
  sequence('turn', 1, 96)
  sequence('reverse', 1, 96)
  for (const name of ['turn','reverse']) sequences[name].angleObservation = {flat:'',lit:''}
  return {motion:'pending', motionEvidence:'', motionAssemblyVisible:'pending',
    frames:'pending', sequences, overall:'pending'}
}

function evidence(value, label) {
  requireCheck(typeof value === 'string' && value.trim() &&
    !/^(pending|pass(ed)?|fail(ed)?|rejected|approved|ok|yes|no|none|tbd|unknown|uncertain|n\/a|todo|-)$/i.test(value.trim()),
    'Missing observation for '+label)
}

function verifyColours(row, final) {
  const c = row.colourContinuity, id = row.coat
  requireCheck(c && (c.decision==='pass' || (!final && c.decision==='pending')),
    'Colour continuity failed or incomplete for '+id)
  const fields = final ? ['reference','resting','occlusion','transitions'] : ['reference','resting']
  const seen = new Set()
  for (const key of fields) {
    evidence(c[key],id+' colour '+key)
    seen.add(c[key].trim().toLowerCase())
  }
  requireCheck(seen.size===fields.length,'Record separate colour observations for '+id)
}

function verifyAngles(row) {
  const a = row.angleContinuity, id = row.coat
  requireCheck(a && a.decision==='pass','Angle continuity failed or incomplete for '+id)
  const notes = new Set()
  for (const mode of ['flat','lit']) {
    const pair = a[mode], label = id+' angles '+mode
    requireCheck(pair, 'Missing '+label)
    for (const side of ['D2','D6']) {
      const arc = pair[side], key = label+' '+side
      requireCheck(arc && arc.views && Object.keys(arc.views).length===fixedPoses.length, 'Missing views for '+key)
      for (const pose of fixedPoses) {
        const marks = arc.views[pose], where = key+' '+pose
        requireCheck(typeof marks === 'string' && marks.length===13, 'Wrong angle count for '+where)
        const gap = marks.search(/[^+]/)
        requireCheck(gap===-1, 'Incomplete '+where+' at '+(side==='D2'?15:-15)*gap+' degrees')
      }
      evidence(arc.surface,key+' visible surface')
      notes.add(arc.surface.trim().toLowerCase())
    }
    evidence(pair.occlusion,label+' occlusion')
    notes.add(pair.occlusion.trim().toLowerCase())
  }
  requireCheck(notes.size===6,'Record separate angle observations for each side, mode and occlusion for '+id)
}

function verifyArt(log, expected) {
  requireCheck(log.fileSHA256 === expected.fileSHA256 && log.reportSHA256 === expected.reportSHA256,
    'Stale self-check. Repeat the inspection on the current export.')
  requireCheck(Array.isArray(log.coats) && log.coats.length === expected.coats.length, 'Check every coat.')
  expected.coats.forEach((target,i) => {
    const row = log.coats[i], id = target.coat
    requireCheck(row && row.coat === id, 'Missing or misplaced coat '+id)
    requireCheck(Array.isArray(row.openIssues) && !row.openIssues.length, 'Unresolved issues for '+id)
    const art = row.staticReview
    requireCheck(art, 'Missing static review for '+id+'. Start a fresh inspection.')
    const observations = new Set()
    for (const key of criteria) {
      const check = art[key]
      requireCheck(check && check.decision === 'pass', id+' needs '+key+' inspection.')
      evidence(check.evidence,id+' '+key)
      observations.add(check.evidence.trim().toLowerCase())
    }
    requireCheck(observations.size === criteria.length, 'Record a separate observation for each static criterion for '+id)
    requireCheck(art.assemblyVisible === 'no', 'Static assembly check failed or incomplete for '+id)
    evidence(art.reviewer,id+' independent reviewer')
    requireCheck(art.independentDecision === 'approved' && art.independentAssemblyVisible === 'no',
      'Independent static review failed or incomplete for '+id)
    evidence(art.independentEvidence,id+' independent static review')
    requireCheck(row.art === 'pass', id+' needs art inspection.')
    evidence(row.artEvidence,id+' art')
    verifyColours(row, false)
    verifyAngles(row)
  })
}

function verifyPortable(log, expected) {
  if (!expected.portableReview) return
  const entry = log.portableReview, keys = Object.keys(expected.portableReview)
  requireCheck(entry && Object.keys(entry).length === keys.length, 'Incomplete portable review.')
  const seen = new Set()
  for (const key of keys) {
    evidence(entry[key], 'portable '+key)
    seen.add(entry[key].trim().toLowerCase())
  }
  requireCheck(seen.size === keys.length, 'Record separate observations for each portable component.')
}

function verifyPlugins(log, expected) {
  if (!expected.pluginReview) return
  const rows = log.pluginReview
  requireCheck(Array.isArray(rows) && rows.length === expected.pluginReview.length,
    'Incomplete plug-in review.')
  const notes = new Set()
  expected.pluginReview.forEach(({name,kind,calls},i) => {
    const row = rows[i]
    requireCheck(row && row.name === name && row.kind === kind && row.calls === calls,
      'Stale or misplaced plug-in record for '+name)
    evidence(row.observation, 'plug-in '+name)
    notes.add(row.observation.trim().toLowerCase())
  })
  requireCheck(notes.size === rows.length, 'Record a separate observation for each plug-in.')
}

function verifyMotion(log) {
  const expected = motionChecklist().sequences
  for (const row of log.coats) {
    const id = row.coat
    requireCheck(row.motion === 'pass', id+' needs motion inspection.')
    requireCheck(row.frames === 'pass', id+' needs frames inspection.')
    requireCheck(row.motionAssemblyVisible === 'no', 'Assembly in motion failed or incomplete for '+id)
    verifyColours(row, true)
    evidence(row.motionEvidence,id+' motion')
    requireCheck(row.sequences && Object.keys(row.sequences).length === Object.keys(expected).length,
      'Check all actions, turns and reversals for '+id)
    const colours = new Set()
    const angleNotes = new Set()
    for (const name of Object.keys(expected)) {
      const seq = row.sequences[name], label = id+' '+name
      requireCheck(seq, 'Missing '+label)
      evidence(seq.observation,label)
      evidence(seq.colourObservation,label+' colour')
      const note = seq.colourObservation.trim().toLowerCase()
      requireCheck(!colours.has(note) && note !== seq.observation.trim().toLowerCase(),
        'Record a separate colour observation for '+label)
      colours.add(note)
      for (const mode of ['lit','flat']) {
        if (expected[name].angleObservation) {
          const observation = seq.angleObservation && seq.angleObservation[mode]
          evidence(observation,label+' angles '+mode)
          const angle = observation.trim().toLowerCase()
          requireCheck(!angleNotes.has(angle) && angle!==note && angle!==seq.observation.trim().toLowerCase(),
            'Record a separate angle observation for '+label+' '+mode)
          angleNotes.add(angle)
        }
        const rows = seq[mode], size = expected[name][mode]
        requireCheck(Array.isArray(rows) && rows.length === size.length, 'Missing directions in '+label+' '+mode)
        size.forEach((blank,d) => {
          const marks = rows[d], where = label+' '+mode+' direction '+d
          requireCheck(typeof marks === 'string' && marks.length === blank.length, 'Wrong frame count in '+where)
          const gap = marks.search(/[^+]/)
          requireCheck(gap === -1, 'Incomplete '+where+' frame '+(gap+1))
        })
      }
    }
    requireCheck(row.overall === 'pass', 'Final visual decision failed or incomplete for '+id)
  }
}

// Both entry points use the same evidence rules. Only the file adapters differ.
function beginMotion(log, expected) {
  verifyArt(log, expected)
  const blank = motionChecklist()
  for (const row of log.coats) {
    requireCheck(!Object.keys(blank).some(key => key in row), 'Motion record exists. Resume it without resetting any findings.')
    requireCheck(row.colourContinuity.decision==='pending', 'Keep colour pending until motion review.')
    Object.assign(row, motionChecklist())
  }
}

function verifyDelivery(log, expected) {
  verifyArt(log, expected)
  verifyMotion(log)
  if (expected.companionReview) {
    const record = log.companionReview
    const notes = new Set()
    for (const key of Object.keys(expected.companionReview)) {
      evidence(record && record[key], 'companion '+key)
      notes.add(record[key].trim().toLowerCase())
    }
    requireCheck(notes.size===3,'Record distinct surface, transition and voice observations.')
  }
  verifyPortable(log, expected)
  verifyPlugins(log, expected)
  return {sha256:expected.fileSHA256,coats:expected.coats.length,records:'complete'}
}

if (typeof module !== 'undefined' && module.exports) module.exports = {checklist, beginMotion, verifyDelivery}

function run(args) {
  const folder = args[1]+'/', name = 'self-check.json'
  function read(file) {
    const data = $.NSData.dataWithContentsOfFile(folder+file)
    requireCheck(data && !data.isNil(), 'Missing '+file)
    return JSON.parse(ObjC.unwrap($.NSString.alloc.initWithDataEncoding(data,$.NSUTF8StringEncoding)))
  }
  const expected = checklist(read('report.json'),read('review.json'),args[2])
  if (args[0] === 'checklist') {
    const bytes = $(JSON.stringify(expected,null,2)+'\n').dataUsingEncoding($.NSUTF8StringEncoding)
    requireCheck(bytes.writeToFileOptionsError(folder+name,2,null), 'Use a writable report without an existing self-check.json.')
    return JSON.stringify({record:folder+name,status:'pending'})
  }
  const log = read(name)
  if (args[0] === 'begin-motion') {
    beginMotion(log, expected)
    const bytes = $(JSON.stringify(log,null,2)+'\n').dataUsingEncoding($.NSUTF8StringEncoding)
    requireCheck(bytes.writeToFileOptionsError(folder+name,1,null), 'Cannot save the motion checklist.')
    return JSON.stringify({record:folder+name,status:'motion-pending'})
  }
  requireCheck(args[0] === 'verify','Unknown operation')
  return JSON.stringify(verifyDelivery(log, expected))
}
