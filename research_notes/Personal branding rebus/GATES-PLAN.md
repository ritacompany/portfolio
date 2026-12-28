# Gates: FLORA plan for the rebus objects

OWNS: research_notes/Personal branding rebus/PLAN-FLORA.md, research_notes/Personal branding rebus/GATES-PLAN.md

Scope: a written plan that answers every ask in his 19 Dec message, with no generation until he approves it.

- [x] G1: the plan answers each ask (models used, why it looked like copies, critique method, templates, research owed, staged approval)
  CHECK: node -e "const t=require('fs').readFileSync('PLAN-FLORA.md','utf8');const need=['Nano Banana 3','not 3D','Scoring rules','Brand Consistency Audit','## FLORA templates worth using','## Research still owed','Nothing gets generated until'];const miss=need.filter(s=>!t.includes(s));if(miss.length){console.log('MISSING '+miss.join('|'));process.exit(1)}console.log('PLAN_SECTIONS_OK')"
  EXPECT: PLAN_SECTIONS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/research_notes/Personal branding rebus; path=36b082c292c9/16 entries; EXPECT=matched; output-sha256=a15f67214e09cc1ad4ad678fe7deb535cb39eda2fd0ce6748a07b6c44464587e; output-bytes=17

- [x] G2: the plan carries round 2's corrections (FAIL IF lists, Recraft Style Creator, Relighting and Studio Shot dropped)
  CHECK: node -e "const t=require('fs').readFileSync('PLAN-FLORA.md','utf8');const need=['FAIL IF','Recraft Style Creator','Relighting (cannot be steered','Studio Shot (never returns 1:1)'];const miss=need.filter(s=>!t.includes(s));if(miss.length){console.log('MISSING '+miss.join('|'));process.exit(1)}console.log('ROUND2_OK')"
  EXPECT: ROUND2_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/research_notes/Personal branding rebus; path=36b082c292c9/16 entries; EXPECT=matched; output-sha256=5cc9f08715834636e63592db9ab760bd72914d86503de18fdc66c6a1d91fbbfa; output-bytes=10

- [x] G3: no dash punctuation in the plan
  CHECK: node -e "const t=require('fs').readFileSync('PLAN-FLORA.md','utf8');const bad=t.split('\n').filter(l=>/[\u2013\u2014]| -- /.test(l));if(bad.length){console.log('DASH '+bad[0]);process.exit(1)}console.log('NO_DASHES')"
  EXPECT: NO_DASHES
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/research_notes/Personal branding rebus; path=36b082c292c9/16 entries; EXPECT=matched; output-sha256=ca13780770767db990cd748ae66ae57926715f6048823de2e223e30afb49f857; output-bytes=10

- [x] G4: no FLORA generation after he stopped the run (canvas still holds exactly the 24 first-run nodes)
  EVIDENCE: flora_list_canvas_nodes on prj_ns737zafgs98da716baebcmy158mcfaf after the plan was written returned total_estimate 24, the same 24 run ids saved before the stop

ABANDON: G5 today's style definitions read: the gallery artifact 8zEXKHpSxTLzU8DCUKcTki is on his other account and returns not found here; needs his Stage 0 choice

- [ ] G5: today's style definitions (gallery context files) read and folded into Stage 1
  EVIDENCE: pending
