advstBaseUrl="http://ad.advertstream.com/";
function advstZs(){};
advstZs.prototype.ini=function(zs,o){
    this.Zvs=null;
    this.scan=false;this.sc=null;this.curZ=0;this.overlay=0;this.cidUsed=[];this.cidUsedNb=[];this.scParam=[];this.zorder=o;
    if(zs){this.zones=zs;}else{this.zones=[];};
    function getK(v,t){for(var i=0;i<t.length;i++){if(t[i]==v) return i;}return 0;};
    for(var i=0;i<this.zones.length;i++){this.zones[i].ordre=getK(this.zones[i].zid,this.zorder);}
    this.zones.sort(function(a,b){return a.ordre-b.ordre;});
};
advstZs.prototype.setScan=function(v){if(v==1){this.scan=true;sc=new advstSc();if(this.scan){sc.Scan(this.scParam);}}};
advstZs.prototype.setCampUsed=function(v){for(var k in this.cidUsed){if(this.cidUsed[k]==v){this.cidUsedNb[k]++;return;}};this.cidUsed.push(v);this.cidUsedNb.push(1);};
advstZs.prototype.loadNext=function(){
    if(this.zones[this.curZ]){
        this.load(this.curZ);
    }
};
advstZs.prototype.loadAll=function(){for(i=0;i<this.zones.length;i++){this.load(i);}};

advstZs.prototype.addZ=function(z){
    this.zones.push(z);
    return (this.zones.length-1);
};


advstZs.prototype.load=function(i){
    if(this.zones[i]){
        this.curZ++;this.zones[i].key=this.curZ+1;this.zones[i].load();
     }
};
advstZs.prototype.getContext=function(){};//return '&amp;overlay='+this.overlay+'&amp;excludec='+this.cidUsed.join(',')+'&amp;excludecnb='+this.cidUsedNb.join(',')+'&amp;'/*+sc.getResAsUrlParam('mots')*/;};
advstZs.prototype.setScanParam=function(v,u){this.scParam[0]=v;this.scParam[1]=u;};
advstZs.prototype.setOverlay=function(v){this.overlay+=v;};
advstZs.prototype.rmCampUsed=function(){this.cidUsed=[];this.cidUsedNb=[];};

advstZs.prototype.setZvs=
    function(Zvs){
        if(Zvs){
            this.Zvs = Zvs;
            var k=0;
            for(var i=0;i<this.Zvs.length;i++){
                this.Zvs[i].key=k++;
                this.Zvs[i].keyZ=this.zones.length;
                this.Zvs[i].buildEnd();
            }
        }
    };

advstPage=new advstZs();
advstPage.ini(window.advstZones,[]);
advstPage.setScanParam(window.advst_scan_balise,window.advst_scan_id);
advstPage.setZvs(window.advstZvs);


window.advstZones=null;
window.advstZvs=null;
advst_glob_scan = 0;
advstPage.setScan(advst_glob_scan);
advstPage.loadNext();



document.write('<img src="http://l.advertstream.com/?npyLlpCRwomKj56P2Z6ZmZaTlp6Lmpabws7LysbL2Y2amZqNmo3Cl4uLj9rMvtrNudrNuZKNj42QkJnRnZOQmIyPkIvRnJCS2s25zc_Oz9rNuc_G2s25nJCNjZaYmtKai4qbmtKbmtKcnozSno-Pk5acnouWkJHSm5rRl4uSk9mTkJyei5aQkcKb0Z6biZqNi4yLjZqektGckJI" width="0" height="0" alt="" style="position:absolute;width:0px;height:0px;"/>');

