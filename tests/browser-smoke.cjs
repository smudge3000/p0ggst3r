'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const expectedVersion = process.env.INABA_EXPECTED_VERSION || 'v0.8.36';
const cacheName = process.env.INABA_CACHE_NAME || 'inaba-web-v0836-plan-first-flow-1';
const expectedScope = process.env.INABA_SCOPE_SUFFIX || '/preview/v0.8.36/';
const url = process.env.INABA_PREVIEW_URL || 'https://127.0.0.1:4173/preview/v0.8.36/';
const output = path.resolve('artifacts/browser-qa');
fs.mkdirSync(output, { recursive: true });

async function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
async function openApp(page) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 });
      await page.waitForLoadState('load', { timeout: 15000 });
      await page.waitForFunction(() => document.body && !document.body.classList.contains('not-ready'), null, { timeout: 15000 });
      const version = await page.locator('.version').innerText();
      assert.equal(version, expectedVersion, 'the candidate preview shows the expected app version');
      return;
    } catch (error) {
      lastError = error;
      if (attempt < 2) await wait(1000);
    }
  }
  throw lastError || new Error('Could not open the candidate preview');
}
async function go(page, name) {
  const button = page.locator('#nav button[data-go="' + name + '"]');
  await button.waitFor({ state: 'attached', timeout: 10000 });
  await button.scrollIntoViewIfNeeded();
  await button.click();
  await page.locator('#main h1').first().waitFor({ state: 'visible', timeout: 10000 });
}
async function goMobile(page, name) {
  await page.locator('#menuToggle').click();
  await page.waitForFunction(() => document.body.classList.contains('navopen'), null, { timeout: 10000 });
  const button = page.locator('#nav button[data-go="' + name + '"]');
  await button.scrollIntoViewIfNeeded();
  await button.click();
  await page.waitForTimeout(100);
  if (await page.locator('body').evaluate(el => el.classList.contains('navopen'))) {
    await page.locator('#menuToggle').click();
  }
  await page.locator('#main h1').first().waitFor({ state: 'visible', timeout: 10000 });
}

