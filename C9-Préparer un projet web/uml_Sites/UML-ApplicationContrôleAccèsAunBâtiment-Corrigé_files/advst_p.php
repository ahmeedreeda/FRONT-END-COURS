
// Lib Alea
// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
window.advst_get_alea = function ()
{
    var tst =
        Math.floor(((new Date()).getTime() / 1000) + (Math.random() * 10000));
        
    return tst;
};
// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

function advst_get_ref() {
	var e, win = window, err=false;
	
    try {
        while (win.frameElement && (win.frameElement.tagName.toLowerCase() == 'iframe')) {
            win = win.parent;
        }
    } catch (e) {
        err = true;
    }
    
    if (err) {
        try {
        	var parts = win.document.referrer.split(/\/+/g);
            return parts[1];
        } catch (e) {}
    }
    
    try {
        return win.location.hostname;
    } catch (e) {}
    
    return '';
}
var advst_get_params = function (params)
{
    var b, a = params.length;
    
    for(b=0; b<a; b++)
    {
        params[b] = params[b].join('=');
    }
    return params.join('&amp;');
};
var advst_params = [];

    advst_params.push(['zoneid', window.advst_zoneid]);
    advst_params.push(['width', window.advst_width]);
    advst_params.push(['height', window.advst_height]);
if (window.advst_parrainage) advst_params.push(['parr', window.advst_parrainage]);
if (window.advst_parrainage_style) advst_params.push(['parrStyle', window.advst_parrainage_style]);
if (window.advst_parrainage_position) advst_params.push(['parrPos', window.advst_parrainage_position]);
if (window.advst_track_click_affiliate) {
    advst_params.push(['trackClickAffiliate', escape(window.advst_track_click_affiliate)]);
    window.advst_track_click_affiliate = null;
}

var special = [];
special[0] = ((typeof window.advst_slide_in     != 'undefined') && (advst_slide_in     == 0)) ? 0 : 1;
special[1] = ((typeof window.advst_popup_dhtml  != 'undefined') && (advst_popup_dhtml  == 0)) ? 0 : 1;
special[2] = ((typeof window.advst_corner       != 'undefined') && (advst_corner       == 0)) ? 0 : 1;
special[3] = ((typeof window.advst_ad_messenger != 'undefined') && (advst_ad_messenger == 0)) ? 0 : 1;
special[4] = ((typeof window.advst_popup        != 'undefined') && (advst_popup        == 0)) ? 0 : 1;

advst_params.push(['special', special.join('')]);

var zoneid = '';
var len = advst_params.length;

for (var i=0; i<len; i++) {
    
    if (advst_params[i][0] == 'zoneid') {
        zoneid = advst_params[i][1];
        break;
    }
}

try {
	var pap = typeof(pap) == 'undefined' ? 1 : 0;
} catch (ex) {
	var pap = 0;
}

if (zoneid)
{
        
        
    var domain = advst_get_ref();
    
    advst_params.push(['nav', 'ch']);
    advst_params.push(['version', '19']);
    advst_params.push(['os', 'win']);
    
    advst_params.push(['domain', domain]);
    advst_params.push(['r', Math.random()]);
    advst_params.push(['alea', window.advst_get_alea()]);
    
    advst_params = advst_get_params(advst_params);
    
    var str =
        '<' + 'script type="text/javascript" src="http://d.advertstream.com/a/adjs2.php?' + advst_params + '">' +
        '<' + '/script>';
    document.write('<img src="http://l.advertstream.com/?p=npyLlpCRwoWQkZo&ref='+domain+'&zoneid='+zoneid+'&pap='+pap+'" width="0" height="0" alt="" style="position:absolute;width:0px;height:0px;" />');
    document.write(str);
    
        
        
        
    try {
    
    var _pusq=_pusq || [];
    (function(){
	    var pusVisitorData = pusVisitorData || {};
	    var u=(('https:'==document.location.protocol)?'https://secure.':'http://www.')+'anonymousdmp.com/';
	    var su=u.replace(/www|secure/,'static');
	    _pusq.push(['setIdp', '70fd205a']);
	    _pusq.push(['setTrackerUrl', u+'p']);
	    _pusq.push(['setTrackerStaticUrl', su]);
	    _pusq.push(['setVisitorData', pusVisitorData || {}]);
	    _pusq.push(['send']);
	    var s=document.createElement('script');
	    s.type='text/javascript';
	    s.defer=true;
	    s.async=true;
	    s.src=su+'t.js';
	    var p=document.getElementsByTagName('script')[0];
	    p.parentNode.insertBefore(s,p);
    })();
    
    } catch (e) {}
    
    
}
