import cv2,numpy as np,json
from scipy.interpolate import RBFInterpolator
from pts import *
W,H=2576,1449
O='/tmp/site/site/img/'
im={n:cv2.imread('/tmp/w/'+n+'.jpeg') for n in ['R1','R2','R3','R4']}
mt={n:cv2.imread(n+'_m.png',0) for n in im}
def solid(m):   # fill interior greys, keep edge
    m=m.copy(); k=(m>60).astype('uint8')
    core=cv2.erode(k,np.ones((9,9),np.uint8)); m[core>0]=255
    # fill holes fully inside (small)
    n,l,s,_=cv2.connectedComponentsWithStats((m<128).astype('uint8'))
    for i in range(1,n):
        if s[i,4]<2500: m[cv2.dilate((l==i).astype('uint8'),np.ones((5,5)))>0]=255
    return m
mt={k:solid(v) for k,v in mt.items()}
head={}
for n in im:
    p=np.vstack([[[600,J[n][0,1]]],[[600,0]],[[2000,0]],[[2000,J[n][-1,1]]],J[n][::-1]]).astype('float32')
    if n in('R2','R3'):   # the jaw corner on the turned side sits higher
        pass
    k=np.zeros((H,W),np.uint8); cv2.fillPoly(k,[np.round(p*16).astype(int)],255,cv2.LINE_AA,4)
    k=cv2.GaussianBlur(k,(0,0),1.2)
    head[n]=np.minimum(k,mt[n])
