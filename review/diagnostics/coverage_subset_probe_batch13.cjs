// Diagnostic-only probe for Batch 13 historical-strict coverage arithmetic.
// Reads the unchanged tests/smoke.cjs and injects observations in memory.
// It does not edit tests, application files, expected values, or player data.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');

const smokePath = path.resolve(process.cwd(), 'tests/smoke.cjs');
let source = fs.readFileSync(smokePath, 'utf8');
const capture = { data: null, smoke: null };

const priorMarker = "const priorStatusCounts=Object.fromEntries(Object.entries(fullCoverageSummary.byStatus).map(([k,v])=>[k,v-(earlyStatusCounts[k]||0)-(lateCentralStatusCounts[k]||0)]));";
if (!source.includes(priorMarker)) throw new Error('Historical subset-count expression changed; probe must be reviewed.');
const observation = `
capture.data = {
  juneStatusCounts: juneAllCounts,
  mayJuneStatusCounts: mayJuneAuditStatusCounts,
  prior192StatusCounts: priorStatusCounts,
  early42StatusCounts: earlyStatusCounts,
  late72StatusCounts: lateCentralStatusCounts,
  full306StatusCounts: fullCoverageSummary.byStatus,
  juneCellCount: juneAllRows.flat().length,
  mayJuneDateCount: mayJuneAuditMatrix.length,
  mayJuneCellCount: mayJuneAuditMatrix.flatMap(x=>x.categories).length,
  priorDateCount: fullCoverageSummary.dateCount - earlyDateKeys.length - lateDateLabels.length,
  priorCellCount: Object.values(priorStatusCounts).reduce((n,x)=>n+x,0),
  bookCells: ['2011-05-20','2011-06-01'].map(date => {
    const row = a.calendarCoverageForDate(date).categories.find(x=>x.key==='books');
    return {date,status:row?.status,applicability:row?.applicability,detail:row?.detail,sources:row?.sources};
  }),
  aggregateCategories: Object.fromEntries(['classroomCooking','phoneInvitations','invitationTriggers','optionalOutings'].map(key=>[key,fullCoverageSummary.byCategory[key]])),
  octoberProjection: (() => {
    const sourceRows = a.octoberMonthClosureAudit.dateCells || [];
    const liveRows = sourceRows.map(cell => {
      const row = a.calendarCoverageForDate(cell.date).categories.find(x=>x.key===cell.category);
      return {date:cell.date,category:cell.category,before:cell.status,after:row?.status,sources:row?.sources||[],sourceDetail:cell.detail,projectedDetail:row?.detail};
    });
    return {
      sourceCellCount:sourceRows.length,
      sourceStatusTotals:a.octoberMonthClosureAudit.statusTotals,
      liveStatusTotals:Object.fromEntries(Object.keys(a.octoberMonthClosureAudit.statusTotals).map(status=>[status,liveRows.filter(row=>row.after===status).length])),
      changedCells:liveRows.filter(row=>row.before!==row.after)
    };
  })(),
  novemberProjection: (() => {
    const sourceRows = a.novemberMonthClosureAudit.sourceDateCells || [];
    const projectedRows = a.novemberMonthClosureAudit.dateCells || [];
    const projectedByKey = new Map(projectedRows.map(cell=>[cell.date+'|'+cell.category,cell]));
    const changedCells = sourceRows.flatMap(cell => {
      const row=projectedByKey.get(cell.date+'|'+cell.category);
      return row && row.status!==cell.status ? [{date:cell.date,category:cell.category,before:cell.status,after:row.status,sources:cell.sources,projectedSources:row.sources,sourceDetail:cell.detail,projectedDetail:row.detail}] : [];
    });
    return {
      sourceStatusTotals:a.novemberMonthClosureAudit.sourceStatusTotals,
      projectedStatusTotals:a.novemberMonthClosureAudit.statusTotals,
      changedCellCount:changedCells.length,
      changedByCategory:Object.fromEntries([...new Set(changedCells.map(row=>row.category))].map(key=>[key,changedCells.filter(row=>row.category===key).length])),
      requested45:changedCells.filter(row=>['fusionForecast','optionalOutings','walkthroughReferences','missables','books','jobShifts'].includes(row.category)),
      otherChanges:changedCells.filter(row=>!['fusionForecast','optionalOutings','walkthroughReferences','missables','books','jobShifts'].includes(row.category))
    };
  })()
};
`;
source = source.replace(priorMarker, priorMarker + observation);

const failedMarker = 'const failed=checks.filter(x=>!x.ok);';
if (!source.includes(failedMarker)) throw new Error('Historical smoke result collector changed; probe must be reviewed.');
source = source.replace(
  failedMarker,
  failedMarker + `
capture.smoke = {
  passed: checks.length - failed.length,
  total: checks.length,
  failedCount: failed.length,
  arithmeticFailures: failed.filter(x => /June 30-day audit|May–June audit matrix|May 23–November 30|Wider calendar audit summary/.test(x.name)).map(x=>x.name)
};
`
);

const quietConsole = Object.create(console);
quietConsole.log = () => {};
const smokeRequire = createRequire(smokePath);
let expectedHistoricalFailure = false;
try {
  new Function('require', 'process', 'console', 'capture', source)(smokeRequire, process, quietConsole, capture);
} catch (error) {
  if (error?.message !== 'Smoke tests failed') throw error;
  expectedHistoricalFailure = true;
}

if (!expectedHistoricalFailure || !capture.data || !capture.smoke) {
  throw new Error('Probe did not reach the expected historical-strict result collector.');
}
// Current approved RC4 projection snapshot: 10 focused assertions have been
// added since the 1,189-case diagnostic base; four approved current-day / seven-day
// datebook metadata assertions are now green; three aggregate-only October/November
// status-vector assertions remain red because their projected classifications were adjudicated.
// The historical assertions and their expected values remain untouched.
if (capture.smoke.total !== 1199 || capture.smoke.failedCount !== 160) {
  throw new Error(`Current approved RC4 projection snapshot changed: ${capture.smoke.passed}/${capture.smoke.total}, ${capture.smoke.failedCount} failed. Review before interpreting.`);
}
console.log(JSON.stringify({
  probe: 'diagnostic-only; historical assertions unchanged',
  currentCandidateSmoke: capture.smoke,
  coverageVectors: capture.data
}, null, 2));
