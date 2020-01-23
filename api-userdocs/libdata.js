/* Index used for searching */
/*
   Fields used:
     url, name, type, filename, authors, routine name, comments, parameters,
     categories, and attributes
*/
title = "KCor utilities";
subtitle = "API documentation";
libdata = new Array();
libdataItem = 0;



libdata[libdataItem++] = new Array("./kcor_fits_annotate.html", "kcor_fits_annotate.pro", '.pro file in <a href="./dir-overview.html">./ directory</a>', "kcor_fits_annotate.pro", "", "", "", "", "          -1", "");
  
  
  libdata[libdataItem++] = new Array("./kcor_fits_annotate.html#kcor_fits_annotate", "kcor_fits_annotate", 'routine in <a href="./kcor_fits_annotate.html">kcor_fits_annotate.pro</a>', "kcor_fits_annotate.pro", "", "kcor_fits_annotate", " Annotate a FITS image.   ", "wmin     minimum used for display scaling  wmax     maximum used for display scaling  wexp     exponent used for display scaling   hdu     FITS header  xdim     x-axis dimension  ydim     y-axis dimension  xb     x-axis border for annotation  yb     y-axis border for annotation   ", "          -1", "   Andrew L. Stanger   HAO/NCAR   14 September 2001    28 Dec 2005: update for SMM C/P.    12 Nov 2015: Adapt for kcor.   fxpar, wvec, sun_circle, kcor_north, kcor_sunray  ");
  
  

libdata[libdataItem++] = new Array("./kcor_fitsdisp.html", "kcor_fitsdisp.pro", '.pro file in <a href="./dir-overview.html">./ directory</a>', "kcor_fitsdisp.pro", "", "", "", "", "          -1", "");
  
  
  libdata[libdataItem++] = new Array("./kcor_fitsdisp.html#kcor_fitsdisp", "kcor_fitsdisp", 'routine in <a href="./kcor_fitsdisp.html">kcor_fitsdisp.pro</a>', "kcor_fitsdisp.pro", "", "kcor_fitsdisp", " Display a FITS image.   ", "left_margin     x-axis border for annotation  bottom_margin     y-axis border for annotation ;   wmin : in, optional, type=numeric, default=0.0      minimum used for display scaling, uses DISPMIN FITS keyword for default,      if not present then 0.0  wminwmax     maximum used for display scaling, uses DISPMAX FITS keyword for default,      if not present then 1.2e-7  wexp     exponent used for display scaling, uses DISPEXP FITS keyword for default,      if not present then 0.7   fits_name     FITS filename   ", "          -1", "   Andrew L. Stanger   HAO/NCAR   14 September 2001    26 Sep 2001 [ALS] wide format (no colorbar BELOW image).    17 Nov 2015 [ALS] adapt for KCor     Try: <span class= code-output > kcor_fitsdisp, fits_name</span> <span class= code-output > kcor_fitsdisp, fits_name, wmin=1.0e-6</span> <span class= code-output > kcor_fitsdisp, fits_name, wmax=2.0e-6</span>  fxpar, readfits, kcor_fits_annotate   ");
  
  

libdata[libdataItem++] = new Array("./kcor_frscan.html", "kcor_frscan.pro", '.pro file in <a href="./dir-overview.html">./ directory</a>', "kcor_frscan.pro", "", "", "", "", "          -1", "");
  
  
  libdata[libdataItem++] = new Array("./kcor_frscan.html#kcor_frscan", "kcor_frscan", 'routine in <a href="./kcor_frscan.html">kcor_frscan.pro</a>', "kcor_frscan.pro", "   Andrew L. Stanger   HAO/NCAR   03 Aug 2001   ", "kcor_frscan", " Perform a Mk4 rpb radial scan using a FITS image [cartesian].   Note: this procedure works best in private colormap mode (256 levels).   ", "ymin     Y-axis minimum value  ymax     Y-axis maximum value  text     write scan data to the text file  {basename}_pa{angle}.txt   ps     option to write plot to a postscript file   fits_file     FITS filename  angle     position angle [degrees CCW from solar North]  radmin     beginning radius [Rsun]  radmax     ending radius [Rsun]  radinc     angle increment [Rsun]   ", "          -1", "   05 Nov 2015 [ALS] adapt for use with KCor     Try:  <span class= code-prompt >IDL&gt;</span> kcor_frscan, f, 75.0, 1.11, 2.6, 0.01    This should produce the following plot of the pB values through the radial    scan of the image:            And the following image showing the locations of the scan:          readfits, fxpar rscan.pro, performs, radial, scan lct.pro, loads, a, color, table, from, an, ASCII, file rcoord.pro, converts, between, [r, th], and, [x, y], coordinates   ");
  
  

