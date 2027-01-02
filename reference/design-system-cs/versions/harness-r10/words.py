# Every line on the picked artboard, as the canvas guard reads them. Usage: python3 words.py RUN_DIR
import re,html,sys,os,subprocess
here=os.path.dirname(os.path.abspath(__file__)); d=sys.argv[1]; os.makedirs(d,exist_ok=True); out=[]; everything=[]
for k in 'a':
    t=re.sub(r'<(script|helmet|style)[\s\S]*?</\1>','',open(f'{here}/harness-{k}.dc.html').read())
    L=[html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',m[1]))).strip() for m in re.findall(r'<(p|h[1-6]|li)\b[^>]*>([\s\S]*?)</\1>',t)]; L=[x for x in L if x]
    out+=[f'=== {k}']+L; everything+=L
open(here+'/lines.txt','w').write('\n'.join(everything)+'\n'); open(d+'/copy.txt','w').write('\n'.join(out)+'\n')
subprocess.run(['python3','-I',here+'/../../../cs2/reader-check/number.py',d+'/copy.txt',d+'/copy_num.txt'],check=True)