(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--ignore-certificate-errors'] });
  const errors = [];
  try {
    // Desktop navigation and core reference pages.
    const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 }, serviceWorkers: 'allow', ignoreHTTPSErrors: true });
    const page = await desktop.newPage();
    page.setDefaultTimeout(15000);
    page.setDefaultNavigationTimeout(20000);
    page.on('dialog', dialog => dialog.accept());
    page.on('pageerror', error => errors.push('desktop: ' + error.message));
    await openApp(page);
    assert.equal(await page.locator('#nav').getAttribute('role'), 'navigation', 'primary sidebar is exposed as a navigation landmark');
    assert.equal(await page.locator('#nav').evaluate(el => el.inert), false, 'desktop primary navigation remains available to keyboard and assistive technology');
    assert.equal(await page.locator('#nav').getAttribute('aria-hidden'), 'false', 'desktop primary navigation is not hidden from assistive technology');
    assert.equal(await page.locator('#nav button[data-go="Today"]').getAttribute('aria-current'), 'page', 'primary navigation exposes the current page to assistive technology');
    const skipLink = page.locator('.skip-link');
    await skipLink.focus();
    assert.ok(await skipLink.isVisible(), 'keyboard focus reveals the skip-to-main link');
    await skipLink.click();
    assert.equal(await page.evaluate(() => document.activeElement.id), 'main', 'skip link moves keyboard focus to the main content landmark');
    await go(page, 'Calendar');
    assert.equal(await page.locator('#nav button[data-go="Calendar"]').getAttribute('aria-current'), 'page', 'primary navigation updates the current page after route changes');
    await page.locator('#main button[data-act="nextmonth"]').click();
    await page.waitForTimeout(500);
    const calendarDebug = await page.evaluate(() => {
      const text = document.querySelector('#main')?.innerText || '';
      const earlierMayDates = [...document.querySelectorAll('#main [data-date]')].filter(el => /^2011-05-(?:0[1-9]|1[0-9]|2[0-2])$/.test(el.getAttribute('data-date') || '')).length;
      return {
        month: document.querySelector('#timelineMonth')?.value,
        gridCount: document.querySelectorAll('#main .month-grid').length,
        dayCount: document.querySelectorAll('#main .month-day:not(.month-day-empty)').length,
        earlierMayDates,
        gridBeforeTimeline: text.indexOf('May 23–31') >= 0 && text.indexOf('May 23–31') < text.indexOf('Daily timeline'),
        hasEarlierMayIndex: text.includes('researched datebook index'),
        heading: document.querySelector('#main h1')?.textContent,
        preview: text.slice(0, 700)
      };
    });
    console.log('Desktop Calendar debug:', JSON.stringify(calendarDebug));
    await page.screenshot({ path: path.join(output, 'desktop-calendar.png'), fullPage: true });
    assert.equal(calendarDebug.dayCount, 9, 'desktop Calendar shows only the supported May 23–31 dates');
    assert.equal(calendarDebug.earlierMayDates, 0, 'desktop Calendar does not present unsupported earlier-May dates');
    assert.equal(calendarDebug.gridBeforeTimeline, true, 'desktop Calendar places the supported month grid before the daily timeline');
    assert.equal(calendarDebug.hasEarlierMayIndex, false, 'desktop Calendar omits the misleading earlier-May date index');
    await go(page, 'Combat');
    assert.equal(await page.locator('.combat-dock').isVisible(), false, 'the mobile Combat dock stays hidden on desktop');
    assert.ok(await page.locator('#enemyq').isVisible(), 'desktop Combat search remains available');
    assert.ok(await page.locator('#weak').isVisible(), 'desktop Combat weakness selector remains available');
    await page.screenshot({ path: path.join(output, 'desktop-combat.png') });
    await go(page, 'Social links');
    assert.equal(await page.locator('.social-directory-head [role="columnheader"]').count(), 4, 'Social Links separates identity, rank, schedule and answers into four columns');
    assert.equal(await page.locator('button[data-go="Social Link answers"]').count(), 0, 'Social Link answers no longer has a separate navigation destination');
    assert.equal(await page.locator('.social-answer-finder').count(), 1, 'full Social Link answer finder is available inside Social Links');
    await page.locator('#socialDirectoryQuery').fill('Yukiko');
    assert.ok((await page.locator('.social-directory-row').first().innerText()).includes('Yukiko'), 'Social Link search filters the directory by character');
    assert.ok(await page.locator('#socialDirectoryFilter option').count() >= 5, 'Social Links offers all, tracked, available, upcoming and conditional filters');
    await page.locator('#socialDirectoryFilter').selectOption('conditional');
    assert.equal(await page.locator('#socialDirectoryFilter').inputValue(), 'conditional', 'Social Link status filter selection is retained');
    await page.locator('#socialDirectoryFilter').selectOption('all');
    await page.screenshot({ path: path.join(output, 'desktop-social-links.png'), fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    assert.equal(await page.locator('.social-directory-head').evaluate(el => getComputedStyle(el).display), 'none', 'mobile Social Links hides the wide table header');
    assert.ok(await page.locator('.social-directory-cell[data-label="Choices / answers"]').first().isVisible(), 'mobile Social Links keeps the answers section visible and labelled');
    assert.equal(await page.locator('.social-directory-row').first().evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), 1, 'mobile Social Links stacks the four columns into one readable column');
    await page.screenshot({ path: path.join(output, 'mobile-social-links.png'), fullPage: true });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await go(page, 'Today');
    await page.locator('#nav button[data-go="Today"]').click();
    assert.ok(await page.locator('#main .daily-plan-selected-day').isVisible(), 'Today opens directly on the selected-date Daily Plan');
    assert.ok(await page.locator('#main .daily-plan-checklist').isVisible(), 'Today immediately exposes the activity checklist');
    assert.equal(await page.locator('[data-act="homeTab"][data-tab="Plan"]').first().getAttribute('aria-pressed'), 'true', 'Plan is the selected home tab');
    assert.equal(await page.locator('[data-act="homeTab"][data-tab="Overview"]').count(), 0, 'the duplicate Overview tab is retired');
    assert.ok(await page.locator('[role="progressbar"][aria-label="Confirmed rescue progress"]').count() > 0, 'Today exposes an accessible rescue progress meter');
    await page.locator('#date').fill('2011-05-26');
    await page.locator('#date').press('Tab');
    await page.locator('[data-act="homeTab"][data-tab="Plan"]').first().click();
    const planContent = await page.locator('#main').innerText();
    assert.ok(planContent.includes('Selected date & priorities') && planContent.indexOf('Selected date & priorities') < planContent.indexOf('Activity checklist'), 'Plan combines the selected date and priorities above the activity checklist');
    assert.ok(planContent.includes('Activity checklist') && planContent.indexOf('Activity checklist') < planContent.indexOf('What should I do next?'), 'Plan keeps save-informed next steps below the checklist');
    assert.ok(!planContent.includes('My daily plan') && !planContent.includes('Today’s practical plan'), 'Plan removes duplicate plan headings');
    assert.ok(await page.locator('#main .daily-plan-support-grid').count() > 0 && await page.locator('#main .daily-plan-reference-grid').count() > 0, 'Plan separates top actions from the compact reference grid');
    assert.equal(await page.locator('#main .daily-plan-support-grid').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), 2, 'desktop supporting cards use two columns');
    assert.ok(!planContent.includes('Mark this time slot complete'), 'Plan avoids a redundant time-slot completion control');
    assert.ok(planContent.includes('Upcoming deadlines and one-time events'), 'Plan surfaces near-term deadlines');
    assert.ok(planContent.includes('Next 7 days'), 'Plan keeps the seven-day outlook available as a secondary reference');
    assert.equal(await page.locator('#plan-outlook').evaluate(el => el.open), false, 'the seven-day outlook starts collapsed to keep the action view compact');
    await page.locator('#plan-outlook > summary').click();
    assert.equal(await page.locator('#plan-outlook').evaluate(el => el.open), true, 'tapping the outlook summary expands its reference section');
    assert.equal(await page.locator('#main .timeline-compact .timeline-row').count(), 7, 'Plan displays exactly seven compact upcoming dates when opened');
    assert.ok((await page.locator('#main').innerText()).includes('May 29'), 'Plan gives the next indexed opportunity a visible date');
    assert.ok(await page.locator('#main .daily-plan-date-nav').count() > 0, 'Daily Plan date navigation renders');
    assert.match(await page.locator('.dash-stats').innerText(), /Rescues\s+0\/6/, 'the mini rescue tracker summarizes all six rescues');
    await page.locator('.timeline-compact button[data-plan-preview="true"][data-date="2011-05-29"]').click();
    assert.ok(await page.locator('#main .daily-plan-preview-note').isVisible(), 'seven-day outlook date opens an inline Plan preview');
    assert.ok((await page.locator('#main .daily-plan-selected-day').innerText()).includes('Sun, May 29'), 'Plan preview shows the selected outlook date');
    assert.ok((await page.locator('#main .daily-plan-date-nav').innerText()).includes('Thu, May 26'), 'Plan preview keeps the saved date visible separately');
    assert.equal(await page.locator('.timeline-compact button[data-date="2011-05-29"]').getAttribute('aria-pressed'), 'true', 'the selected preview date is visibly and semantically selected');
    assert.equal(await page.locator('#date').inputValue(), '2011-05-26', 'previewing a date never changes the saved game date');
    await page.locator('[data-act="planCalendar"]').click();
    assert.ok((await page.locator('#main').innerText()).includes('Calendar & timeline'), 'the full Calendar remains reachable from a Plan preview');
    await go(page, 'Today');
    assert.ok((await page.locator('#main .daily-plan-date-nav').innerText()).includes('Thu, May 26'), 'returning to Today resets the preview to the saved game date');
    await go(page, 'Personas');
    await page.locator('[data-act="personaTab"][data-tab="Index"]').click();
    await page.locator('.persona-index-layout').waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('.persona-index-list [data-act="personaIndexSelect"]').first().click();
    const personaListBox = await page.locator('.persona-index-list').boundingBox();
    const personaDetailBox = await page.locator('.persona-index-detail').boundingBox();
    assert.ok(personaDetailBox.x > personaListBox.x, 'selected Persona details sit beside the index list on desktop');
    assert.ok(await page.locator('.persona-index-detail .card h2').count() > 0, 'selected Persona details appear immediately in the side panel');
    const skillDisclosure = page.locator('.persona-index-detail details.persona-skill-details').first();
    assert.ok(await skillDisclosure.count() > 0, 'full natural skill progression is available in a disclosure');
    assert.equal(await skillDisclosure.evaluate(el => el.open), false, 'long natural skill lists start collapsed to keep Persona details scannable');
    await skillDisclosure.locator('summary').click();
    assert.equal(await skillDisclosure.evaluate(el => el.open), true, 'natural skill progression expands on demand');
    await skillDisclosure.locator('summary').click();
    assert.ok(await page.locator('#personaIndexSort').count()===1 && await page.locator('#personaIndexCoverage').count()===1, 'Persona Index exposes sorting and profile-coverage filters');
    // Exercise the new functionality on the isolated preview at the exact candidate head.
    // Confirm responsive comparison content is rendered from the synchronized preview bundle.
    // Recheck the native select controls after normalizing option values.
    // Final verification pass after the isolated preview and project notes were synchronized.
    await page.locator('#personaIndexSort').selectOption('name');
    assert.equal(await page.locator('#personaIndexSort').inputValue(), 'name', 'Persona sort mode can be changed');
    await page.locator('#personaIndexCoverage').selectOption('full');
    const compareButtons = page.locator('.persona-index-list [data-act="personaCompareToggle"]');
    assert.ok(await compareButtons.count() >= 2, 'full Persona profiles expose comparison controls');
    await compareButtons.nth(0).click();
    await compareButtons.nth(1).click();
    assert.ok(await page.locator('.persona-compare-panel').isVisible(), 'two selected Personas render a comparison panel');
    assert.ok((await page.locator('.persona-compare-panel').innerText()).includes('Natural skills'), 'Persona comparison includes natural skill progression');
    await page.locator('.persona-compare-panel [data-act="personaCompareClear"]').click();
    assert.equal(await page.locator('.persona-compare-panel').count(), 0, 'Persona comparison can be cleared');
    await page.locator('#personaIndexCoverage').selectOption('all');
    await page.locator('#personaIndexSort').selectOption('level');
    const personaSocialButton = page.locator('.persona-index-detail [data-act="personaSocialArcana"]').first();
    const personaArcana = await personaSocialButton.getAttribute('data-arcana');
    await personaSocialButton.click();
    assert.equal(await page.locator('#socialDirectoryQuery').inputValue(), personaArcana, 'Persona details navigate to Social Links filtered by the matching Arcana');
    await go(page, 'Personas');
    await page.locator('[data-act="personaTab"][data-tab="Index"]').click();
    await go(page, 'Today');
    await page.locator('[data-act="homeTab"][data-tab="Plan"]').first().click();
    await page.locator('#date').fill('2011-08-23');
    await page.locator('#date').press('Tab');
    await page.waitForFunction(() => document.querySelector('#main .daily-plan-day-activities')?.innerText.includes('Beach outing and homework choice'), null, { timeout: 10000 });
    assert.ok(await page.locator('#main .daily-plan-day-activities').isVisible(), 'date-specific activities are surfaced above secondary reference material');
    const sourceDisclosure = page.locator('details.daily-plan-source-note').first();
    assert.ok(await sourceDisclosure.count() > 0, 'Afternoon/Evening schedule source disclosure renders');
    assert.equal(await sourceDisclosure.evaluate(el => el.open), false, 'schedule source starts collapsed');
    await sourceDisclosure.locator('summary').click();
    assert.equal(await sourceDisclosure.evaluate(el => el.open), true, 'schedule source opens on user interaction');
    await sourceDisclosure.locator('summary').click();
    assert.equal(await page.locator('details.daily-plan-more-details').first().evaluate(el => el.open), false, 'secondary datebook reference material starts collapsed');
    assert.ok(await page.locator('details.daily-plan-priorities').count() > 0, 'suggested checks remain available in a disclosure');
    assert.equal(await page.locator('details.daily-plan-priorities').first().evaluate(el => el.open), true, 'current-date suggested checks start expanded');
    await page.locator('#date').fill('2011-05-23');
    await page.locator('#date').press('Tab');
    await page.waitForTimeout(250);
    assert.ok(await page.locator('details.daily-plan-candidate-accordion').count() >= 2, 'Afternoon and Evening candidate lists remain available');
    assert.equal(await page.locator('details.daily-plan-candidate-accordion').evaluateAll(els => els.every(el => el.open)), true, 'Afternoon and Evening activity checklists start expanded');
    assert.equal(await page.locator('.daily-plan-candidate-accordion [data-act="addplanactivity"]').count(), 0, 'Daily Plan candidates do not duplicate the completion checklist with Add to Plan');
    assert.ok(await page.locator('.daily-plan-candidate-accordion [data-plan-check="true"]').count() > 0, 'Daily Plan candidates retain the single Done checklist action');
    // Run quest-opportunity assertions in a fresh save context so the test never
    // attempts to move the saved date backwards after the June/July date sweep.
    const questContext = await browser.newContext({ viewport: { width: 1440, height: 1000 }, serviceWorkers: 'allow', ignoreHTTPSErrors: true });
    const questPage = await questContext.newPage();
    questPage.setDefaultTimeout(15000);
    questPage.setDefaultNavigationTimeout(20000);
    questPage.on('dialog', dialog => dialog.accept());
    questPage.on('pageerror', error => errors.push('quest desktop: ' + error.message));
    await openApp(questPage);
    await questPage.locator('[data-act="homeTab"][data-tab="Plan"]').first().click();
    await questPage.locator('#date').fill('2011-06-01');
    await questPage.locator('#date').press('Tab');
    await questPage.waitForFunction(() => !!document.querySelector('#main .daily-plan-quests'), null, { timeout: 10000 });
    assert.ok(await questPage.locator('#main .daily-plan-quests').isVisible(), 'quest opportunities are visible in the Daily Plan without opening secondary datebook details');
    await questPage.locator('.daily-plan-quest-summary').evaluateAll(els => els.forEach(el => { el.open = true; }));
    await questPage.locator('.daily-plan-quest-steps').evaluateAll(els => els.forEach(el => { el.open = true; }));
    const juneQuestPlan = await questPage.locator('#main .daily-plan-quests').innerText();
    assert.ok(juneQuestPlan.includes('Not accepted · check availability'), 'upcoming quest cards distinguish availability from acceptance');
    assert.ok(juneQuestPlan.includes('fish') && juneQuestPlan.includes('Samegawa River'), 'upcoming June quest exposes registered fish acquisition');
    assert.ok(juneQuestPlan.includes('Q25') && juneQuestPlan.includes('June 7'), 'Q25 date disagreement remains visible');
    assert.ok(juneQuestPlan.includes('Preparation and completion route'), 'upcoming quest includes actionable steps before acceptance');
    assert.ok(juneQuestPlan.includes('Objective / in progress:') && juneQuestPlan.includes('Hand-in:') && juneQuestPlan.includes('Recorded reward'), 'quest cards distinguish objective, hand-in and recorded reward');
    const dailyItemRouteJump = questPage.locator('.daily-plan-quests .quest-item-summary button[data-go="Inventory"]').first();
    assert.equal(await dailyItemRouteJump.count(), 1, 'Daily Plan item summaries link to the existing Inventory route table');
    await dailyItemRouteJump.click();
    assert.ok((await questPage.locator('#main').innerText()).includes('Quest-linked item acquisition routes'), 'Daily Plan item link opens the acquisition table');
    assert.ok(!(await questPage.locator('#main').innerText()).includes('Q20'), 'future quest acquisition stays hidden before the quest is available and saved');
    await go(questPage, 'Today');
    await questPage.locator('[data-act="homeTab"][data-tab="Plan"]').first().click();
    await questPage.locator('#date').fill('2011-06-03'); await questPage.locator('#date').press('Tab');
    await questPage.waitForFunction(() => !!document.querySelector('#main .daily-plan-quests'), null, { timeout: 10000 });
    await questPage.locator('.daily-plan-quest-summary').evaluateAll(els => els.forEach(el => { el.open = true; }));
    assert.ok(await questPage.locator('.daily-plan-quests [data-quest-id="20"]').count() === 1, 'each dated opportunity links to its existing Quest Journal record');
    await questPage.locator('.daily-plan-quests [data-quest-id="20"]').click();
    assert.equal(await questPage.locator('#questQuery').inputValue(), 'Q20', 'Daily Plan quest link opens the matching filtered Quest Journal record');
    assert.ok((await questPage.locator('#main').innerText()).includes("Please Feed the Cat"), 'linked Quest Journal record displays the corresponding existing quest');
    const questStatusControl = questPage.locator('[data-field="quest.20"]');
    assert.equal(await questStatusControl.count(), 1, 'Quest Journal exposes the existing manual status control');
    await questStatusControl.selectOption('Accepted');
    await questPage.locator('.quest-item-dependencies').evaluateAll(els => els.forEach(el => { if (el.tagName === 'DETAILS') el.open = true; }));
    const itemRouteJump = questPage.locator('.quest-sheet-row .quest-item-dependencies button[data-go="Inventory"]').first();
    assert.equal(await itemRouteJump.count(), 1, 'Quest Journal item details link to the existing Inventory route table');
    await itemRouteJump.click();
    assert.ok((await questPage.locator('#main').innerText()).includes('Quest-linked item acquisition routes'), 'item-route navigation opens the existing acquisition table');
    assert.ok((await questPage.locator('#main').innerText()).includes('Q20'), 'the acquisition table includes the linked quest after its available status is saved');
    await go(questPage, 'Today');
    await questPage.locator('[data-act="homeTab"][data-tab="Plan"]').first().click();
    await questPage.locator('#date').fill('2011-06-11'); await questPage.locator('#date').press('Tab');
    await questPage.locator('.daily-plan-quest-summary').evaluateAll(els => els.forEach(el => { el.open = true; }));
    await questPage.locator('.daily-plan-quest-steps').evaluateAll(els => els.forEach(el => { el.open = true; }));
    const june31Plan = await questPage.locator('#main .daily-plan-quests').innerText();
    assert.ok(june31Plan.includes('Golden Cloth') && june31Plan.includes('Hospital Janitor'), 'Q31 shows distinct material and job-gated purchase routes');
    await questPage.locator('#date').fill('2011-07-03'); await questPage.locator('#date').press('Tab');
    await questPage.locator('.daily-plan-quest-summary').evaluateAll(els => els.forEach(el => { el.open = true; }));
    await questPage.locator('.daily-plan-quest-steps').evaluateAll(els => els.forEach(el => { el.open = true; }));
    const july34Plan = await questPage.locator('#main .daily-plan-quests').innerText();
    assert.ok(july34Plan.includes('Thick Hide') && july34Plan.includes('five') && july34Plan.includes('ten'), 'Q34 quantity disagreement remains visible');
    await questPage.locator('#date').fill('2011-07-24'); await questPage.locator('#date').press('Tab');
    await questPage.locator('.daily-plan-quest-summary').evaluateAll(els => els.forEach(el => { el.open = true; }));
    await questPage.locator('.daily-plan-quest-steps').evaluateAll(els => els.forEach(el => { el.open = true; }));
    const july38Plan = await questPage.locator('#main .daily-plan-quests').innerText();
    assert.ok(july38Plan.includes('Tetracorn') && july38Plan.includes('Makaracorn') && july38Plan.includes('Seedling'), 'Q38 distinguishes garden input and crop outputs');
    await questContext.close();
    // June and July retrospective player-readiness: every date must render a datebook,
    // weather/time overview and the newly surfaced practical-priority panel.
    const juneJulyDates = [
      ...Array.from({ length: 30 }, (_, i) => '2011-06-' + String(i + 1).padStart(2, '0')),
      ...Array.from({ length: 31 }, (_, i) => '2011-07-' + String(i + 1).padStart(2, '0'))
    ];
    for (const date of juneJulyDates) {
      await page.locator('#date').fill(date);
      await page.locator('#date').press('Tab');
      await page.waitForFunction(() => !!document.querySelector('#main .daily-plan-date-nav'), null, { timeout: 10000 });
      assert.ok(await page.locator('#main .daily-plan-daybook').isVisible(), date + ' has a player-facing datebook');
      assert.ok(await page.locator('#main .daily-plan-overview').isVisible(), date + ' exposes weather and time-slot context');
      assert.ok(await page.locator('#main .daily-plan-priority-panel').isVisible(), date + ' surfaces its indexed priorities before the datebook details');
      const datedQuestCards = page.locator('#main .daily-plan-quests details.daily-plan-quest-summary');
      const datedQuestCount = await datedQuestCards.count();
      for (let questIndex = 0; questIndex < datedQuestCount; questIndex++) {
        const questCard = datedQuestCards.nth(questIndex);
        await questCard.evaluate(el => { el.open = true; });
        const questLink = questCard.locator('button[data-quest-id]');
        assert.equal(await questLink.count(), 1, date + ' quest opportunity has exactly one link to its existing journal record');
        const questId = await questLink.getAttribute('data-quest-id');
        const questText = await questCard.innerText();
        assert.ok(questText.includes('Q' + questId), date + ' quest link ID matches its card');
        if (questText.includes('possible last date to accept')) {
          assert.ok(questText.includes('Not accepted · check availability'), date + ' timing check remains an unaccepted request');
          assert.ok(questText.includes('timing is disputed'), date + ' preserves the disputed acceptance window');
        } else if (questText.includes('Not accepted · check availability')) {
          for (const stage of ['Availability:', 'Quest prerequisites:', 'Deadline status:', 'Objective / in progress:', 'Hand-in:', 'Recorded reward']) {
            assert.ok(questText.includes(stage), date + ' Q' + questId + ' exposes lifecycle stage ' + stage);
          }
        } else {
          assert.ok(questText.includes('Accepted') || questText.includes('Collected'), date + ' tracked quest card reflects only its manually selected status');
          assert.ok(questText.includes('Current objective:') && questText.includes('Reward:'), date + ' tracked quest card separates objective and reward');
        }
        assert.equal(await questLink.getAttribute('aria-label'), 'Open quest Q' + questId + ' in Quest Journal', date + ' Q' + questId + ' link has a descriptive accessible name');
      }
    }
    const priorityCases = [
      ['2011-06-04', 'Final day to rescue'],
      ['2011-06-11', 'Yukiko'],
      ['2011-06-17', 'Courage Rank 4'],
      ['2011-07-03', 'Quest 34'],
      ['2011-07-17', 'Poly-land'],
      ['2011-07-18', 'Knowledge Rank 4'],
      ['2011-07-24', 'Quest 38'],
      ['2011-07-26', 'Jack Frost Doll']
    ];
    for (const [date, expected] of priorityCases) {
      await page.locator('#date').fill(date);
      await page.locator('#date').press('Tab');
      await page.waitForFunction(() => !!document.querySelector('#main .daily-plan-priority-panel'), null, { timeout: 10000 });
      assert.ok((await page.locator('#main .daily-plan-priority-panel').innerText()).includes(expected), date + ' surfaces the expected date-specific priority or caveat');
    }
    assert.ok(await page.locator('[role="progressbar"][aria-label$="activity checklist progress"]').count() > 0, 'activity checklists expose accessible completion progress when candidates are indexed');
    const activityCheckboxLabel = await page.locator('[data-plan-check="true"]').first().getAttribute('aria-label');
    assert.match(activityCheckboxLabel || '', /^Mark .+ complete for .+ \(Afternoon\)$/, 'activity checkboxes identify the activity they complete to assistive technology');
    const activityCheck = page.locator('[data-plan-check="true"]').first();
    const activityTarget = await activityCheck.evaluate(el => ({ date: el.dataset.planDate, slot: el.dataset.planSlot, key: el.dataset.planKey }));
    assert.ok(await activityCheck.evaluate(el => el.parentElement.getBoundingClientRect().height >= 44), 'activity checkbox label meets the 44px touch-target height');
    await activityCheck.check();
    assert.equal(await page.evaluate(() => { const el = document.activeElement; return el?.dataset?.planDate + '|' + el?.dataset?.planSlot + '|' + el?.dataset?.planKey; }), activityTarget.date + '|' + activityTarget.slot + '|' + activityTarget.key, 'keyboard focus stays on the same activity checkbox after its state updates');
    assert.match(await page.locator('#appStatus').innerText(), /^Completed: Mark .+ complete for .+ \(Afternoon\)$/, 'completion is announced through a persistent polite status region');
    await page.locator('[data-plan-check="true"]').first().uncheck();
    assert.equal(await page.evaluate(() => document.activeElement?.dataset?.planCheck), 'true', 'keyboard focus is retained when reopening a completed activity');
    assert.ok(await page.locator('#main .daily-plan-reference-grid>.daily-plan-reference').count() >= 2, 'long-term progress and reference material appears in the supporting reference grid');
    await page.screenshot({ path: path.join(output, 'desktop-daily-plan.png'), fullPage: true });
    await page.locator('#date').fill('2011-06-01');
    await page.locator('#date').press('Tab');
    await go(page, 'Quests');
    assert.ok((await page.locator('#main').innerText()).toLowerCase().includes('quest'), 'Quest Journal content renders');
    assert.ok(await page.locator('.quest-sheet-head').isVisible(), 'desktop Quest Journal presents the visible column headings');
    assert.ok(await page.locator('.quest-sheet-row').count() > 0, 'desktop Quest Journal presents visible quest rows');
    assert.ok(await page.locator('.quest-item-dependencies span[data-visible-identity-name="true"]').count() > 0, 'quest item/acquisition descriptions render safe formatted text');
    assert.equal(await page.locator('.quest-item-dependencies').evaluateAll(els => els.some(el => el.textContent.includes('<span data-visible-identity-name'))), false, 'Quest Journal does not display HTML tags as description text');
    await go(page, 'Inventory');
    assert.ok((await page.locator('#main h1').innerText()).toLowerCase().includes('inventory'), 'Inventory page renders');
    await go(page, 'Rescue Tracker');
    assert.ok((await page.locator('#main').innerText()).includes('Upcoming and active rescues'), 'Rescue Tracker upcoming section renders');
    assert.ok((await page.locator('#main').innerText()).includes('Completed rescues'), 'Rescue Tracker completed section renders');
    const rescueStatuses = await page.locator('.rescue-card .pill').allTextContents();
    assert.ok(!rescueStatuses.some(x => /^(missed|failed)$/i.test(x.trim())), 'Rescue Tracker does not introduce missed/failed states');

    // Date and rescue checklist persistence use the existing browser save key.
    await page.locator('#date').fill('2011-05-30');
    await page.locator('#date').press('Tab');
    await page.waitForFunction(() => {
      try { return JSON.parse(localStorage.getItem('inaba-log-v01') || '{}').date === '2011-05-30'; }
      catch (_) { return false; }
    }, null, { timeout: 10000 });
    await go(page, 'Rescue Tracker');
    const rescueCheck = page.locator('[data-rescue-stage="preparation"]').first();
    await rescueCheck.waitFor({ state: 'visible', timeout: 10000 });
    await rescueCheck.check();
    await page.waitForFunction(() => {
      try { return !!JSON.parse(localStorage.getItem('inaba-log-v01') || '{}').rescueProgress?.['2011-06-04']?.preparation; }
      catch (_) { return false; }
    }, null, { timeout: 10000 });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.body && !document.body.classList.contains('not-ready'), null, { timeout: 15000 });
    await go(page, 'Rescue Tracker');
    assert.equal(await page.locator('[data-rescue-stage="preparation"]').first().isChecked(), true, 'rescue checklist persists after reload');

    // Mobile layout, one-handed Combat dock, and mobile Calendar.
    const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'allow', ignoreHTTPSErrors: true });
    const mobilePage = await mobile.newPage();
    mobilePage.setDefaultTimeout(15000);
    mobilePage.setDefaultNavigationTimeout(20000);
    mobilePage.on('dialog', dialog => dialog.accept());
    mobilePage.on('pageerror', error => errors.push('mobile: ' + error.message));
    await openApp(mobilePage);
    const mobileMenu = mobilePage.locator('#menuToggle');
    assert.ok(await mobileMenu.isVisible(), 'mobile navigation toggle is visible');
    const mobileNav = mobilePage.locator('#nav');
    assert.equal(await mobileNav.evaluate(el => el.inert), true, 'closed mobile drawer is inert and excluded from keyboard focus');
    assert.equal(await mobileNav.getAttribute('aria-hidden'), 'true', 'closed mobile drawer is hidden from assistive technology');
    assert.equal(await mobileNav.evaluate(el => getComputedStyle(el).visibility), 'hidden', 'closed mobile drawer is not rendered as visible navigation');
    await mobilePage.keyboard.press('Tab');
    assert.notEqual(await mobilePage.evaluate(() => document.activeElement?.closest?.('#nav')?.id), 'nav', 'sequential keyboard traversal cannot enter the closed drawer');
    await mobileMenu.focus();
    await mobileMenu.click();
    assert.equal(await mobileNav.evaluate(el => el.inert), false, 'opening mobile drawer restores its navigation controls');
    assert.equal(await mobileNav.getAttribute('aria-hidden'), 'false', 'open mobile drawer is exposed to assistive technology');
    assert.equal(await mobilePage.evaluate(() => document.activeElement?.closest('#nav')?.id), 'nav', 'opening drawer moves focus to its first navigation destination');
    const mobileNavButtons = mobileNav.locator('button[data-go]');
    await mobileNavButtons.last().focus();
    await mobilePage.keyboard.press('Tab');
    assert.equal(await mobilePage.evaluate(() => document.activeElement?.closest('#main')?.id), 'main', 'open-drawer Tab order continues from navigation into main content');
    await mobileNavButtons.first().focus();
    await mobilePage.keyboard.press('Shift+Tab');
    assert.equal(await mobilePage.evaluate(() => document.activeElement.id), 'date', 'open-drawer reverse Tab order returns from navigation to the final header control');
    await mobileNavButtons.first().focus();
    await mobilePage.keyboard.press('Escape');
    assert.equal(await mobileNav.evaluate(el => el.inert), true, 'Escape closes and inerts the mobile drawer');
    assert.equal(await mobilePage.evaluate(() => document.activeElement.id), 'menuToggle', 'Escape restores focus to the menu toggle');
    await mobileMenu.click();
    assert.equal(await mobilePage.evaluate(() => document.activeElement?.closest('#nav')?.id), 'nav', 'reopening drawer returns focus to navigation');
    await mobileMenu.click();
    assert.equal(await mobilePage.evaluate(() => document.activeElement.id), 'menuToggle', 'toggle close restores focus to the menu toggle');
    await mobilePage.keyboard.press('Tab');
    assert.notEqual(await mobilePage.evaluate(() => document.activeElement?.closest?.('#nav')?.id), 'nav', 'closed drawer remains skipped during keyboard traversal');
    await mobileMenu.focus();
    await mobileMenu.click();
    assert.equal(await mobileMenu.getAttribute('aria-label'), 'Close navigation', 'mobile navigation toggle announces its open state');
    await mobileMenu.click();
    assert.equal(await mobileMenu.getAttribute('aria-label'), 'Open navigation', 'mobile navigation toggle can close the open drawer');
    await mobileMenu.click();
    assert.equal(await mobileMenu.getAttribute('aria-label'), 'Close navigation', 'mobile navigation toggle reopens the drawer');
    await mobilePage.locator('#nav button[data-go="Calendar"]').click();
    assert.equal(await mobileMenu.getAttribute('aria-label'), 'Open navigation', 'mobile navigation label remains accurate after selecting a destination');
    assert.equal(await mobilePage.evaluate(() => document.activeElement.id), 'menuToggle', 'choosing a destination closes the drawer and restores focus to its toggle');
    assert.equal(await mobileNav.evaluate(el => el.inert), true, 'destination navigation leaves the closed drawer inert');
    await goMobile(mobilePage, 'Calendar');
    await mobilePage.locator('#main button[data-act="nextmonth"]').click();
    await mobilePage.waitForFunction(() => document.querySelectorAll('#main .month-day:not(.month-day-empty)').length === 9, null, { timeout: 10000 });
    assert.equal(await mobilePage.locator('#main .month-day:not(.month-day-empty)').count(), 9, 'mobile Calendar shows only the supported May 23–31 dates');
    const mobileCalendarDebug = await mobilePage.evaluate(() => {
      const text = document.querySelector('#main')?.innerText || '';
      const earlier = [...document.querySelectorAll('#main [data-date]')].filter(el => /^2011-05-(?:0[1-9]|1[0-9]|2[0-2])$/.test(el.getAttribute('data-date') || '')).length;
      return { earlier, gridBeforeTimeline: text.indexOf('May 23–31') >= 0 && text.indexOf('May 23–31') < text.indexOf('Daily timeline') };
    });
    assert.equal(mobileCalendarDebug.earlier, 0, 'mobile Calendar does not present unsupported earlier-May dates');
    assert.equal(mobileCalendarDebug.gridBeforeTimeline, true, 'mobile Calendar places the supported month grid first');
    await mobilePage.screenshot({ path: path.join(output, 'mobile-calendar.png'), fullPage: true });
    await goMobile(mobilePage, 'Combat');
    assert.equal(await mobilePage.locator('.combat-dock').isVisible(), true, 'mobile Combat dock is visible');
    assert.ok(await mobilePage.locator('#combatDungeonQuick').isVisible(), 'mobile quick dungeon selector is visible');
    const fire = mobilePage.locator('.combat-dock-weaknesses button[data-weakness="Fire"]');
    await fire.click();
    assert.equal(await fire.getAttribute('aria-pressed'), 'true', 'mobile weakness chip updates the active filter');
    await mobilePage.locator('#combatDungeonQuick').selectOption('Castle');
    assert.equal(await mobilePage.locator('#combatDungeonQuick').inputValue(), 'Castle', 'mobile quick dungeon selector changes area');
    await mobilePage.screenshot({ path: path.join(output, 'mobile-combat.png'), fullPage: true });
    await goMobile(mobilePage, 'Today');
    const mobilePlanShortcut = mobilePage.locator('#bottomnav button[data-act="homeTab"][data-tab="Plan"]');
    assert.ok(await mobilePlanShortcut.isVisible(), 'mobile quick navigation exposes a direct Plan destination');
    assert.equal(await mobilePlanShortcut.getAttribute('aria-pressed'), 'true', 'Plan is selected by default on mobile');
    await mobilePlanShortcut.click();
    assert.equal(await mobilePlanShortcut.getAttribute('aria-pressed'), 'true', 'mobile Plan destination exposes its selected state');
    await mobilePage.locator('#main .daily-plan-date-nav').waitFor({ state: 'visible', timeout: 10000 });
    assert.ok(await mobilePage.locator('#main .daily-plan-reference-grid>.daily-plan-reference').count() >= 2, 'mobile Daily Plan keeps supporting planning material in collapsed references');
    assert.equal(await mobilePage.locator('#main .daily-plan-support-grid').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), 1, 'mobile supporting cards stack in one column');
    assert.equal(await mobilePage.locator('#main h3').filter({ hasText: 'What is happening' }).count(), 0, 'mobile Daily Plan does not show an empty datebook placeholder');
    const mobileSupportingCards = await mobilePage.locator('#main .daily-plan-reference-grid>.daily-plan-reference').evaluateAll(els => els.slice(0, 2).map(el => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y }; }));
    assert.ok(mobileSupportingCards.length === 2 && mobileSupportingCards[1].y > mobileSupportingCards[0].y && Math.abs(mobileSupportingCards[1].x - mobileSupportingCards[0].x) < 2, 'mobile supporting cards stack in a single column');
    assert.equal(await mobilePage.locator('details.daily-plan-candidate-accordion').evaluateAll(els => els.every(el => el.open)), true, 'mobile Afternoon and Evening activity checklists start expanded');
    await mobilePage.locator('#date').fill('2011-05-23');
    await mobilePage.locator('#date').press('Tab');
    await mobilePage.waitForTimeout(250);
    await mobilePage.locator('#plan-outlook > summary').click();
    assert.equal(await mobilePage.locator('#plan-outlook').evaluate(el => el.open), true, 'mobile outlook summary expands its reference section');
    await mobilePage.locator('.timeline-compact button[data-plan-preview="true"][data-date="2011-05-26"]').click();
    assert.ok(await mobilePage.locator('#main .daily-plan-preview-note').isVisible(), 'mobile seven-day outlook opens an inline Plan preview');
    assert.equal(await mobilePage.locator('#date').inputValue(), '2011-05-23', 'mobile date preview does not change the saved game date');
    assert.equal(await mobilePage.locator('.timeline-compact button[data-date="2011-05-26"]').getAttribute('aria-pressed'), 'true', 'mobile Plan preview marks the selected date');
    await mobilePage.locator('[data-act="planReturn"]').click();
    assert.equal(await mobilePage.locator('#main .daily-plan-preview-note').count(), 0, 'mobile Plan can return to the saved date');
    assert.ok(await mobilePage.locator('[role="progressbar"][aria-label$="activity checklist progress"]').count() > 0, 'mobile activity checklists expose accessible progress when candidates are indexed');
    const mobileActivityCheckboxLabel = await mobilePage.locator('[data-plan-check="true"]').first().getAttribute('aria-label');
    assert.match(mobileActivityCheckboxLabel || '', /^Mark .+ complete for .+ \(Afternoon\)$/, 'mobile activity checkboxes have item-specific accessible names');
    assert.ok(await mobilePage.locator('[data-plan-check="true"]').first().evaluate(el => el.parentElement.getBoundingClientRect().height >= 44), 'mobile activity checkbox label meets the 44px touch-target height');
    await mobilePage.locator('#date').fill('2011-08-23');
    await mobilePage.locator('#date').press('Tab');
    await mobilePage.waitForFunction(() => document.querySelector('#main .daily-plan-day-activities')?.innerText.includes('Beach outing and homework choice'), null, { timeout: 10000 });
    assert.ok(await mobilePage.locator('#main .daily-plan-day-activities').isVisible(), 'mobile Daily Plan displays a real date-specific activity when indexed');
    assert.equal(await mobilePage.locator('details.daily-plan-source-note').first().evaluate(el => el.open), false, 'mobile Afternoon/Evening schedule source starts collapsed');
    assert.ok(await mobilePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'mobile Daily Plan has no horizontal overflow');
    await mobilePage.emulateMedia({ reducedMotion: 'reduce' });
    const reducedMotionDuration = await mobilePage.locator('#backdrop').evaluate(el => parseFloat(getComputedStyle(el).transitionDuration));
    assert.ok(reducedMotionDuration <= 0.001, 'reduced-motion preference suppresses drawer transition');
    await mobilePage.screenshot({ path: path.join(output, 'mobile-daily-plan.png'), fullPage: true });
    await goMobile(mobilePage, 'Quests');
    assert.equal(await mobilePage.locator('.quest-tabs button.active').innerText(), 'Open', 'Quest Journal defaults to Open');
    assert.ok((await mobilePage.locator('#main').innerText()).toLowerCase().includes('quest'), 'mobile Quest Journal renders');
    assert.ok(await mobilePage.locator('.quest-sheet-row').count() > 0, 'mobile Quest Journal keeps all quest fields visible in stacked rows');
    assert.ok(await mobilePage.locator('.quest-sheet-cell[data-label="Your progress"] select').first().isVisible(), 'mobile Quest Journal exposes manual progress without opening a detail sheet');
    await goMobile(mobilePage, 'Inventory');
    assert.ok((await mobilePage.locator('#main h1').innerText()).toLowerCase().includes('inventory'), 'mobile Inventory renders');
    await goMobile(mobilePage, 'Rescue Tracker');
    assert.ok((await mobilePage.locator('#main').innerText()).includes('Upcoming and active rescues'), 'mobile Rescue Tracker renders');

    // The deployed service worker caches its complete allow-list and serves the app offline.
    const swInfo = await mobilePage.evaluate(async (cacheName) => {
      const registration = await Promise.race([
        navigator.serviceWorker.ready,
        new Promise((_, reject) => setTimeout(() => reject(new Error('Service worker readiness timed out')), 15000))
      ]);
      const keys = await caches.keys();
      const cache = await caches.open(cacheName);
      return { scope: registration.scope, keys, cached: (await cache.keys()).length };
    }, cacheName);
    assert.ok(swInfo.scope.endsWith(expectedScope), 'service worker scope is isolated to the candidate preview folder');
    assert.ok(swInfo.keys.includes(cacheName), 'candidate offline cache is installed');
    assert.ok(swInfo.cached >= 25, 'the offline cache contains the preview app and runtime assets');
    await mobilePage.reload({ waitUntil: 'domcontentloaded' });
    await mobilePage.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 15000 });
    await mobile.setOffline(true);
    await mobilePage.reload({ waitUntil: 'domcontentloaded', timeout: 30000 });
    await mobilePage.waitForFunction(() => document.body && !document.body.classList.contains('not-ready'), null, { timeout: 15000 });
    assert.equal(await mobilePage.locator('.version').innerText(), expectedVersion, 'the preview app reloads while offline');
    await mobile.setOffline(false);

    assert.deepEqual(errors, [], 'no uncaught browser JavaScript errors');
    console.log(JSON.stringify({
      result: 'passed',
      url,
      desktop: ['Calendar', 'Combat', 'Daily Plan', 'Quest Journal', 'Inventory', 'Rescue Tracker'],
      mobile: ['Calendar', 'Combat dock', 'weakness filter', 'quick dungeon selector', 'Daily Plan', 'Quest Journal', 'Inventory', 'Rescue Tracker'],
      savePersistence: 'date and rescue checklist survive reload',
      offline: { scope: swInfo.scope, cachedAssets: swInfo.cached, offlineReload: 'passed' },
      browserErrors: errors.length,
      screenshots: fs.readdirSync(output)
    }, null, 2));
    await desktop.close();
    await mobile.close();
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
