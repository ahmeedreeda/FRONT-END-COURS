
var catfish5599f457;
function dCf5599f457(){
	catfish5599f457 = document.getElementById('catfish5599f457');
	catfish5599f457.style.display='block';
    catfish5599f457.style.marginBottom ='0px';
    catfish5599f457.style.background= '#FFFFFF';
    document.body.parentNode.style.paddingBottom = '90px';
    var maxzindex = 0; var curzindex = 0; var allels = Array();
    allels = document.getElementsByTagName('*');
    for(var i=0; i < allels.length; i++){
        if (allels[i].currentStyle){curzindex = parseFloat(allels[i].currentStyle['zIndex']);}
        else if(window.getComputedStyle){curzindex = parseFloat(document.defaultView.getComputedStyle(allels[i],null).getPropertyValue('z-index'));}
        if(!isNaN(curzindex) && curzindex > maxzindex){ maxzindex = curzindex; }
    }
    catfish5599f457.style.zIndex=maxzindex+1;
}

function displayads5599f457(){
    var docwidth; var docheight;
    if (typeof window.innerWidth != 'undefined') {
          docwidth = window.innerWidth;
          docheight = window.innerHeight;
    } else if (typeof document.documentElement != 'undefined' && typeof document.documentElement.clientWidth !='undefined' && document.documentElement.clientWidth != 0){
           docwidth = document.documentElement.clientWidth;
           docheight = document.documentElement.clientHeight;
    }  else {
           docwidth = document.getElementsByTagName('body')[0].clientWidth;
           docheight = document.getElementsByTagName('body')[0].clientHeight;
    }
    if(!document.getElementsByTagName("FRAMESET")[0] && docwidth > 728 && docheight > 180){
        dCf5599f457();
    }
    if(!document.getElementsByTagName("FRAMESET")[0] && docwidth > 728 && docheight > 250){
        e=document.getElementById("topad5599f457");
        e2=document.getElementById("catfish5599f457");

        e.innerHTML='<iframe height="90" width="100%" src="http://ads.mmania.com/adframe.phtml?cc=fr&tag=topsuperwide.tag&ord=5599f457" scrolling="no" frameborder="0"></iframe>';
        e2.innerHTML='<iframe height="90" width="100%" src="http://ads.mmania.com/adframe.phtml?cc=fr&tag=catfishsuperwide.tag&ord=5599f457" scrolling="no" frameborder="0"></iframe><iframe style="visibility: hidden;"  width="1" height="1" src="http://ftec-adselect-01.falktec.com/select?type=ifr&plc=16" scrolling="no" frameborder="0" marginheight="0" marginwidth="0"></iframe>';
    }

    if(!document.getElementsByTagName("FRAMESET")[0] && docwidth > 728 && docheight > 500){
        document.write('<scrip'+'t type="text/javascript" src="http://ads.mmania.com/mmslider_lib.js"></s'+'cript>');
        document.write('<scrip'+'t type="text/javascript" src="http://ads.mmania.com/fr/mmslider.js"></s'+'cript>');
    }

}
displayads5599f457();
