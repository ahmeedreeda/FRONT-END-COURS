var advst_suff = 65;
window.advst_is_array = function (obj)
{
    return window.advst_is_typeof(obj, 'Array');
};

window.advst_is_object = function (obj)
{
    return window.advst_is_typeof(obj, 'Object');
};

window.advst_is_string = function (obj)
{
    return window.advst_is_typeof(obj, 'String');
};

window.advst_is_typeof = function (obj, type)
{
    if (!window.advst_is_defined(obj)) {
        return false;
    }
    if (obj.constructor.toString().indexOf(type) == -1) {
        return false;
    }
    return true;
};

window.advst_is_defined = function (obj)
{
    if (typeof obj == 'undefined') {
        return false;
    }
    return true;
};

// Lib Alea
// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
window.advst_get_alea = function ()
{
    var tst =
        Math.floor(((new Date()).getTime() / 1000) + (Math.random() * 10000));
        
    return tst;
};
// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
// Lib Event
// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
window.advst_add_event = function (obj, evt, fct)
{
    var ie = navigator.userAgent.toLowerCase().indexOf('msie') != -1;
    if (ie) {
        obj.attachEvent('on' + evt, fct);
    } else {
        obj.addEventListener(evt, fct, false);
    }
};

window.advst_remove_event = function (obj, evt, fct)
{
    if (navigator.userAgent.toLowerCase().indexOf('msie') != -1) {
        obj.detachEvent('on' + evt, fct);
    } else {
        obj.removeEventListener(evt, fct, false);
    }
};
// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -



window.advst_get_referrer = function ()
{
    var win = window;
    var ref;

    if (win == top) {
        return top.document.URL;
    }

    while (true) {
        try {
            if (win != top && win.document.referrer) {
                ref = win.document.referrer;
            } else {
                ref = win.document.URL;
            }
        } catch (e) {}
        
        if (win == top) {
            break;
        }
        win = win.parent;
    }
    
    return ref;
};



window.advst_browser_detect = {
	init: function () {
		this.browser = this.searchString(this.dataBrowser) || "An unknown browser";
		this.version = this.searchVersion(navigator.userAgent)
			|| this.searchVersion(navigator.appVersion)
			|| "an unknown version";
		this.OS = this.searchString(this.dataOS) || "an unknown OS";
	},
	searchString: function (data) {
		for (var i=0;i<data.length;i++)	{
			var dataString = data[i].string;
			var dataProp = data[i].prop;
			this.versionSearchString = data[i].versionSearch || data[i].identity;
			if (dataString) {
				if (dataString.indexOf(data[i].subString) != -1)
					return data[i].identity;
			}
			else if (dataProp)
				return data[i].identity;
		}
	},
	searchVersion: function (dataString) {
		var index = dataString.indexOf(this.versionSearchString);
		if (index == -1) return;
		return parseFloat(dataString.substring(index+this.versionSearchString.length+1));
	},
	dataBrowser: [
		{
			string: navigator.userAgent,
			subString: "Chrome",
			identity: "Chrome"
		},
		{ 	string: navigator.userAgent,
			subString: "OmniWeb",
			versionSearch: "OmniWeb/",
			identity: "OmniWeb"
		},
		{
			string: navigator.vendor,
			subString: "Apple",
			identity: "Safari",
			versionSearch: "Version"
		},
		{
			prop: window.opera,
			identity: "Opera",
			versionSearch: "Version"
		},
		{
			string: navigator.vendor,
			subString: "iCab",
			identity: "iCab"
		},
		{
			string: navigator.vendor,
			subString: "KDE",
			identity: "Konqueror"
		},
		{
			string: navigator.userAgent,
			subString: "Firefox",
			identity: "Firefox"
		},
		{
			string: navigator.vendor,
			subString: "Camino",
			identity: "Camino"
		},
		{		// for newer Netscapes (6+)
			string: navigator.userAgent,
			subString: "Netscape",
			identity: "Netscape"
		},
		{
			string: navigator.userAgent,
			subString: "MSIE",
			identity: "Explorer",
			versionSearch: "MSIE"
		},
		{
			string: navigator.userAgent,
			subString: "Mobile Safari",
			identity: "MSafari",
			versionSearch: "Version"
		},
		{
			string: navigator.userAgent,
			subString: "Gecko",
			identity: "Mozilla",
			versionSearch: "rv"
		},
		{ 		// for older Netscapes (4-)
			string: navigator.userAgent,
			subString: "Mozilla",
			identity: "Netscape",
			versionSearch: "Mozilla"
		}
	],
	dataOS : [
		{
			string: navigator.platform,
			subString: "Win",
			identity: "Windows"
		},
		{
			string: navigator.platform,
			subString: "Mac",
			identity: "Mac"
		},
		{
			   string: navigator.userAgent,
			   subString: "iPhone",
			   identity: "iPhone/iPod"
	    },
		{
			string: navigator.platform,
			subString: "Linux",
			identity: "Linux"
		}
	]

};
window.advst_browser_detect.init();


