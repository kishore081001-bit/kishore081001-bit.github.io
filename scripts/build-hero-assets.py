#!/usr/bin/env python3
"""Turn source/intro.mp4 into a seamless looping hero clip + portrait + OG image.
Usage: python3 scripts/build-hero-assets.py [crop_w crop_h crop_x crop_y]
Defaults suit the supplied 1280x720 clip (character centred, full body)."""
import subprocess, sys, os, wave
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT, TMP = f"{ROOT}/source/intro.mp4", f"{ROOT}/public/hero", f"{ROOT}/source/.tmp"
os.makedirs(OUT, exist_ok=True); os.makedirs(TMP, exist_ok=True)
cw, ch, cx, cy = (map(int, sys.argv[1:5]) if len(sys.argv) == 5 else (512, 640, 384, 50))
X = 0.5  # cross-fade seconds
# NOTE: the supplied clip has a ~230-245 grey backdrop, so 0.935 (not 0.98) is what whitens it fully.
run = lambda *a: subprocess.run(a, check=True)
dur = min(10.0, float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",SRC])))
SR = 48000
# 1. video: crop -> scale 768 -> whiten bg -> loop cross-fade (no retiming)
base = f"crop={cw}:{ch}:{cx}:{cy},scale=768:960:flags=lanczos,colorlevels=rimax=0.935:gimax=0.935:bimax=0.935,fps=24,setsar=1"
fc = (f"[0:v]{base},split[a][b];"
      f"[a]trim={X}:{dur},setpts=PTS-STARTPTS[A];[b]trim=0:{X},setpts=PTS-STARTPTS[B];"
      f"[A][B]xfade=transition=fade:duration={X}:offset={dur-X-X},format=yuv420p[v]")
run("ffmpeg","-v","error","-y","-t",str(dur),"-i",SRC,"-filter_complex",fc,"-map","[v]","-an","-c:v","libx264","-crf","12",f"{TMP}/v.mp4")
# 2. audio: sample-accurate equal-power cross-fade in numpy
run("ffmpeg","-v","error","-y","-t",str(dur),"-i",SRC,"-vn","-ac","1","-ar",str(SR),f"{TMP}/a.wav")
with wave.open(f"{TMP}/a.wav") as w: a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64)
n = int(X*SR); t = np.linspace(0, np.pi/2, n)
tail = a[-n:]*np.cos(t) + a[:n]*np.sin(t)
out = np.concatenate([a[n:-n], tail]).clip(-32768, 32767).astype(np.int16)
with wave.open(f"{TMP}/loop.wav","wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
# 3. encode
run("ffmpeg","-v","error","-y","-i",f"{TMP}/v.mp4","-i",f"{TMP}/loop.wav","-c:v","libx264","-pix_fmt","yuv420p","-crf","24","-preset","slow","-c:a","aac","-b:a","96k","-movflags","+faststart","-shortest",f"{OUT}/hero.mp4")
run("ffmpeg","-v","error","-y","-i",f"{TMP}/v.mp4","-i",f"{TMP}/loop.wav","-c:v","libvpx-vp9","-crf","36","-b:v","0","-c:a","libopus","-b:a","80k","-shortest",f"{OUT}/hero.webm")
print("hero ok", os.path.getsize(f"{OUT}/hero.mp4")//1024, "kB mp4,", os.path.getsize(f"{OUT}/hero.webm")//1024, "kB webm")
# 4. portrait (head-to-shirt 480x600) + OG from the supplied photo
from PIL import Image
p = Image.open(f"{ROOT}/source/photo.png").convert("RGB"); W, H = p.size
pw = int(H*0.8); x0 = (W-pw)//2
p.crop((x0, 0, x0+pw, H)).resize((480, 600), Image.LANCZOS).save(f"{ROOT}/public/portrait-bust.webp", quality=88)
# 5. poster frame (first frame of the loop) + 1200x630 Open Graph card
os.system(f'ffmpeg -v error -y -i {OUT}/hero.mp4 -frames:v 1 -q:v 3 {OUT}/poster.jpg')
og = Image.new("RGB", (1200, 630), (244, 242, 238))
pf = Image.open(f"{OUT}/poster.jpg").convert("RGB"); pf = pf.resize((int(pf.width*630/pf.height), 630), Image.LANCZOS)
og.paste(pf, (1200-pf.width-60, 0))
og.save(f"{ROOT}/public/og.jpg", quality=88)
print("portrait, poster, og ok")
