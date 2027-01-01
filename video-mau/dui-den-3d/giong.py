"""Đọc loi.json bằng giọng Piper vi_VN-vais1000 (CC BY 4.0) -> out/voice.wav + out/time.js
Dùng giọng khác: đặt file out/take/0.wav, 1.wav... (mỗi câu một file) rồi chạy lại."""
import json,re,sys,os,wave,numpy as np
from scipy.signal import resample_poly
H=os.path.dirname(os.path.abspath(__file__)); O=H+"/out"; os.makedirs(O+"/take",exist_ok=True); SR=44100
L=json.load(open(H+"/loi.json",encoding="utf8")); V=None; t=0.12; buf=[]; T=[]
for i,l in enumerate(L):
    f=f"{O}/take/{i}.wav"
    if os.path.exists(f):
        w=wave.open(f); sr=w.getframerate(); y=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
        if w.getnchannels()==2: y=y.reshape(-1,2).mean(1)
    else:
        if V is None:
            from piper import PiperVoice,SynthesisConfig; V=PiperVoice.load(sys.argv[1])
        c=SynthesisConfig(length_scale=1/l["s"],noise_scale=.7,noise_w_scale=.9)
        y=np.concatenate([a.audio_float_array for a in V.synthesize(l["t"].replace("aptomat","áp tô mát"),c)]).astype(float); sr=V.config.sample_rate
    k=np.where(np.abs(y)>.012)[0]; y=y[max(0,k[0]-300):k[-1]+900]; g=np.gcd(SR,sr); y=resample_poly(y,SR//g,sr//g); y*=.8/np.abs(y).max()
    d=len(y)/SR; ws=l["t"].split(); u=[(3 if "aptomat" in x else 1)+(.9 if x[-1] in ",.?!:" and j<len(ws)-1 else 0) for j,x in enumerate(ws)]; a=t; W=[]
    for x,q in zip(ws,u): W.append([x,round(a,3)]); a+=d*q/sum(u)
    T.append(dict(a=round(t,3),b=round(t+d,3),w=W,st=l["st"])); buf.append((t,y)); print(i,round(t,2),round(d,2),round(len(ws)/d,1),l["t"]); t+=d+l["g"]
D=t+.05; m=np.zeros(int(D*SR)+1)
for a,y in buf: p=int(a*SR); m[p:p+len(y)]+=y[:len(m)-p]
w=wave.open(O+"/voice.wav","wb"); w.setparams((1,2,SR,0,"NONE","")); w.writeframes((m*32000).astype(np.int16).tobytes())
F=30; n=int(D*F); e=[float(np.sqrt(np.mean(m[int(i*SR/F):int((i+1)*SR/F)]**2))) for i in range(n)]; x=max(e)
open(O+"/time.js","w").write("window.TL="+json.dumps(dict(D=n/F,L=T,env=[round(q/x,2) for q in e]),ensure_ascii=False))
print("dài",n/F)
