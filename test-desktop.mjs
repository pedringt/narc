import assert from 'node:assert/strict';
import fs from 'node:fs';

const app = fs.readFileSync(new URL('./day-desktop-app.js', import.meta.url), 'utf8');
// The desktop file must at least parse (a duplicate top-level declaration
// once blanked the page while every source check here still passed).
assert.doesNotThrow(() => new Function(app.replace(/^import [^\n]*\n/m, '')), 'day-desktop-app.js parses');
// Every path asks search engines not to list the site.
const vercel = JSON.parse(fs.readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'));
assert.deepEqual(vercel.headers.find((r) => r.source === '/(.*)').headers.filter((h) => h.key === 'X-Robots-Tag').map((h) => h.value), ['noindex, nofollow']);
assert.match(app, /mobileDetail:\s*\{\s*email:\s*true/, 'opening email should be visible on mobile');
assert.match(app, /show-detail/, 'mobile detail class should be applied by the app');
assert.match(app, /setMobileDetail\('messages', true\)/, 'message selection should open mobile detail');
assert.match(app, /setMobileDetail\('files', true\)/, 'file selection should open mobile detail');
assert.match(app, /markNotificationsRead\('messages', id\)/, 'reading a thread should reconcile notification unread state');
assert.match(app, /\['vendor', 'client', 'project', 'rework', 'audit', 'handoff', 'marcusDoc'\]\.filter\(\(id\) => fileVisible\(state, id\)\)/, 'task files stay visible after completion, and the engine decides which exist');
assert.match(app, /Your Visible Activity Index is available in the NARC app\./, 'the monitoring notice points at the NARC app');
assert.match(app, /Submit context, or leave the read as is\./, 'midmorning checkpoint should describe the concrete player action');
assert.match(app, /state\.flags\.loggedOffEarly/, 'end screen should distinguish early logoff');
assert.match(app, /The Loop is where your work shows up/, 'Dana should explain what The Loop is during onboarding');
assert.doesNotMatch(app, /completeTutorialTarget[\s\S]*?ui\.tutorialUnread = false;[\s\S]*?if \(step\.final\)/, 'advancing tutorial targets must not mark Dana read');
assert.match(app, /loop-task-actions/, 'The Loop should offer more than a single file action');
assert.match(app, /selectedArticle/, 'Browser should track an opened article');
assert.match(app, /browser-story/, 'Browser headlines should be interactive');
assert.match(app, /NARC SYSTEM UPDATE/, 'Focus Time adaptation should be visibly explained');
assert.match(app, /Your first work block was (low-input|highly visible) and the current activity record is mixed/, '11:20 assessment should show concrete evidence');

console.log('desktop integration checks passed');

assert.match(app, /Culture Champion nominations/, 'culture nomination email should exist in the one-day build');
assert.match(app, /NARC 2\.0: new capabilities/, 'NARC 2.0 rollout email should be restored');
assert.match(app, /chatOptions\(state, id\)/, 'idle message threads should offer optional conversations');
assert.match(app, /const NARC_REQUESTS = \['narcFirstReview', 'narcCheckpoint', 'priyaCase', 'luisCase', 'marcusCase', 'narcResponse', 'luisCalendar'\]/, 'coworker consequence choices should be handled in NARC');
assert.match(app, /narc-action-buttons/, 'NARC response buttons should be laid out in a dedicated action row');
assert.doesNotMatch(app, /renderQuietAction|workUntil|Advance to/, 'there is no skip-ahead action: the next beat lands on the next action (REDESIGN_SPEC Change 2)');

assert.match(app, /tutorialVisited/, 'tutorial progress should reconcile against apps actually visited');
assert.match(app, /while \(!ui\.tutorialDone\)/, 'tutorial should retire already-completed steps instead of leaving stale CTAs');
assert.match(app, /sendChat\(who, topic\)/, 'optional conversations should use paced chat delivery');
assert.match(app, /is typing/, 'message threads should show a typing indicator');
assert.match(app, /scrollThreadToBottom/, 'sending or opening a conversation should keep the latest messages in view');
assert.match(app, /pendingReplies/, 'chat replies should not appear immediately');
assert.match(app, /\['context', 'Attach context'\], \['accept', 'Acknowledge'\]/, "NARC's first review offers only Attach context or Acknowledge (REDESIGN_SPEC Change 5)");
assert.match(app, /eligible for Trusted Operator recognition/, 'NARC should say that accepting the assessment can improve standing');

assert.match(app, /unreadMessages/, 'ambient coworker messages should contribute to the Messages badge');
assert.match(app, /n\.thread === id/, 'each coworker row should surface unread ambient messages');
assert.match(app, /optional-chat\$\{typing \? ' is-waiting' : ''\}/, 'conversation starters should remain visible while a coworker is typing');
assert.match(app, /disabled: ''/, 'remaining conversation starters should be disabled while a coworker is typing');

assert.match(app, /function narcRisk\(/, 'NARC should expose a derived intervention-risk state');
assert.match(app, /NARC status/, 'persistent UI should name the NARC status directly');
assert.match(app, /Visible activity: \$\{state\.index\}\/100/, 'Visible Activity should include a denominator and plain-English band');
assert.match(app, /'SIGNAL'/, 'NARC details should name the observed signal');
assert.match(app, /'NARC SAYS'/, 'NARC details should separate the interpretation from the signal');
assert.match(app, /'IMPACT'/, 'NARC details should state the consequence');
assert.match(app, /Choose a response/, 'NARC details should make active decisions visually explicit');
assert.match(app, /Start a conversation/, 'optional social prompts remain available when no required interaction is active');
assert.match(app, /hasRequiredAction/, 'optional social prompts should be hidden while a required/tutorial action is active');
assert.match(app, /\['explain', 'Explain the pattern'\], \['ignore', 'Leave it'\]/, 'NARC 2.0 response offers Explain the pattern or Leave it');
assert.match(app, /RECENT NARC EVENTS/, 'NARC history should be presented as a categorized event timeline');
assert.match(app, /What NARC cannot see/, 'missing context should remain available behind progressive disclosure (#105)');
assert.match(app, /missing: /, 'every narcAssessment branch should define a missing-context line, not just some of them');
assert.match(app, /loop-urgency-track/, 'task deadlines should show an in-game-clock urgency indicator (#102)');
assert.match(app, /min left/, 'urgency indicator should be readable in plain minutes, not a raw fraction');
assert.match(app, /end-section-h', 'Your day'/, 'end screen should have a structured Your-day time section (#106)');
assert.match(app, /'NARC rank'/, 'end screen leads with NARC’s rank and the measured numbers (Change 8)');
assert.match(app, /end-section-h', 'People'/, 'end screen should have a structured People section (#106)');
assert.doesNotMatch(app, /'The contradiction'/, 'the sentence connecting the facts is gone; the screen ends on the question (Change 8)');

assert.match(app, /Quarterly employee pulse survey/, 'survey setup should exist before the survey conversation can unlock');
assert.match(app, /Compose work email/, 'Email should expose player-initiated outbound work actions');
assert.doesNotMatch(app, /\(\d+ min\)'\]/, 'request and task choices carry no minute labels (REDESIGN_SPEC Change 5)');
assert.match(app, /dispatch\(\{ do: 'page', id \}\)/, 'turning to an unread page is an engine action (REDESIGN_SPEC Change 3)');
assert.match(app, /btn\(f\.decision, 'btn primary', \(\) => dispatch\(\{ do: 'task', id \}\)\)/, 'the decision on a document is one unlabeled button, present from page one');
assert.doesNotMatch(app, /Skim it|Actually read it|Dig into what happened|30% increase buried/, 'files no longer narrate the answer or label the careful option');
assert.match(app, /requestChoices\(state, id\)/, 'the UI shows only the choices the engine allows, so a review can make NARC requests mandatory');
assert.match(app, /tick-review/, 'the Visible Activity meter shows the review line at 50');
assert.match(app, /tick-synthetic/, 'the Visible Activity meter shows the synthetic-activity line once NARC 2.0 is live');
assert.match(app, /Review opens in \$\{left\} min unless activity recovers\./, 'the grace window shows an in-game countdown');
assert.match(app, /notification-source/, 'notifications should render an explicit unread indicator');
assert.match(app, /primary-decision/, 'consequential NARC choices should have a stronger visual hierarchy');

// REDESIGN_SPEC Phase 3: evidence and cases
assert.match(app, /btn\('Compare with…'/, 'every line NARC saw can be compared with an opened artifact');
assert.match(app, /btn\('Endorse'/, 'coworker review observations are endorsed, not reported');
assert.doesNotMatch(app, /'report', 'Confirm the flag'|'blame'|'confirm', 'Confirm/, 'the old report/blame/confirm buttons are gone');
assert.match(app, /artifacts\(state\)/, 'the Compare picker lists only what the engine says the player has opened');
assert.doesNotMatch(app, /You found|Match found|That’s correct|Evidence found/i, 'a working comparison is never announced as correct');
assert.match(app, /'System log'/, 'Utilities has the system log that carries the transit alert');
assert.match(app, /state\.inbox\.forEach/, 'engine emails (headcount notices) reach the Email app');
assert.match(app, /No longer with Meridian/, 'a fired coworker’s thread goes quiet once it is announced');
assert.match(app, /noteWhatIsVisible\(\)/, 'what is on screen is recorded as seen for the Compare picker');
console.log('phase 3 desktop checks passed');

// Salvaged from #118
assert.match(app, /finalDelivered/, 'the final tutorial message is delivered as a toast like every earlier step');
assert.match(app, /toastQueue/, 'toasts queue instead of replacing each other');
assert.match(app, /TOAST_QUEUE_MAX/, 'the toast backlog is bounded');
assert.doesNotMatch(app, /els\.toasts\.replaceChildren\(toast\);\s*toastTimer = setTimeout\(\(\) => els\.toasts\.replaceChildren\(\), 6000\)/, 'the single-slot 6s replacement is gone');
console.log('toast queue checks passed');

// REDESIGN_SPEC Phase 4
assert.match(app, /'WHAT NARC READS'/, 'NARC shows its inputs by name (Change 7)');
assert.match(app, /NARC reads every 30 minutes\. A gap counts after 5 minutes\./, 'round constants, no weights');
assert.match(app, /next read \$\{clock\(state\.narc\.nextRead\)\}/, 'the next read time is visible, so gaming is a timing game');
assert.match(app, /'Run again'/, 'keepalive is repeatable (#126)');
assert.match(app, /function renderWellness\(/, 'a review opens with the wellness module (#125)');
assert.match(app, /complete\.disabled = true/, 'the module completes only after every step, and then closes');
assert.match(app, /e\.question/, 'the end screen ends on the question');
assert.match(app, /'Ledger'/, 'the end screen has the ledger');
assert.match(app, /end-bonus\$\{b\.earned \? ' earned' : ''\}/, 'bonuses show earned and greyed');
assert.match(app, /navigator\.clipboard\.writeText\(e\.summary\)/, 'Copy summary (#124)');
assert.match(app, /end-summary-fallback/, 'the summary has a selectable fallback');
assert.match(app, /try \{\s*const raw = window\.localStorage\.getItem/, 'replay hooks read localStorage inside try/catch');
assert.match(app, /'Previous session'/, 'the login screen shows the previous session');
console.log('phase 4 desktop checks passed');
