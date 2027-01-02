# Writes what the readers get: every line on the artboard, in order. Usage: python3 words.py ARTBOARD RUN_DIR
import re,html,sys,os,subprocess
here=os.path.dirname(os.path.abspath(__file__)); t=re.sub(r'<(script|helmet|style)[\s\S]*?</\1>','',open(sys.argv[1]).read())
L=[html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',m[1]))).strip() for m in re.findall(r'<(p|h[1-6]|li)\b[^>]*>([\s\S]*?)</\1>',t)]; L=[x for x in L if x]
i=L.index('There are ten parts to it.')
names=['The safety net','The cycle','The briefing','The toolbox','The notebook','The conductor','The checkpoint','The test drive','The final say','The dashboard']
if names[0] not in L: L[i+1:i+1]=names
d=sys.argv[2]; os.makedirs(d,exist_ok=True); open(here+'/lines.txt','w').write('\n'.join(L)+'\n'); open(d+'/copy.txt','w').write('=== The harness, round 9\n'+'\n'.join(L)+'\n')
subprocess.run(['python3','-I',here+'/../../../cs2/reader-check/number.py',d+'/copy.txt',d+'/copy_num.txt'],check=True)
