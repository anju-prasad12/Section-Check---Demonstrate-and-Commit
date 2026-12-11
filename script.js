(function(){
  'use strict';
  var KEY = 'section-check-demonstrate-and-commit-v1';
  var PASS = 14, TOTAL = 20;

  var REFS = {
    READ:'Reading: Demonstrating and Committing',
    CARD:'Demonstration and Commitment Card',
    LAB1:'Lab: Rehearse Cold',
    LAB2:'Lab: Close the Rulebook, Write the Plan',
    RULE:'Rulebook Section: Demonstrate and Commit'
  };
  var TOPICS = {
    ORDER:'Run the demonstration in order',
    EVID:'Show honest evidence',
    ANSWER:'Answer reviewer questions',
    PLAN:'Write a realistic 90-day plan',
    COMMIT:'Checker, triggers and Rulebook'
  };
  var ORDER = ['ORDER','EVID','ANSWER','PLAN','COMMIT'];

  var BANK = [
    /* ---------- ORDER ---------- */
    { c:'ORDER', type:'Ordering', d:'Medium',
      A:{ q:'Which order is right for a demonstration?',
          o:['Task and standard → new input → live run → checkpoint → result and evidence → limits',
             'Live run → task and standard → limits → checkpoint → evidence',
             'New input → live run → result → task and standard → limits',
             'Evidence → limits → live run → checkpoint → task and standard'],
          why:'Missing standard: the order. The reviewer must know what “correct” means before the run, the checkpoint follows the run, and the limits come at the end.', ref:'READ' },
      B:{ s:'Sunil has 10 minutes for his demonstration.',
          q:'Which time plan fits best?',
          o:['1 min task and standard, 1 min new input, 2 min run, 2 min checkpoint, 1 min result, 1.5 min test log, 1.5 min limits',
             '6 min explaining how AI works, 4 min live run',
             '8 min showing old outputs, 2 min limits',
             '10 min live run, with no time for the checkpoint or limits'],
          why:'Missing standard: every part of the demonstration needs time, especially the checkpoint, the evidence and the limits.', ref:'CARD' } },

    { c:'ORDER', type:'Scenario choice', d:'Easy',
      A:{ s:'Neha starts her demonstration by pasting the new input into the AI tool before saying anything.',
          q:'What has she missed?',
          o:['Explaining the task and her standard first',
             'Showing a different AI tool',
             'Asking the reviewer to leave the room',
             'Reading out the whole instruction set'],
          why:'Missing standard: without the task and standard, the reviewer cannot judge whether the output is correct.', ref:'READ' },
      B:{ s:'Ravi runs his method. The output looks fine, so he says “Done” and moves on to his limits.',
          q:'What has he missed?',
          o:['The checkpoint: checking the output against the issue register where the reviewer can see',
             'Running the method two more times',
             'Explaining how the AI tool was built',
             'Asking the reviewer for an easier input'],
          why:'Missing control: the checkpoint. It shows a person is checking, not just the tool.', ref:'READ' } },

    { c:'ORDER', type:'Next best action', d:'Medium',
      A:{ s:'The reviewer gives Imran a practice stock sheet with one count missing.',
          q:'What should Imran do?',
          o:['Point out the missing count, run the method, and show that it writes “Missing” instead of guessing',
             'Ask the reviewer for a complete sheet',
             'Fill in a likely number before running it',
             'Leave that row out without saying anything'],
          why:'Missing control: the rule for incomplete input. Showing it in action is strong evidence the method is safe.', ref:'LAB1' },
      B:{ s:'Asha’s practice notes include an event that is not on the approved event list.',
          q:'What should Asha do?',
          o:['Say it is outside her limits, stop for that event, and explain that the coordinator decides',
             'Let the tool give it a date',
             'Remove it quietly so the output looks clean',
             'Ask the reviewer to change the notes'],
          why:'Missing limit: events off the approved list are outside the method. Stopping and naming who decides is the right move.', ref:'LAB1' } },

    { c:'ORDER', type:'Error spotting', d:'Hard',
      A:{ s:'Meena practised many times with the exact input she guessed the reviewer would use.',
          q:'What is the problem?',
          o:['Practising the assessed input shows memory, not a working method. She should practise with different practice inputs.',
             'There is no problem. Practice always helps.',
             'It is fine, as long as she does not tell anyone.',
             'It is fine, as long as the output is correct.'],
          why:'Missing standard: the demonstration tests the method on a new input. Rehearsing the real input defeats that.', ref:'LAB1' },
      B:{ s:'Karan’s AI tool will not load during his demonstration. He shows an old screenshot and says it is from today.',
          q:'What is the problem?',
          o:['It is dishonest. He should say the tool is down, walk through his steps by hand, and show his test log.',
             'Nothing, if the screenshot is correct.',
             'He should have cancelled the demonstration.',
             'He should have switched to any other AI tool.'],
          why:'Missing control: honest evidence. Calmly explaining and showing the steps by hand is acceptable. Pretending is not.', ref:'READ' } },

    /* ---------- EVID ---------- */
    { c:'EVID', type:'Evidence selection', d:'Medium',
      A:{ q:'Which evidence best shows a method was properly tested?',
          o:['A test log with three different inputs, one failed run, the fix and the re-run',
             'One perfect output from last week',
             'A friend saying that it works',
             'A screenshot of the AI tool’s home page'],
          why:'Missing evidence: a test log with a failure and a fix shows real testing. One good output can be luck.', ref:'READ' },
      B:{ s:'The reviewer asks Priya for proof that her checkpoint works.',
          q:'What is the best evidence?',
          o:['A logged run where the checkpoint caught a mistake, and what she did about it',
             'Saying “I always check carefully”',
             'An output with no notes',
             'A long instruction set'],
          why:'Missing evidence: a recorded catch proves the checkpoint does its job. A promise does not.', ref:'READ' } },

    { c:'EVID', type:'Scenario choice', d:'Medium',
      A:{ s:'The night before his demonstration, Imran changed one instruction line but did not test it.',
          q:'Which version should he show?',
          o:['The version he tested, and mention the change as a next step',
             'The new version, because it is better',
             'The new version, and say it was tested',
             'Both, mixed together'],
          why:'Missing evidence: only a tested version has evidence behind it.', ref:'READ' },
      B:{ s:'Asha’s test log has one run where the output was not saved.',
          q:'What should she say?',
          o:['That the output was not saved, and count only the runs she can show',
             'That it passed, because she remembers it did',
             'Make a new output now and call it the old one',
             'Remove that run from the log'],
          why:'Missing evidence: memory is not evidence. Being clear about a gap keeps the rest of the log believable.', ref:'READ' } },

    { c:'EVID', type:'Error spotting', d:'Medium',
      A:{ s:'Priya demonstrates method v1.2, but her test log is for v1.0.',
          q:'What is the problem?',
          o:['The versions do not match, so her evidence does not cover what she is showing',
             'Nothing, because newer versions are always better',
             'Only the date of the test matters, not the version',
             'Test logs do not need version numbers'],
          why:'Missing control: version matching. She should show v1.0, or test v1.2 before showing it.', ref:'CARD' },
      B:{ s:'Ravi removes a failed run from his test log before the demonstration.',
          q:'What is the problem?',
          o:['It makes his testing look stronger than it is. He should show the failed run and the fix.',
             'Nothing, because the method works now',
             'He should remove all the runs instead',
             'It is fine if the reviewer does not ask'],
          why:'Missing evidence: a failed run and its fix is proof of real testing. Hiding it removes that proof.', ref:'READ' } },

    { c:'EVID', type:'Next best action', d:'Easy',
      A:{ s:'After the demonstration, the reviewer asks Meena to leave her evidence.',
          q:'What should she hand over?',
          o:['Her method record, test log and today’s output, all with the same version',
             'Only today’s output, because it passed',
             'Everything, including a real workshop register she used once',
             'Nothing, because she already showed it'],
          why:'Missing evidence: matching records let the reviewer check later. Real records must never be shared.', ref:'READ' },
      B:{ s:'The reviewer asked Karan a question he could not answer.',
          q:'What should he do after the demonstration?',
          o:['Write the question down, find the answer, and update his method record if needed',
             'Forget it, since the demonstration is over',
             'Send the reviewer a guess later',
             'Ask a friend to answer for him'],
          why:'Missing control: learning from review. Reviewer questions show what the record still needs.', ref:'LAB1' } },

    /* ---------- ANSWER ---------- */
    { c:'ANSWER', type:'Scenario choice', d:'Medium',
      A:{ s:'The reviewer asks Asha: “Which parts did the tool make, and which did you decide?”',
          q:'Which answer is best?',
          o:['“The tool drafted the table. I decided which events to include and when it was ready, and I checked every date against the list.”',
             '“The AI did all of it.”',
             '“I did all of it myself.”',
             '“The AI is very accurate, so it does not matter.”'],
          why:'Missing standard: answers must separate what the tool made from what you decided and checked.', ref:'READ' },
      B:{ s:'The reviewer asks Ravi: “How do you know this output is correct?”',
          q:'Which answer is best?',
          o:['“I checked every ‘missing’ mark against the issue register, and they all matched.”',
             '“The AI tool is very good.”',
             '“It looks right to me.”',
             '“I have used it many times.”'],
          why:'Missing evidence: a good answer names what was checked and against what.', ref:'READ' } },

    { c:'ANSWER', type:'Scenario choice', d:'Hard',
      A:{ s:'The reviewer asks Asha about attendance numbers. She is not sure they are right.',
          q:'Which answer is best?',
          o:['“I am not sure. The numbers come from the notes, and I would check them with the coordinator before relying on them.”',
             '“They are definitely correct.”',
             '“That is not important.”',
             '“The AI checked them.”'],
          why:'Missing standard: say what is uncertain and how you would check it. A confident guess is weaker.', ref:'READ' },
      B:{ s:'The reviewer asks Ravi: “Why does your checkpoint come at that step?”',
          q:'Which answer is best?',
          o:['“Because after that, the summary goes to the instructor, and a wrong mark could wrongly blame a trainee.”',
             '“Because the reading said so.”',
             '“Because it is the easiest place to check.”',
             '“Because the AI suggested it.”'],
          why:'Missing standard: the checkpoint sits just before the costliest mistake. A good answer names that mistake.', ref:'READ' } },

    { c:'ANSWER', type:'Error spotting', d:'Medium',
      A:{ s:'The reviewer asks Karan: “When should this method not be used?” He says, “It works for everything.”',
          q:'What is missing from his answer?',
          o:['His limits: inputs to exclude, when to stop, and who decides those cases',
             'The name of his AI tool',
             'How long the method takes',
             'Nothing. Confidence is good.'],
          why:'Missing limit: every method has conditions where it must not be used.', ref:'READ' },
      B:{ s:'Asked how she checked the output, Neha says: “The tool checked its own work.”',
          q:'What is wrong with her answer?',
          o:['A checkpoint is a person’s check. She should say who checked, and against what.',
             'Nothing, if the tool is reliable.',
             'She should have used two AI tools.',
             'She should not mention checking at all.'],
          why:'Missing control: human checking. The tool cannot be its own checkpoint.', ref:'READ' } },

    { c:'ANSWER', type:'Recall', d:'Easy',
      A:{ q:'Good answers to reviewer questions keep which four things separate?',
          o:['What the tool made, what you decided, what you checked, and what is still uncertain',
             'What you liked, what was hard, what was easy, and what was fun',
             'The input, the tool, the time taken, and the date',
             'Your name, your trade, your college, and your checker'],
          why:'These four parts show the reviewer exactly where a person was responsible.', ref:'READ' },
      B:{ q:'What is the best response when you do not know the answer to a reviewer’s question?',
          o:['Say you are not sure, say what you do know, and say how you would check it',
             'Guess confidently',
             'Change the subject',
             'Say the question is not important'],
          why:'Being honest about uncertainty, and how you would resolve it, is a strong answer.', ref:'READ' } },

    /* ---------- PLAN ---------- */
    { c:'PLAN', type:'Error spotting', d:'Easy',
      A:{ s:'Imran’s 90-day plan says: “I will use AI for all my work every day.”',
          q:'What is the problem?',
          o:['It is too broad. It should name one or two tested tasks, with a cadence he can keep.',
             'It is not broad enough.',
             'It should say “every hour”.',
             'Nothing. More use is better.'],
          why:'Missing standard: a plan must be specific enough for a checker to review.', ref:'LAB2' },
      B:{ s:'Meena’s training-record task happens once a week. Her plan says “every day”, to look keen.',
          q:'What should she change?',
          o:['Make the cadence once a week, to match the task',
             'Keep “every day”, because it looks better',
             'Write “whenever possible”',
             'Remove the cadence completely'],
          why:'Missing standard: a realistic cadence matches how often the task really happens.', ref:'LAB2' } },

    { c:'PLAN', type:'Evidence selection', d:'Medium',
      A:{ q:'Which evidence line is best for a 90-day plan?',
          o:['“Each week: the output, what I checked, any mistake and fix, and the time taken.”',
             '“I will remember how it went.”',
             '“Screenshots sometimes.”',
             '“My friends will tell me if it is wrong.”'],
          why:'Missing evidence: specific records kept every time let a checker see progress.', ref:'LAB2' },
      B:{ s:'Karan wants to put three tasks in his plan. He has tested a method for only one of them.',
          q:'What should his plan include?',
          o:['The tested task, or the tested task plus one he will test before using',
             'All three, because he will test them later',
             'All three, without mentioning testing',
             'None, until he has tested all three'],
          why:'Missing evidence: a plan should only use tested methods, or say when the testing will happen.', ref:'LAB2' } },

    { c:'PLAN', type:'Scenario choice', d:'Medium',
      A:{ s:'Priya’s plan starts on 4 January 2027.',
          q:'When are her three reviews?',
          o:['Around 3 February, 5 March and 4 April (day 30, 60 and 90)',
             'Only on 4 April, at the end',
             'Whenever her checker is free',
             'Every day for 90 days'],
          why:'Missing control: fixed review dates at day 30, 60 and 90 give three chances to fix problems.', ref:'CARD' },
      B:{ s:'Ravi’s plan starts on 8 January 2027.',
          q:'When are his three reviews?',
          o:['Around 7 February, 9 March and 8 April (day 30, 60 and 90)',
             'Only on 8 April, at the end',
             'At the end of each month, if there is time',
             'There is no need for reviews if the method works'],
          why:'Missing control: fixed review dates at day 30, 60 and 90 give three chances to fix problems.', ref:'CARD' } },

    { c:'PLAN', type:'Next best action', d:'Hard',
      A:{ s:'Imran’s plan says: “This method will save me 20 minutes a week.”',
          q:'When can he make that claim?',
          o:['After comparing his logged run times with his baseline at the reviews',
             'Now, because it feels faster',
             'After one quick run',
             'When his friend agrees'],
          why:'Missing evidence: a time saving needs the baseline and logged results.', ref:'LAB2' },
      B:{ s:'At the day-30 review, Asha’s checker finds no evidence saved for two of the weeks.',
          q:'What is the best next step?',
          o:['Record the gap honestly, start saving every run again, and agree with the checker what to check next time',
             'Make up the missing records',
             'Drop the plan completely',
             'Skip the review and try again at day 60'],
          why:'Missing evidence: gaps are recorded, not hidden. The plan continues with a fix.', ref:'LAB2' } },

    /* ---------- COMMIT ---------- */
    { c:'COMMIT', type:'Scenario choice', d:'Easy',
      A:{ s:'Asha wrote her friend’s name as her checker. She has not asked the friend yet.',
          q:'What should she do?',
          o:['Ask first, and only write the name once the friend agrees',
             'Keep the name and ask later',
             'Write “to be decided”',
             'Check her own work instead'],
          why:'Missing control: an agreed checker. A checker who has not agreed will not check anything.', ref:'LAB2' },
      B:{ s:'The club coordinator agrees to be Karan’s checker.',
          q:'What should Karan tell them?',
          o:['Exactly what they will look at, and the review dates',
             'Nothing. They will work it out.',
             'That they should fix any mistakes for him',
             'Only his initials'],
          why:'Missing control: a checker can only help if they know what to look at and when.', ref:'LAB2' } },

    { c:'COMMIT', type:'Next best action', d:'Medium',
      A:{ s:'In week 6, Ravi’s instructor says AI tools are no longer allowed for tool-room records.',
          q:'What should Ravi do?',
          o:['Stop using the method straight away, do the task by hand, and tell his checker',
             'Finish the 90 days first',
             'Keep using it quietly',
             'Ask a friend to run it for him'],
          why:'Missing limit: permission comes first. The permission trigger says to stop at once.', ref:'LAB2' },
      B:{ s:'Priya’s college now allows only one approved AI tool. Her method uses a different tool.',
          q:'What should Priya do?',
          o:['Stop using her tool, check which tool is approved, and re-test her method on it before using it',
             'Keep using her tool, since the method is tested',
             'Use the approved tool straight away without testing',
             'Stop doing the task completely'],
          why:'Missing control: a change of tool means a re-test before use.', ref:'LAB2' } },

    { c:'COMMIT', type:'Next best action', d:'Medium',
      A:{ s:'A stock sheet arrives with trainees’ phone numbers on it.',
          q:'What should Imran do?',
          o:['Not put it into any tool, ask for a clean copy, and note it in his log',
             'Paste it in and remove the numbers inside the tool',
             'Use it, because it is only one week',
             'Ask the AI tool to keep the numbers private'],
          why:'Missing limit: personal data never goes into the tool. The data-risk trigger says stop.', ref:'RULE' },
      B:{ s:'Asha’s club notes say why one member missed the event, including a health reason.',
          q:'What should she do?',
          o:['Not put the notes into the tool, and ask for a version without personal details',
             'Paste them in, because the reason is short',
             'Remove the member’s name only, and paste the rest',
             'Ask the tool to ignore that line'],
          why:'Missing limit: health details are personal data, so they never go into the tool.', ref:'RULE' } },

    { c:'COMMIT', type:'Error spotting', d:'Hard',
      A:{ s:'Two re-tests of Neha’s method fail after the AI tool was updated, and she cannot fix it.',
          q:'What should she do?',
          o:['Retire the method for now, go back to doing the task by hand, record why, and keep her old evidence',
             'Keep using it, since it worked before',
             'Delete her old evidence and start fresh',
             'Ask the reviewer to pass it anyway'],
          why:'Missing control: the retire trigger. Retiring a method that no longer works is a responsible decision.', ref:'LAB2' },
      B:{ s:'Karan rewrote his earlier MC3 Rulebook section so it matches his new rules.',
          q:'What is the problem?',
          o:['Earlier sections must be kept as they were. He should add a new section or version and refer back to the old one.',
             'Nothing. The Rulebook should always look tidy.',
             'He should delete the MC3 section completely.',
             'He should copy his MC4 rule into every section.'],
          why:'Missing control: version history. Earlier Rulebook sections are kept and linked, never overwritten.', ref:'RULE' } }
  ];

  /* ---------- Look and feel per skill ---------- */
  var ICON = {
    ORDER:'<path d="M9 5h11M9 12h11M9 19h11"/><path d="M4 4.5h1v3M4 11h2l-2 2.5h2M4 17.5h2v4H4M4 19.5h2"/>',
    EVID:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8.5 14.5l2.5 2.5 4.5-4.5"/>',
    ANSWER:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5"/><path d="M12 16h.01"/>',
    PLAN:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8 14h3M8 17h6"/>',
    COMMIT:'<circle cx="9" cy="8" r="4"/><path d="M2.5 20a6.5 6.5 0 0 1 11.5-4"/><path d="M15 18l2 2 4-4.5"/>'
  };
  var COLOR = { ORDER:'var(--royal)', EVID:'var(--teal)', ANSWER:'var(--pink)', PLAN:'var(--gold)', COMMIT:'var(--violet)' };
  var DIFF = { Easy:'var(--green)', Medium:'var(--gold)', Hard:'var(--red)' };
  function svg(p){ return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>'; }
  var I_OK = '<path d="M5 12.5l4.5 4.5L19 7.5"/>', I_NO = '<path d="M6 6l12 12M18 6L6 18"/>',
      I_BOOK = '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
      I_SCENE = '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>';

  /* ---------- State ---------- */
  var store = {};
  try{ store = JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ store = {}; }
  store.attempts = store.attempts || [];
  function persist(){ try{ localStorage.setItem(KEY, JSON.stringify(store)); }catch(e){} }

  var run = null;   // {form, items:[{slot,item,order,pick,checked}], max, done}
  var view = 'intro', vi = 0;
  var $ = function(id){ return document.getElementById(id); };

  function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function score(){ return run ? run.items.filter(function(r){return r.checked && r.pick===0;}).length : 0; }

  /* ---------- Cover ---------- */
  function drawStart(){
    var n = store.attempts.length;
    if(!n){ $('bestLine').textContent=''; return; }
    var best = Math.max.apply(null, store.attempts.map(function(a){return a.score;}));
    var passed = store.attempts.some(function(a){return a.score>=PASS;});
    $('bestLine').textContent = 'Tries so far: '+n+'. Best score: '+best+' out of 20'+(passed?' (passed).':'.');
  }
  function drawSkills(){
    $('skillList').innerHTML = ORDER.map(function(c,i){
      return '<li style="--c:'+COLOR[c]+'"><span class="si">'+svg(ICON[c])+'</span><span class="sn">SKILL '+(i+1)+' &middot; 4 Qs</span>'+esc(TOPICS[c])+'</li>';
    }).join('');
  }

  function begin(){
    var form = (store.attempts.length % 2 === 0) ? 'A' : 'B';
    var items = [];
    ORDER.forEach(function(c){
      shuffle(BANK.filter(function(s){ return s.c===c; })).forEach(function(slot){
        items.push({ slot:slot, item:slot[form], order:shuffle([0,1,2,3]), pick:null, checked:false });
      });
    });
    run = { form:form, items:items, max:0, done:false };
  }

  /* ---------- Pages ---------- */
  function go(v, i){
    view = v; if(typeof i==='number') vi = i;
    $('p-intro').hidden = v!=='intro';
    $('p-q').hidden = v!=='q';
    $('p-result').hidden = v!=='result';
    if(v==='q') drawQ();
    drawFoot();
    window.scrollTo(0,0);
  }

  function drawFoot(){
    var next = $('nextBtn'), lab = $('nextLabel'), done = run ? run.items.filter(function(r){return r.checked;}).length : 0;
    $('deckFill').style.width = (view==='result' ? 100 : done/TOTAL*100)+'%';
    next.hidden = false; next.disabled = false; next.classList.remove('check');
    $('liveScore').hidden = !run || view==='intro';
    $('liveScoreN').textContent = score()+' / '+done;
    if(view==='intro'){
      $('deckCount').textContent = 'Start';
      lab.textContent = (run && !run.done && done) ? 'Continue' : 'Start the check';
    } else if(view==='q'){
      var r = run.items[vi];
      $('deckCount').textContent = 'Question '+(vi+1)+' of '+TOTAL;
      if(!r.checked){
        lab.textContent = 'Check answer'; next.classList.add('check');
        next.disabled = r.pick===null;
      } else {
        lab.textContent = vi===TOTAL-1 ? 'See my result' : 'Next question';
      }
    } else {
      $('deckCount').textContent = 'Result';
      next.hidden = true;
    }
  }

  /* ---------- Question ---------- */
  function drawQ(){
    var r = run.items[vi], it = r.item, c = r.slot.c;
    var card = $('qCard');
    card.style.setProperty('--c', COLOR[c]);
    card.style.animation='none'; void card.offsetWidth; card.style.animation='';
    $('qCount').textContent = 'Question '+(vi+1)+' of '+TOTAL;
    $('qBadge').innerHTML = svg(ICON[c]);
    var tp = $('qTopic'); tp.style.setProperty('--c', COLOR[c]); tp.innerHTML = svg(ICON[c])+esc(TOPICS[c]);
    $('qType').textContent = r.slot.type;
    var df = $('qDiff'); df.textContent = r.slot.d; df.style.setProperty('--dc', DIFF[r.slot.d]);

    $('qDots').innerHTML = run.items.map(function(x,k){
      var cl = (x.checked ? (x.pick===0?'ok':'no') : '') + (k===vi?' cur':'');
      return '<li class="'+cl+'" title="Question '+(k+1)+'"></li>';
    }).join('');

    $('qScene').innerHTML = it.s ? '<p class="scene-box">'+svg(I_SCENE)+'<span>'+esc(it.s)+'</span></p>' : '';
    $('qText').textContent = it.q;
    var fs = $('qOpts');
    fs.className = 'opts'+(r.checked?' locked':'');
    fs.innerHTML = '<legend class="sr">Choose one answer</legend>';
    r.order.forEach(function(oi,pos){
      var lab = document.createElement('label');
      lab.innerHTML = '<input type="radio" name="opt" value="'+oi+'"'+(r.pick===oi?' checked':'')+(r.checked?' disabled':'')+'>'+
        '<span class="k">'+'ABCD'[pos]+'</span><span class="t">'+esc(it.o[oi])+'</span>';
      lab.querySelector('input').addEventListener('change', function(){ r.pick = oi; drawFoot(); });
      fs.appendChild(lab);
    });
    if(r.checked) markAnswers(r); else { $('qFb').hidden = true; $('qFb').innerHTML=''; }
    $('qText').focus({preventScroll:true});
  }

  function markAnswers(r){
    var it = r.item, ok = r.pick===0;
    [].slice.call($('qOpts').querySelectorAll('label')).forEach(function(lab){
      var v = +lab.querySelector('input').value;
      if(v===0){ lab.classList.add('right'); lab.insertAdjacentHTML('beforeend','<span class="mark">'+svg(I_OK)+'Right answer</span>'); }
      else if(v===r.pick){ lab.classList.add('wrong'); lab.insertAdjacentHTML('beforeend','<span class="mark">'+svg(I_NO)+'Your answer</span>'); }
    });
    var fb = $('qFb');
    fb.className = 'fb '+(ok?'ok':'no');
    fb.innerHTML = '<span class="fi">'+svg(ok?I_OK:I_NO)+'</span><div>'+
      (ok ? '<h3>Correct</h3><p>'+esc(it.why)+'</p>'
          : '<h3>Not quite</h3><p><b>The right answer:</b> '+esc(it.o[0])+'</p><p>'+esc(it.why)+'</p>'+
            '<p><span class="review">'+svg(I_BOOK)+'Review: <b>'+esc(REFS[it.ref])+'</b></span></p>')+
      '</div>';
    fb.hidden = false;
  }

  function check(){
    var r = run.items[vi]; if(r.pick===null) return;
    r.checked = true;
    run.max = Math.max(run.max, Math.min(vi+1, TOTAL-1));
    drawQ(); drawFoot();
    $('nextBtn').focus();
  }

  /* ---------- Result ---------- */
  function result(){
    var s = score(), pass = s >= PASS;
    if(!run.done){
      run.done = true;
      store.attempts.push({ form:run.form, score:s, date:new Date().toISOString() });
      persist();
    }
    $('rScore').textContent = s;
    var ring = $('rRing'); ring.className = 'ring'+(pass?' pass':''); ring.style.setProperty('--p', s/TOTAL*100);
    var v = $('rVerdict'); v.innerHTML = svg(pass?I_OK:I_BOOK)+(pass ? 'Passed' : 'Not yet'); v.className = 'verdict'+(pass?' pass':'');
    $('rMsg').textContent = pass
      ? 'Well done. You scored 70 percent or more. You can try again any time to practise.'
      : 'You need 14 to pass. Look at the skills below, review the pages named, then try again. Your next try has new questions.';

    var best = Math.max.apply(null, store.attempts.map(function(a){return a.score;}));
    var tiles = [
      { c:'var(--green)', i:I_OK, n:s, l:'Correct' },
      { c:'var(--red)', i:I_NO, n:TOTAL-s, l:'To review' },
      { c:'var(--royal)', i:'<path d="M19 5L5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>', n:Math.round(s/TOTAL*100)+'%', l:'Score' },
      { c:'var(--gold)', i:'<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>', n:best, l:'Best (try '+store.attempts.length+')' }
    ];
    $('rStats').innerHTML = tiles.map(function(t){
      return '<div class="stat" style="--c:'+t.c+'"><span class="sti">'+svg(t.i)+'</span><b>'+t.n+'</b><span>'+t.l+'</span></div>';
    }).join('');

    var tl = $('rTopics'); tl.innerHTML='';
    ORDER.forEach(function(c){
      var rs = run.items.filter(function(r){return r.slot.c===c;});
      var got = rs.filter(function(r){return r.pick===0;}).length;
      var refs = [];
      rs.forEach(function(r){ if(r.pick!==0 && refs.indexOf(r.item.ref)<0) refs.push(r.item.ref); });
      var li = document.createElement('li');
      li.style.setProperty('--c', COLOR[c]);
      li.innerHTML = '<span class="ti">'+svg(ICON[c])+'</span><span class="tn">'+esc(TOPICS[c])+'</span><span class="ts">'+got+' of '+rs.length+'</span>'+
        '<span class="tbar"><span style="width:'+(got/rs.length*100)+'%"></span></span>'+
        (refs.length ? '<span class="tr">Review: '+refs.map(function(k){return esc(REFS[k]);}).join('; ')+'</span>' : '');
      tl.appendChild(li);
    });

    var missed = run.items.filter(function(r){return r.pick!==0;});
    $('rMissed').innerHTML = missed.map(function(r){
      return '<li>'+(r.item.s?esc(r.item.s)+' ':'')+esc(r.item.q)+'<span class="ans">Right answer: '+esc(r.item.o[0])+'</span></li>';
    }).join('');
    $('rMissedWrap').hidden = !missed.length;
    drawStart();
    go('result');
    $('rH').focus({preventScroll:true});
  }

  /* ---------- Navigation ---------- */
  function showCover(){
    $('deck').hidden = true; $('deckFoot').hidden = true; $('liveScore').hidden = true; $('cover').hidden = false;
    drawStart(); window.scrollTo(0,0);
  }
  function onNext(){
    if(view==='intro'){
      if(!run || run.done) begin();
      go('q', run.max);
    } else if(view==='q'){
      if(!run.items[vi].checked){ check(); return; }
      if(vi < TOTAL-1) go('q', vi+1); else result();
    }
  }
  function onBack(){
    if(view==='q'){ if(vi>0) go('q', vi-1); else go('intro'); }
    else if(view==='result') go('q', TOTAL-1);
    else showCover();
  }
  function openDeck(){
    $('cover').hidden = true; $('deck').hidden = false; $('deckFoot').hidden = false;
    go('intro');
  }

  $('startBtn').addEventListener('click', openDeck);
  $('nextBtn').addEventListener('click', onNext);
  $('backBtn').addEventListener('click', onBack);
  $('againBtn').addEventListener('click', function(){ begin(); go('q', 0); });
  $('homeBtn').addEventListener('click', function(){ run = null; view = 'intro'; showCover(); });
  document.addEventListener('keydown', function(e){
    if($('deck').hidden || view!=='q') return;
    var k = e.key.toLowerCase(), idx = 'abcd'.indexOf(k);
    if(idx>=0 && !run.items[vi].checked && !e.ctrlKey && !e.metaKey && !e.altKey){
      var inp = $('qOpts').querySelectorAll('input')[idx];
      if(inp){ inp.checked = true; inp.dispatchEvent(new Event('change')); inp.focus(); }
    }
  });

  drawSkills();
  drawStart();
})();