(function (suff) {

    var suff = suff;
    
    var banW = null;
    var banH = null;
    var zone = null;
    var banner = null;
    var code = null;
    var refresh = null;
    var domain = null;
    var version = null;
    var limit = 0;
    var tst = null;
    var code = null;
    var bakl = null;
    var bakb = null;
    var forcedDomain = null;
    
    /**
     * Récupère les variables du format
     */
    function initVars()
    {
      try {
          if (advstBak) {
              bakl = advstBak.l;
              bakb = advstBak.b;
          }
      } catch (e) {}
    
      tst = window.advst_get_alea();
      
      banW = window['advst_vars_' + suff]['banW'];
      banH = window['advst_vars_' + suff]['banH'];
      zone = window['advst_vars_' + suff]['zone'];
      banner = window['advst_vars_' + suff]['banner'];
      code = window['advst_vars_' + suff]['code'];
      refresh = window['advst_vars_' + suff]['refresh'];
      version = window['advst_vars_' + suff]['version'];
      
      if (typeof window['advst_vars_' + suff]['forcedDomain'] != 'undefined') {
    	  domain = window['advst_vars_' + suff]['forcedDomain'];
      } else {
	      domain = window['advst_vars_' + suff]['domain'] + '.advertstream.com';
      }
      if (typeof window["advst_vars_" + suff]["limit"] != 'undefined') {
        limit = window["advst_vars_" + suff]["limit"];
      }
    }
    
    /**
     * Ajoute les événements
     */
    function addEvents()
    {
        window.advst_add_event(window, 'message', receiver);
    }
    
    /**
     * Recoit un postMessage
     */
    function receiver(e)
    {
        if (e.origin == 'http://'+domain
            || e.origin == 'https://'+domain
        ) {
            if (e.data == 'ad-rotation'+tst) {
                reload();
            }
        }
    }
    
    /**
     * Recharge l'iframe
     */
    function reload()
    {
        document.getElementById('advst_ifr_rotation_'+tst).innerHTML = code;
    }
    
    /**
     * Ecrit le code html du format
     */
    function writeHtml()
    {
        if (!window.advst_is_array(refresh)) {
            var refreshMin = '&refresh='+refresh;
            var refreshMax = '';
        } else {
            var refreshMin = '&refresh='+refresh[0];
            var refreshMax = '&refreshmax='+refresh[1];
        }
        var paramsRefresh = refreshMin + refreshMax;
        
        var nav = window.advst_browser_detect.browser;
        var ver = window.advst_browser_detect.version;
        var os  = window.advst_browser_detect.OS;
        var ref = window.advst_get_referrer();
        
        var bak = '';
        
        try {
            if (bakl && bakb) {
                bak = '&amp;bakl='+escape(bakl)+'&amp;bakb='+escape(bakb);
            }
        } catch (e) {}
        
        var banU = '//'+domain+'/publicite/i/10.php?code='+code+paramsRefresh+'&amp;w='+banW+'&amp;h='+banH+'&amp;zone='+zone+'&amp;banner='+banner+'&amp;version='+version+'&amp;nav='+escape(nav)+'&amp;ver='+escape(ver)+'&amp;os='+escape(os)+'&amp;tst='+tst+'&amp;referrer='+escape(ref)+'&amp;limit='+limit+bak;
        code =
            '<'+'iframe src="'+banU+'" width="'+banW+'" height="'+banH+'" frameborder="0" scrolling="no" marginheight="0" marginwidth="0" allowTransparency="true" noresize="noresize">'+
            '<'+'/iframe>';
        
        document.write(
            '<'+'div id="advst_ifr_rotation_'+tst+'">'+code+'<'+'/div>');
    }
    
    /**
     * Lance le process
     */
    function doProcess()
    {
      initVars();
      addEvents();
      writeHtml();
    }
    doProcess();
    
})(advst_suff);

