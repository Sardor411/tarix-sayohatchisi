param([Parameter(Mandatory=$true)][string]$Source)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
public static class NpcSpriteProcessor {
 public static void Save(string source, string directory) {
  using(var src=new Bitmap(source)) {
   string[] names={"historian","archivist","curator"};
   for(int i=0;i<3;i++) {
    int left=src.Width*i/3,right=src.Width*(i+1)/3;
    int x0=right,y0=src.Height,x1=left,y1=0;
    for(int y=0;y<src.Height;y++) for(int x=left;x<right;x++) {
     if(src.GetPixel(x,y).A<110) continue;
     x0=Math.Min(x0,x);x1=Math.Max(x1,x);y0=Math.Min(y0,y);y1=Math.Max(y1,y);
    }
    if(x1<x0) throw new Exception("Empty sprite");
    var crop=Rectangle.FromLTRB(Math.Max(left,x0-2),Math.Max(0,y0-2),Math.Min(right,x1+3),Math.Min(src.Height,y1+3));
    int h=80,w=(int)Math.Round(crop.Width*80.0/crop.Height);
    using(var dst=new Bitmap(w,h,PixelFormat.Format32bppArgb)) {
     using(var g=Graphics.FromImage(dst)) {
      g.CompositingMode=CompositingMode.SourceCopy;
      g.InterpolationMode=InterpolationMode.HighQualityBicubic;
      g.DrawImage(src,new Rectangle(0,0,w,h),crop,GraphicsUnit.Pixel);
     }
     for(int y=0;y<h;y++)for(int x=0;x<w;x++){
      var c=dst.GetPixel(x,y);
      if(c.A<90)dst.SetPixel(x,y,Color.Transparent);
      else dst.SetPixel(x,y,Color.FromArgb(255,c.R,c.G,c.B));
     }
     dst.Save(System.IO.Path.Combine(directory,"npc-"+names[i]+"-v2.png"),ImageFormat.Png);
    }
   }
  }
 }
}
'@
[NpcSpriteProcessor]::Save((Resolve-Path $Source).Path,(Resolve-Path "$PSScriptRoot/../web").Path)
