#!/usr/bin/env python3
"""Builds ONE self-contained page from the small files in css/ and js/.
Usage: python3 build.py   ->  writes ../dist/progress-tracker.html"""
import glob, os
here=os.path.dirname(os.path.abspath(__file__))
def join(pat): return ''.join(open(f).read() for f in sorted(glob.glob(os.path.join(here,pat))))
html=open(os.path.join(here,'index.template.html')).read()
html=html.replace('{{CSS}}',join('css/*.css')).replace('{{JS}}',join('js/*.js'))
out=os.path.join(here,'..','dist'); os.makedirs(out,exist_ok=True)
open(os.path.join(out,'progress-tracker.html'),'w').write(html)
print('built',len(html),'bytes')