libdata[libdataItem++] = new Array("./kcor_ftscan.html", "kcor_ftscan.pro", '.pro file in <a href="./dir-overview.html">./ directory</a>', "kcor_ftscan.pro", "", "", "", "", "          -1", "");
  
  
  libdata[libdataItem++] = new Array("./kcor_ftscan.html#kcor_ftscan", "kcor_ftscan", 'routine in <a href="./kcor_ftscan.html">kcor_ftscan.pro</a>', "kcor_ftscan.pro", "   Andrew L. Stanger   HAO/NCAR   08 Feb 2001   ", "kcor_ftscan", " Perform a K-coronagraph azimuthal scan using a FITS image [cartesian coord].   Note: this procedure works best in private colormap mode (256 levels).   ", "ymin     Y-axis minimum value  ymax     Y-axis maximum value  text     write scan values to a text file  {basename}_r{radius}_plot.txt   ps     option to write plot to a postscript file   fits_file     FITS filename  radius     radius value [Rsun units]  thmin     beginning angle [degrees]  thmax     ending angle [degrees]  thinc     angle increment [degrees]   ", "          -1", "   07 Jun 2001 adapt for SOHO/LASCO C2 (French version)    11 Nov 2015 adapt for KCor    04 Dec 2017 JB: set default ymin and ymax values     Try:  <span class= code-prompt >IDL&gt;</span> kcor_ftscan, f, 1.3, 0.0, 180.0, 0.5    This should produce the following plot of the pB values through the    azimuthal scan of the image:         And the following image showing the locations of the scan:        readfits, fxpar tscan.pro, performs, azimuthal, (theta), scan lct.pro, loads, a, color, table, from, an, ASCII, file rcoord.pro, converts, between, [r, th], and, [x, y], coordinates   ");
  
  

libdata[libdataItem++] = new Array("./kcor_fvp.html", "kcor_fvp.pro", '.pro file in <a href="./dir-overview.html">./ directory</a>', "kcor_fvp.pro", "", "", "", "", "          -1", "");
  
  
  libdata[libdataItem++] = new Array("./kcor_fvp.html#kcor_fvp", "kcor_fvp", 'routine in <a href="./kcor_fvp.html">kcor_fvp.pro</a>', "kcor_fvp.pro", "", "kcor_fvp", " Display a kcor FITS image & report cursor position.   ", "gif     write displayed image as a GIF file  cm     pathname of ASCII colormap file where each line has the syntax: <span class= code-output > index red green blue</span>      where index = 0, 1, 2, ... 255, and red/green/blue are in the range 0 to      255  wmin     minimum value used for display scaling  wmax     maximum value used for display scaling  wexp     exponent used for display scaling  text     write scan data to a text file  {file_basename(fits_name)}.pos   nolabel     if set, do NOT display the position # label   fits_name     filename of Spartan WLC FITS image   ", "          -1", "   Andrew L. Stanger   HAO/NCAR   17 Nov 2001    17 Nov 2015 [ALS] Adapted from fvp.pro for kcor     Try: <span class= code-output > kcor_fvp, '19981101.1234.mk3.cpb.fts'</span> <span class= code-output > kcor_fvp, '19981101.1234.mk3.rpb.fts', $</span> <span class= code-output >           cm='/home/stanger/color/bwy.lut'</span> <span class= code-output > kcor_fvp, '19981101.1234.mk3.rpb.fts', /gif</span>  headfits, read, FITS, header fxpar, read, FITS, keyword, parameter  kcor_fitsdisp.pro, display, kcor, image kcor_fits_annotate.pro, annotate, kcor, image mouse_pos_lab.pro, mouse, position, +, label, procedure   ");
  
  

libdata[libdataItem++] = new Array("./kcor_north.html", "kcor_north.pro", '.pro file in <a href="./dir-overview.html">./ directory</a>', "kcor_north.pro", "", "", "", "", "          -1", "");
  
  
  libdata[libdataItem++] = new Array("./kcor_north.html#kcor_north", "kcor_north", 'routine in <a href="./kcor_north.html">kcor_north.pro</a>', "kcor_north.pro", "   Andrew L. Stanger   HAO/NCAR   SMM C/P   ", "kcor_north", " Draws a North pointer with center [screen coordinates] at (xcen, ycen), circle  radius 'cirrad', tip radius 'tiprad'.   If the coordinates fall outside the displayable screen area, the coordinates  are clipped to the screen boundary.   ", "xcen     sun center x-coordinate  ycen     sun center y-coordinate  pixrs     # pixels/Rsun  scroll     spacecraft roll  cirrad     circle radius [Rsun]  tiprad     tip radius    [Rsun]  cindex     color LUT index [0-255]  g_mincol     min horizontal pixels  g_maxcol     max horizontal pixels  g_minrow     min vertical pixels  g_maxrow     max vertical pixels   ", "          -1", "    5 Jun 1989  creation date.    21 Aug 1990: Remove 2 degree offset previously used.     4 Mar 1991: Make inner circle 0.1 Rsun.     4 Apr 1991: SGI/GL version.    30 Dec 2005: IDL version    17 Nov 2015 [ALS] Adapt for kcor.  rcoord wvec.pro, draw, a, vector, on, the, display, screen.   ");
  
  

