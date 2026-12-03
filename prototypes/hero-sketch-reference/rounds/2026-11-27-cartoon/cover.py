import re,sys
exec(open('items.py').read());T=re.sub(r'\s+',' ',open('feedback.txt').read()).strip()
def uncovered(items):
    mask=[False]*len(T);bad=[]
    for it in items:
        for q in it[3]:
            q=re.sub(r'\s+',' ',q).strip();a=T.find(q)
            if a<0: bad.append((it[0],q[:60]))
            else: mask[a:a+len(q)]=[True]*len(q)
    out=[];run=''
    for ch,m in zip(T+' ',mask+[True]):
        if not m: run+=ch
        else:
            if len(re.findall(r"[A-Za-z']+",run))>=4: out.append(run.strip())
            run=''
    return bad,out
bad,out=uncovered(I)
if sys.argv[1]=='control':
    ok=bool(uncovered(I[:5]+I[6:])[1]);print('CONTROL_FAILS_OK' if ok else 'CONTROL_PASSED');sys.exit(not ok)
print(f'FEEDBACK_OK {len(I)} points' if not bad and not out else f'BAD quotes {bad} uncovered {out}');sys.exit(bool(bad or out))
