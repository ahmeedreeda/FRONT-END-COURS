
function AWINiet85324(){
return (document.compatMode && document.compatMode!="BackCompat")? document.documentElement : document.body;
}
function AWINfloMAJ85324(droite)
{
	var AWINX = (document.body.scrollWidth/2)+495;
    if (AWIN_width85324==160) AWINX=AWINX-40;
	if(AWINX<700)  AWINX=700; var AWINY = 10; if (droite==0) AWINX=0;
	var PX='px', d = document;
	function AWINf85324(id)
	{
		var el=d.getElementById?d.getElementById(id):d.all?d.all[id]:d.layers[id];
		if(d.layers){el.style=el,PX='';}
		el.sP=function(x,y){el.style.left=x+PX;el.style.top=y+PX;};
		el.x = AWINX; el.y = AWINY;  return el;
	}
	window.bougepas85324=function()
	{
		var pY = window.innerHeight ? pageYOffset : AWINiet85324().scrollTop;
		if (pY<AWINY)  AWINdiv85324.y += (AWINY - AWINdiv85324.y)/5;  
		else AWINdiv85324.y += (pY - AWINdiv85324.y)/5; 
		AWINdiv85324.sP(AWINdiv85324.x, AWINdiv85324.y);
		setTimeout("bougepas85324()", 60);
	}
	AWINdiv85324 = AWINf85324("AWINflo85324");
	bougepas85324();
}


AWIN_url85324=AWIN_url;
AWIN_droite85324=AWIN_droite;
AWIN_width85324=AWIN_width;
AWIN_height85324=AWIN_height;

if (document.AWIN_SKY==1)
	{
    }
else
	{
    document.AWIN_SKY=1;
    if (!document.layers) document.write('<div id="AWINflo85324" style="position:absolute">');
    document.write('<layer name="AWINflo85324" id="AWINflo85324" z-index="1">');
    document.write('<iframe src="'+AWIN_url85324+'" hspace="0" vspace="0" marginheight="0" marginwidth="0" frameborder="0" height="'+AWIN_height85324+'" scrolling="no" width="'+AWIN_width85324+'"></iframe>');
    document.write('</layer>');
    if (!document.layers)    document.write('</div>');
    AWINfloMAJ85324(AWIN_droite85324);
	}
