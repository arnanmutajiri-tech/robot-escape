# The six talking hands: line each picture up with the open hand (R5), cut it out, and store how the open hand folds into it.
import cv2,numpy as np,glob,os
from scipy.interpolate import RBFInterpolator
W,H=2576,1449; I='/mnt/project-files/robot-site/inputs/'; O='/home/user/robot-escape/site/img/'
SRC={'peace':'66330633','one':'61546183','rock':'1037286497','point':'762194476','gun':'531674119','up':'267578047'}
def solid(m):
    m=m.copy(); k=(m>60).astype('uint8'); core=cv2.erode(k,np.ones((9,9),np.uint8)); m[core>0]=255
    n,l,st,_=cv2.connectedComponentsWithStats((m<128).astype('uint8'))
    for i in range(1,n):
        if st[i,4]<2500: m[cv2.dilate((l==i).astype('uint8'),np.ones((5,5)))>0]=255
    return m
ref=cv2.imread(I+'R5.jpeg'); g=lambda i:cv2.cvtColor(i,cv2.COLOR_BGR2GRAY)
sift=cv2.SIFT_create(6000,contrastThreshold=.01); rm=np.zeros((H,W),np.uint8); rm[800:1449,960:1580]=255
kr,dr=sift.detectAndCompute(g(ref),rm)
out={}
for n,f in SRC.items():
    i=cv2.imread(glob.glob(I+'hands/*'+f+'*')[0]); k,d=sift.detectAndCompute(g(i),None)
    m=[a for a,b in cv2.BFMatcher().knnMatch(d,dr,k=2) if a.distance<.75*b.distance]
    A,inl=cv2.estimateAffinePartial2D(np.float32([k[a.queryIdx].pt for a in m]),np.float32([kr[a.trainIdx].pt for a in m]),ransacReprojThreshold=4)
    print(n,len(m),int(inl.sum()),np.round(A,3).tolist())
    b0=cv2.GaussianBlur(np.median(np.vstack([i[:,:300],i[:,-300:]]).reshape(-1,1,3),axis=0).reshape(1,1,3).astype('uint8'),(1,1),0).astype(int)
    ld=np.hstack([i[:,:300],i[:,-300:]]).mean(1).astype(int)[:,None]; raw=np.clip((np.abs(i.astype(int)-ld).max(2)-26)*255/60,0,255).astype('uint8')
    k8,l8,t8,_=cv2.connectedComponentsWithStats((raw>60).astype('uint8')); big=1+t8[1:,4].argmax(); raw[cv2.dilate((l8==big).astype('uint8'),np.ones((5,5)))==0]=0
    ff=(raw>60).astype('uint8'); inv=1-ff; k9,l9,t9,_=cv2.connectedComponentsWithStats(inv)
    for q in range(1,k9):
        x,y,ww,hh,ar=t9[q]
        if x>0 and y>0 and x+ww<i.shape[1] and ar<700: raw[l9==q]=255
    
    m=solid(raw); m[raw<40]=0
    bg=cv2.GaussianBlur(cv2.inpaint(cv2.resize(i,(322,180)),cv2.resize((cv2.dilate(m,np.ones((25,25)))>5).astype('uint8'),(322,180),interpolation=cv2.INTER_NEAREST),5,cv2.INPAINT_TELEA),(0,0),4)
    df=np.abs(i.astype(int)-cv2.resize(bg,(i.shape[1],i.shape[0])).astype(int)).max(2); near=((df<22)&(i[...,2].astype(int)-i[...,0]<10)).astype('uint8')
    cn,l,st,_=cv2.connectedComponentsWithStats(near)
    for q in range(1,cn):
        if st[q,4]>90: m[cv2.dilate((l==q).astype('uint8'),np.ones((3,3)))>0]=0
    m=cv2.erode(m,np.ones((3,3))); m=cv2.GaussianBlur(m,(0,0),.8)
    core=cv2.erode((m>250).astype('uint8'),np.ones((7,7))); er=cv2.erode(i,np.ones((9,9))); i=np.where((core==0)[...,None],np.minimum(i,er+10),i)
    i=cv2.warpAffine(i,A,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); m=cv2.warpAffine(m,A,(W,H),borderMode=cv2.BORDER_REPLICATE)
    out[n]=np.dstack([i,m])[60:1449,740:1720]
np.savez('/tmp/w/hands.npz',**out)
def view(d,p):
    r=[]
    for n,a in d.items():
        b=np.full(a.shape[:2]+(3,),(60,60,140),float); al=a[...,3:]/255.; r.append(cv2.resize((a[...,:3]*al+b*(1-al)).astype('uint8'),(392,556),interpolation=cv2.INTER_AREA))
    cv2.imwrite(p,np.hstack(r))
view(out,'/tmp/t/hv.png')
for n,a in out.items():
    s=cv2.resize(a,(735,1042),interpolation=cv2.INTER_AREA); s[...,3][s[...,3]<6]=0; s[s[...,3]==0]=0; cv2.imwrite(O+f'hand-{n}.webp',s,[cv2.IMWRITE_WEBP_QUALITY,84]); print(n,os.path.getsize(O+f'hand-{n}.webp'))
# where every part of the open hand goes in each pose
src=open('/home/user/robot-escape/tools/build.py').read(); Q=np.array(src.split('Q=np.array("""')[1].split('"""')[0].split(),float).reshape(-1,4)
print(len(Q)); F=dict(i=Q[:10],m=Q[10:20],r=Q[20:30],p=Q[30:40],t=Q[40:50]); pins=Q[50:]
hx,hy=np.meshgrid(np.linspace(0,980,50),np.linspace(0,1389,71)); HG=np.c_[hx.ravel(),hy.ravel()]
stay=lambda q:np.c_[q[:,:2],q[:,:2]]
def grid(fold,extra={}):
    q=np.vstack([extra.get(k,v if k in fold else stay(v)) for k,v in F.items()]+[pins]); _,u=np.unique(q[:,:2],axis=0,return_index=True); q=q[u]
    return RBFInterpolator(q[:,:2],q[:,2:]-q[:,:2],kernel='linear')(HG)
pt=F['i'].copy(); pt[:,2]=pt[:,0]+15; pt[:,3]=580-(580-pt[:,1])*.6
th=F['t'].copy(); th[:,2]=th[:,0]+8; th[:,3]=np.where(th[:,1]<740,th[:,1]-(740-th[:,1])*.7,th[:,1])
th=np.vstack([th,[[60,500,60,320],[170,520,195,330],[0,540,0,360],[0,440,0,300],[0,700,0,650],[240,560,250,420]]])
poses=[grid('mrpt'),grid('rpt'),grid('mrt'),grid('mrpt',{'i':pt}),grid('mrp'),grid('imrp',{'t':th})] # one peace rock point gun up
b=np.round(np.array(poses)*8).astype('<i2'); b.tofile(O+'signs.bin'); print(b.shape,b.nbytes)
