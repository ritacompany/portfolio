# Gates: style tools in FLORA

OWNS: research_notes/Personal branding rebus/STYLE-TOOLS.md, research_notes/Personal branding rebus/GATES-STYLE-TOOLS.md

Scope: a live check of every style-saving route and template he asked about, each with a verdict, and no generation.

- [x] G1: every tool he named has a row and a verdict (Recraft styles, Gemini styles, templates, anything like that)
  CHECK: node -e "const t=require('fs').readFileSync('STYLE-TOOLS.md','utf8');const need=['**Recraft styles**','**Gemini custom styles**','**Krea 2 LoRA**','**FLORA Elements**','**Midjourney style references**','## Templates (Techniques) that could help','**Icon Pack**','**3D Subject Render**','**Develop an Object**','## Critique inside FLORA'];const miss=need.filter(s=>!t.includes(s));if(miss.length){console.log('MISSING '+miss.join('|'));process.exit(1)}console.log('ROWS_OK')"
  EXPECT: ROWS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/research_notes/Personal branding rebus; path=36b082c292c9/16 entries; EXPECT=matched; output-sha256=dd324eeb067e07fc19e8abd5dd705af60dbddce479cbfc2ddfddef8e46380a63; output-bytes=8

- [x] G2: no dash punctuation and no prices on the page (his no budget talk rule)
  CHECK: node -e "const t=require('fs').readFileSync('STYLE-TOOLS.md','utf8');const bad=t.split('\n').filter(l=>/[\u2013\u2014]| -- |\\$[0-9]/.test(l));if(bad.length){console.log('BAD '+bad[0]);process.exit(1)}console.log('CLEAN_COPY')"
  EXPECT: CLEAN_COPY
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/research_notes/Personal branding rebus; path=36b082c292c9/16 entries; EXPECT=matched; output-sha256=49b96c185e6de35f051c66de7d2bb69c2576d71420a0299feb18cd54a549bd22; output-bytes=11

- [x] G3: each Live claim came from a live connector read this session (trainers, Recraft and Krea and Midjourney model searches, Nano Banana Pro params, Technique queries icon, object, style, material, 3D, match, consisten, skills list and the refine loop skill)
  EVIDENCE: flora_list_lora_trainers on ws_qd72zqvrb5k4ebs2y8ejxvb3gh8hwshf returned Krea 2 Trainer, Recraft Style Creator, Recraft Vector Style Creator; flora_list_models midjourney total 0; is2i-gemini-3-pro params resolution, image_urls, aspect_ratio, seed; flora_get_technique 3D Subject Render outputs the six named looks; Icon Pack output one 5:4 image; flora-refine-loop content names the free i2t judges and the image_urls trap

- [x] G4: the claim that today's gallery style files are in no repo branch was measured
  EVIDENCE: git grep for STYLES-METHOD, TASTE-NOTES and style tags across every remote branch of ritacompany/portfolio hit only README.md and PLAN-FLORA.md; git grep for rebus, nano banana, recraft and gpt image across every branch of ritacompany/swipe hit only editor/ vendor files

- [x] G5: no FLORA generation during this research
  EVIDENCE: every FLORA call this turn was a list, get or discover call; flora_create_generations was not called