drop=[i for i,q in enumerate(P) if tuple(np.round((q[0]-[900,80])*1.6)) in((900,1420),(340,1420),(992,1228),(208,410),(185,668),(255,345),(97,830),(125,650),(150,1000),(1050,300),(1098,550),(190,300),(147,500),(620,55),(1143,840))]
keep=[i for i in range(len(P)) if i not in drop]
lm={n:np.load(n+'_lm.npy')[:468] for n in im}
dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
g=lambda i:cv2.createCLAHE(3,(8,8)).apply(cv2.cvtColor(i,cv2.COLOR_BGR2GRAY))
# R3 manual points: mirror of R2, nudged by optical flow
f=dis.calc(cv2.GaussianBlur(g(im['R2'][:,::-1].copy()),(0,0),2),cv2.GaussianBlur(g(im['R3']),(0,0),2),None)
R1f=np.c_[2575-R1m[:,0],R1m[:,1]]; R3m=np.c_[2575-R2m[:,0],R2m[:,1]]
R3m=np.array([q+np.clip(f[int(q[1]),int(np.clip(q[0],0,W-1))],-25,25) for q in R3m])
X0,X1,Y0,Y1=880,1700,60,1140; NX,NY=82,108
gx,gy=np.meshgrid(np.linspace(X0,X1,NX+1),np.linspace(Y0,Y1,NY+1)); G=np.c_[gx.ravel(),gy.ravel()]
fx,fy=np.meshgrid(np.arange(X0,X1,4),np.arange(Y0,Y1,4)); F=np.c_[fx.ravel(),fy.ravel()].astype(float)
out={}; prev=[]
for n,a,b in [('R2',R1m,R2m),('R3',R1f,R3m),('R4',R1m,R4m)]:
    A=np.vstack([a[keep],lm['R1'][::2]]); B=np.vstack([b[keep],lm[n][::2]])
    if n=='R4':
        ex=np.array([[160,838,160,945],[205,910,185,1060],[245,960,235,1150],[230,1015,233,1185],[250,1130,262,1285],[345,1235,350,1390]],float)
        A=np.vstack([A,ex[:,:2]/1.6+[900,80]]); B=np.vstack([B,ex[:,2:]/1.6+[900,80]])
    if n=='R4':   # front and bowed views are symmetric: use the cleaner left half twice
        L=A[:,0]<=1290; A,B=A[L],B[L]; A=np.vstack([A,np.c_[2576-A[:,0],A[:,1]]]); B=np.vstack([B,np.c_[2576-B[:,0],B[:,1]]])
    # silhouette to silhouette, and the space just outside it
    m1,m2=head['R1']>128,head[n]>128
    top1,top2=np.where(m1.any(1))[0][0],np.where(m2.any(1))[0][0]
    sa,sb=[],[]
    for y in range(top1+6,850,28):
        v=(y-top1)/(850-top1); y2=int(round(top2+v*((850 if n!='R4' else 895)-top2)))
        l1,r1=np.where(m1[y])[0][[0,-1]]; l2,r2=np.where(m2[y2])[0][[0,-1]]
        for o in(0,40,140): sa+=[[l1-o,y],[r1+o,y]]; sb+=[[l2-o,y2],[r2+o,y2]]
    for x in(1200,1290,1380):
        for o in(0,50): sa.append([x,np.where(m1[:,x])[0][0]-o]); sb.append([x,np.where(m2[:,x])[0][0]-o])
    A=np.vstack([A,sa]); B=np.vstack([B,sb])
    d=B-A; r=RBFInterpolator(A,d,kernel='thin_plate_spline',smoothing=60)
    D=r(F).reshape(*fx.shape,2)
    mx=np.maximum.accumulate(D[...,0]+fx,axis=1); D[...,0]=mx-fx
    if n=='R4': D=cv2.GaussianBlur(D,(0,0),6)
    else:         # the far cheek: squash it evenly between the last clear feature and the outline
        from scipy.ndimage import gaussian_filter1d as gf
        side=-1 if n=='R2' else 1; xp=1288+side*198; rows=fy[:,0]; col=int((xp-X0)/4)
        s1,s2=[],[]
        for y in rows:
            y=int(np.clip(y,top1+8,838)); v=(y-top1)/(850-top1); y2=int(round(top2+v*(850-top2)))
            s1.append(np.where(m1[y])[0][0 if side<0 else -1]); s2.append(np.where(m2[y2])[0][0 if side<0 else -1])
        s1=gf(np.array(s1,float),7); s2=gf(np.array(s2,float),7)
        for i in range(len(rows)):
            k=np.clip((fx[i]-xp)/np.minimum(s1[i]-xp,-30) if side<0 else (fx[i]-xp)/np.maximum(s1[i]-xp,30),0,1)
            z=k>0; b0=D[i,col].copy()
            D[i,z,0]=b0[0]+(s2[i]-s1[i]-b0[0])*k[z]; D[i,z,1]=b0[1]*(1-k[z])
        B2=cv2.GaussianBlur(D,(0,0),5); wgt=np.clip((side*(fx-xp)+60)/60,0,1)[...,None]; D=D*(1-wgt)+B2*wgt
    Df=cv2.resize(D,(X1-X0,Y1-Y0),interpolation=cv2.INTER_CUBIC)
    yy,xx=np.mgrid[Y0:Y1,X0:X1].astype('float32')
    def warp(i,Df): return cv2.remap(i,(xx+Df[...,0]).astype('float32'),(yy+Df[...,1]).astype('float32'),cv2.INTER_LINEAR)
    ref=im['R1'][Y0:Y1,X0:X1]; w=warp(im[n],Df)
    e0=cv2.absdiff(g(ref),g(w))[head['R1'][Y0:Y1,X0:X1]>200].mean()
    q=dis.calc(cv2.GaussianBlur(g(ref),(0,0),1.5),cv2.GaussianBlur(g(w),(0,0),1.5),None)
    ok=((np.hypot(q[...,0],q[...,1])<9)&(np.gradient(Df[...,0],axis=1)>-.55)&(cv2.erode(head['R1'],np.ones((15,15)))[Y0:Y1,X0:X1]>200)).astype('float32')
    ks=cv2.GaussianBlur(ok,(0,0),13)+.15
    q=np.dstack([cv2.GaussianBlur(q[...,i]*ok,(0,0),13)/ks for i in(0,1)])
    Df=Df+q; w=warp(im[n],Df)
    e1=cv2.absdiff(g(ref),g(w))[head['R1'][Y0:Y1,X0:X1]>200].mean(); print(n,'err',e0,e1)
    s=np.dstack([cv2.remap(Df[...,i].astype('float32'),(gx-X0).astype('float32').clip(0,X1-X0-1),(gy-Y0).astype('float32').clip(0,Y1-Y0-1),cv2.INTER_LINEAR) for i in(0,1)])
    out[n]=s
    prev.append(np.clip((w/255.)**.6*255,0,255).astype('uint8'))
prev=[np.clip((ref/255.)**.6*255,0,255).astype('uint8')]+prev
cv2.imwrite('warp.jpg',np.hstack(prev))
np.concatenate([np.round(out[n].reshape(-1,2)*8).astype('<i2').ravel() for n in('R2','R3','R4')]).tofile(O+'head.bin')
def webp(p,bgr,a,q=88):
    b=bgr.copy(); # bleed colour outwards so edges don't pick up background
    cv2.imwrite(p,np.dstack([b,a]),[cv2.IMWRITE_WEBP_QUALITY,q])
for i,n in enumerate(['R1','R2','R3','R4']): webp(O+f'head-{["front","left","right","down"][i]}.webp',im[n][Y0:Y1,X0:X1],head[n][Y0:Y1,X0:X1])
# body: neck pieces from whichever picture shows them
body=im['R1'].astype(np.float32); al=mt['R1'].astype(np.float32)
hd={n:cv2.dilate(head[n],np.ones((11,11))) for n in im}
need=hd['R1']>10; have=~need
for n in('R2','R3'):
    m=need&~have&(hd[n]<10); mm=cv2.GaussianBlur((m*255).astype('uint8'),(0,0),1.5)[...,None]/255.
    body=body*(1-mm)+im[n]*mm; al=al*(1-mm[...,0])+mt[n]*mm[...,0]; have|=m
