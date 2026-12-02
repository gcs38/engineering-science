import sys,glob,subprocess
from PIL import Image
pdf,out,cols=sys.argv[1],sys.argv[2],int(sys.argv[3]) if len(sys.argv)>3 else 5
subprocess.run(['pdftoppm','-r','40','-png',pdf,'/tmp/sh'],check=True)
fs=sorted(glob.glob('/tmp/sh-*.png'));ims=[Image.open(f) for f in fs]
w,h=ims[0].size;rows=(len(ims)+cols-1)//cols
s=Image.new('RGB',(w*cols+cols*4,h*rows+rows*4),'#888')
for i,im in enumerate(ims): s.paste(im,((i%cols)*(w+4),(i//cols)*(h+4)))
s.save(out)
for f in fs: __import__('os').remove(f)
