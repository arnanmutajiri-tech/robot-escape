import cv2,numpy as np
from rembg import remove,new_session
d='/tmp/w/'
s=new_session('isnet-general-use')
for n in ['R1','R2','R3','R4','R5','R6']:
    im=cv2.imread(d+n+'.jpeg'); 
    if n<'R5': im=np.clip((im/255.)**.55*255,0,255).astype('uint8')
    m=remove(im,session=s,only_mask=True); cv2.imwrite(n+'_m.png',np.array(m))