libdata[libdataItem++] = new Array("./kcor_sunray.html", "kcor_sunray.pro", '.pro file in <a href="./dir-overview.html">./ directory</a>', "kcor_sunray.pro", "", "", "", "", "          -1", "");
  
  
  libdata[libdataItem++] = new Array("./kcor_sunray.html#kcor_sunray", "kcor_sunray", 'routine in <a href="./kcor_sunray.html">kcor_sunray.pro</a>', "kcor_sunray.pro", "   Andrew L. Stanger   HAO/NCAR   10 Jan 2006    Adapted from  glcp_suncir.c .   ", "kcor_sunray", " Draw radial rays.   ", "rmin     minimum radii [Rsun]  rmax     maximum radii [Rsun]  rinc     increment for radius [Rsun]  anginc     angular increment [degrees]  dotsize     dot size [1, 3, 5, 7, ...] [pixels]  xcen     x-coordinate of sun center [pixels]  ycen     y-coordinate of sun center [pixels]  pixrs     # pixels/Rsun  scroll     spacecraft roll [degrees]  cindex     color index [0-255]  xmin     x-coordinate of lower left  corner of window  xmax     x-coordinate of upper right corner of window  ymin     y-coordinate of lower left  corner of window  ymax     y-coordinate of upper right corner of window   ", "          -1", "   18 Nov 2015 [ALS] Modify for kcor  rcoord, wvec   ");
  
  

libdata[libdataItem++] = new Array("./xinfts.html", "xinfts.pro", '.pro file in <a href="./dir-overview.html">./ directory</a>', "xinfts.pro", "", "", "", "", "          -1", "");
  
  
  libdata[libdataItem++] = new Array("./xinfts.html#xinfts", "xinfts", 'routine in <a href="./xinfts.html">xinfts.pro</a>', "xinfts.pro", "", "xinfts", " Animate a sequence of FITS images.   ", "rate     animation rate (range: 0-100)  label     if present, label each image with frame #, date, time  cm     name of color map file (ASCII, each line: index, red, green, blue)  order     if set, image is displayed top to bottom; default is bottom to top  wmin     window minimum intensity scaling value (overrides 'DISPMIN').  wmax     window maximum intensity scaling value (overrides 'DISPMAX').   listfile     filename of text file containing the names of the FITS files to be      animated   ", "          -1", "   07 Aug 1995: procedure created by Andrew L. Stanger, HAO/NCAR    11 Aug 1995: added order keyword, ALS, HAO/NCAR    11 Mar 1996: reduce image size if image is larger than 1000x1000.    14 Apr 1998: replaced  readfits  with  fxread , since  readfits        did not always apply 'BSCALE/BZERO' to MK3 FITS images.    14 Oct 1999: Fix label position: ypos = nypix - 20 --&gt; ypos = ydim - 20       Move label to bottom of window.       Increase label size for SunOS.    07 Apr 2000: Rotate image if CROTA1 is not zero.       Also rotate PICS image if CROTA1 missing       but SOLAR_P0 is present in FITS header.    20 Apr 2000: Do NOT rotate image IF 'DATAFORM'='POLAR'.    20 Apr 2000: Use either 'CRROTA1' and 'CROTA1' in PICS images.       Note: CRROTA1 (incorrect spelling) was used for some       cropped & rotated PICS images.    15 Nov 2000: Add min & max keywords so that user may set scaling.    25 Jan 2001: Rotate ONLY if crpix1 & crpix2 are non-negative.    04 Sep 2001: Add /NAN keyword to BYTSCL call.    05 Sep 2001: Add default directory for color table (/home/cordyn/color).     For example: <span class= code-output > xinfts, 'fits.ls'</span> <span class= code-output > xinfts, 'fits.ls', rate=25</span> <span class= code-output > xinfts, 'fits.ls', rate=8, /label</span> <span class= code-output > xinfts, 'fits.ls', rate=2, /label, cm='~/color/sunset.lut'</span> <span class= code-output > xinfts, 'fits.ls', wmin=-1200, wmax=600</span> <span class= code-output > xinfts, 'fits.ls', cm='dif'</span> <span class= code-output > xinfts, 'fits.ls', cm='chip1'</span> <span class= code-output > xinfts, 'fits.ls', cm='bwy'</span>  fxread, fxpar   ");
  
  

