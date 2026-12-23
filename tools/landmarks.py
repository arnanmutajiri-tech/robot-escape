import cv2,numpy as np,mediapipe as mp
from mediapipe.tasks.python import vision,BaseOptions
d='/tmp/w/'
o=vision.FaceLandmarkerOptions(base_options=BaseOptions(model_asset_path='/tmp/fl.task'),num_faces=1,min_face_detection_confidence=.2)
det=vision.FaceLandmarker.create_from_options(o)
ims={}
for n in ['R1','R2','R3','R4']:
    im=cv2.imread(d+n+'.jpeg'); ims[n]=im
    g=np.clip((im/255.)**.6*255,0,255).astype('uint8')
    # face crop helps detection
    x0,x1,y0,y1=700,1880,0,1180
    r=det.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(g[y0:y1,x0:x1].copy(),cv2.COLOR_BGR2RGB)))
    if not r.face_landmarks: print(n,'none'); continue
    p=np.array([[l.x*(x1-x0)+x0,l.y*(y1-y0)+y0] for l in r.face_landmarks[0]]); np.save(n+'_lm.npy',p)
    v=g.copy()
    for q in p: cv2.circle(v,tuple(int(t) for t in q),4,(0,255,0),-1)
    cv2.imwrite(n+'_v.jpg',v[y0:y1,x0:x1]); print(n,p[468],p[473],p[1])
for a in ['R2','R3','R4']:
    df=cv2.absdiff(ims['R1'],ims[a])[1100:1400].mean(); print(a,'body diff',df)