rest=(~have).astype('uint8')*255; body=np.clip(body,0,255).astype('uint8')
# hidden rest: dark behind the chin, nothing above it
zone=np.zeros((H,W),np.uint8); cv2.fillPoly(zone,[np.array([[1090,900],[1490,900],[1420,1130],[1160,1130]])],255)
body[rest>0]=(12,10,9); al[(rest>0)&(zone==0)]=0; al[(rest>0)&(zone>0)]=255
al=np.clip(al,0,255).astype('uint8')
# nothing of the head silhouette above the neck
al[:740]=0
al[H-16:]=0; webp(O+'body.webp',body[600:H-16],al[600:H-16],86)
v=np.full((H,W,3),(120,60,160),np.uint8); a=al[...,None]/255.; cv2.imwrite('body.jpg',(np.clip((body/255.)**.6*255,0,255)*a+v*(1-a))[600:].astype('uint8'))
# hands
hands={}
for n,o in(('R5','hand-open'),('R6','hand-fist')):
    i=cv2.imread('/tmp/w/'+n+'.jpeg'); m=solid(cv2.imread(n+'_m.png',0)); m[cv2.imread(n+'_m.png',0)<40]=0
    bg=cv2.GaussianBlur(cv2.inpaint(cv2.resize(i,(322,181)),cv2.resize((cv2.dilate(m,np.ones((25,25)))>5).astype('uint8'),(322,181),interpolation=cv2.INTER_NEAREST),5,cv2.INPAINT_TELEA),(0,0),4)
    df=np.abs(i.astype(int)-cv2.resize(bg,(W,H)).astype(int)).max(2); near=(df<22).astype('uint8')
    cn,l,st,_=cv2.connectedComponentsWithStats(near)
    for k in range(1,cn):
        if st[k,4]>90: m[cv2.dilate((l==k).astype('uint8'),np.ones((3,3)))>0]=0
    m=cv2.erode(m,np.ones((3,3))); m=cv2.GaussianBlur(m,(0,0),.8)
    core=cv2.erode((m>250).astype('uint8'),np.ones((7,7)))
    er=cv2.erode(i,np.ones((9,9))); i=np.where((core==0)[...,None],np.minimum(i,er+10),i)
    c=(slice(60,1449),slice(740,1720)); hands[n]=(i[c],m[c]); webp(O+o+'.webp',cv2.resize(i[c],(735,1042),interpolation=cv2.INTER_AREA),cv2.resize(m[c],(735,1042),interpolation=cv2.INTER_AREA))
Q=np.array("""360 110 395 385 312 180 335 410 410 180 458 410 318 275 338 460 412 275 462 460 330 415 340 520 432 415 465 520 345 580 345 590 450 580 455 590
552 42 552 370 503 110 485 410 602 110 608 410 500 205 485 455 602 205 608 455 495 370 485 520 602 370 608 520 495 570 490 580 605 570 605 580
737 110 695 412 690 180 610 455 780 180 750 455 680 270 610 500 772 270 748 500 650 420 615 550 755 420 745 550 630 590 630 600 738 590 735 610
900 280 815 515 860 330 750 560 935 330 860 560 835 415 735 600 912 415 855 600 800 530 735 640 890 530 852 640 750 650 745 670 845 660 840 680
100 540 385 600 65 590 340 580 210 640 400 650 110 700 235 680 215 700 300 740 135 740 210 740 285 790 325 810 205 900 190 900 325 810 330 810
548 738 548 738 470 835 470 835 548 945 548 945 627 835 627 835 840 720 840 720 830 900 825 900 215 960 215 960 330 720 330 725
360 1140 358 1140 740 1140 740 1140 360 1380 360 1380 740 1380 740 1380 20 1380 20 1380 960 1380 960 1380 548 1200 548 1200""".split(),float).reshape(-1,4)
hx,hy=np.meshgrid(np.linspace(0,980,50),np.linspace(0,1389,71)); HG=np.c_[hx.ravel(),hy.ravel()]
_,ui=np.unique(Q[:,:2],axis=0,return_index=True); Q=Q[ui]
D=RBFInterpolator(Q[:,:2],Q[:,2:]-Q[:,:2],kernel='linear',smoothing=0)(HG)
np.round(D*8).astype('<i2').tofile(O+'hand.bin')
i=im7=cv2.imread('/tmp/w/R7.jpeg'); cv2.imwrite(O+'cables.webp',cv2.resize(i,(1920,1080),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,84])
