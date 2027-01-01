"""python3 am-thanh.py <thư mục phim>: trộn giọng + nhạc nền + tiếng động tự tổng hợp -> out/mix.wav (-14 LUFS)"""
import json,sys,wave,subprocess as sp,numpy as np
from scipy.signal import butter,sosfilt
D=sys.argv[1]; SR=44100; rng=np.random.default_rng(7)
w=wave.open(D+"/out/voice.wav"); v=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.; N=len(v)
EV=json.load(open(D+"/tieng-dong.json")); TL=json.loads(open(D+"/out/time.js",encoding="utf8").read().split("=",1)[1])
tt=lambda d:np.arange(int(d*SR))/SR
def bp(x,a,b): return sosfilt(butter(2,[a,b],"band",fs=SR,output="sos"),x)
def zap(d=1.15):
    t=tt(d); n=bp(rng.normal(size=len(t)),900,7000); g=(np.repeat(rng.random(int(d*30)+2),SR//30)[:len(t)]>.35); return (np.sign(np.sin(6.283*100*t))*.22+n*.5*g)*np.exp(-t*.9)*np.minimum(1,(d-t)*12)
def whoosh(d=.45):
    t=tt(d); x=rng.normal(size=len(t)); e=np.sin(np.pi*t/d)**2; k=t/d; return (bp(x,300,1200)*(1-k)+bp(x,1200,5000)*k)*e*1.3
def zip_(d=1.5): t=tt(d); f=500+900*np.sin(np.pi*t/d); return (np.sin(6.283*np.cumsum(f)/SR)*.16+bp(rng.normal(size=len(t)),1500,5000)*.35)*np.sin(np.pi*t/d)
def pop(): t=tt(.12); return np.sin(6.283*(420*t+1500*t*t))*np.exp(-t*38)*.8
def click(): t=tt(.1); return bp(rng.normal(size=len(t)),1200,6000)*np.exp(-t*90)*2.4+np.sin(6.283*190*t)*np.exp(-t*50)*.6
def thunk(): t=tt(.4); return np.sin(6.283*(95*t+14*(1-np.exp(-t*30))))*np.exp(-t*11)*1.1+bp(rng.normal(size=len(t)),800,4500)*np.exp(-t*70)*2
def ding(): t=tt(.9); return sum(a*np.sin(6.283*f*t)for f,a in((1319,.5),(1976,.3),(2637,.15)))*np.exp(-t*5)
def buzz(): t=tt(.32); return np.sign(np.sin(6.283*155*t))*.3*np.minimum(1,(.32-t)*20)
def boing(): t=tt(.4); return np.sin(6.283*(260*t+22*np.sin(6.283*9*t)))*np.exp(-t*7)*.5
K=dict(zap=zap,whoosh=whoosh,zip=zip_,pop=pop,click=click,thunk=thunk,ding=ding,buzz=buzz,boing=boing)
fx=np.zeros(N)
for a,n,g in EV:
    y=K[n]()*g; p=int(a*SR); y=y[:max(0,N-p)]; fx[p:p+len(y)]+=y
# nhạc: pizzicato + bass nhẹ, 112 nhịp/phút, lặng khi bị giật và khi điện dừng
bg=np.zeros(N); b=60/112/2; C=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]]; i=0
while i*b<N/SR:
    c=C[(i//8)%4]; s=i*b; t=tt(.3); q=int(s*SR)
    for m,a in [(c[[0,2,1,3,2,1,3,2][i%8]]+12,.3)]+([(c[0]-12,.5)] if i%4==0 else []):
        f=440*2**((m-69)/12); y=sum(np.sin(6.283*f*h*t)/h**1.6 for h in(1,2,3,4))*np.exp(-t*13)*a; y=y[:max(0,N-q)]; bg[q:q+len(y)]+=y
    if i%2: y=bp(rng.normal(size=1500),5000,11000)*np.exp(-np.arange(1500)/260)*.1; y=y[:max(0,N-q)]; bg[q:q+len(y)]+=y
    i+=1
T=np.arange(N)/SR; m=np.ones(N)
for a,z in json.load(open(D+"/lang.json")): m*=1-np.clip(np.minimum((T-a)*14,(z-T)*5),0,1)
e=np.convolve(np.abs(v[::441]),np.ones(18)/18,"same"); d=np.interp(T,np.arange(len(e))*.01,e); duck=1/(1+d*9)
x=v*.95+fx*.3*(1/(1+d*3))+bg*m*duck*.24; x=np.tanh(x*.9)
w=wave.open(D+"/out/m0.wav","wb"); w.setparams((1,2,SR,0,"NONE","")); w.writeframes((x*30000).astype(np.int16).tobytes()); w.close()
sp.run(["ffmpeg","-y","-v","error","-i",D+"/out/m0.wav","-af","loudnorm=I=-14:TP=-1.5:LRA=9","-ar","48000","-ac","2",D+"/out/mix.wav"],check=True)
vr=np.sqrt(np.mean(v[np.abs(v)>.02]**2)); print("giọng/nhạc dB",round(20*np.log10(vr*.95/np.sqrt(np.mean((bg*m*duck*.24)**2))),1))
