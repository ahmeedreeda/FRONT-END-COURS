(function () {

    var diffback;
    var passback;
    var win;

    function initVars()
    {
        win = window;
        diffback = false;
        passback = false;
        
        while (true) {
            try {
                if (win.advstBak) {
                    diffback = win.advstBak;
                    break;
                }
            } catch (e) {}

            if (win == top) {
                break;
            }
            win = win.parent;
        }
        win = window;
        while (true) {
            try {
                if (win.advst_passback) {
                    passback = win.advst_passback;
                    break;
                }
            } catch (e) {}

            if (win == top) {
                break;
            }
            win = win.parent;
        }
    }
    
    function callPassback()
    {
        var zone = passback.zone;
        var banner = passback.banner;

        var src = '//d.advertstream.com/passback-static.php?zone='+zone+'&amp;banner='+banner+'&amp;partner=13614';

        document.write(
            '<'+'script type="text/javascript" src="'+src+'"><'+'/script>'
        );
    }
    
    function doScript()
    {
        try { 
            var l = diffback.l;
            var b = diffback.b;
            
            document.write('<scr'+'ipt type="text/javascript" src="'+b+'"></scr'+'ipt>'); 
            document.write('<'+'img src="'+l+'"  width="0" height="0" style="position:absolute;width:0px;height:0px;" alt=""/>'); 
        } catch(ex) {    
            document.write('<i'+'mg src="http://cl105.advertstream.com/dbg.php?name=passbackEx&var='+ex.message+'&uri=/passback.php?partner=13614&ref=http://d.advertstream.com/publicite/i/10.php?code=PCEtLSBiZWdpbiBhZCB0YWcgLS0%2BPFNDUklQVCBMQU5HVUFHRT0iSmF2YVNjcmlwdCI%2Bb3JkPU1hdGgucmFuZG9tKCkqMTAwMDAwMDAwMDAwMDAwMDA7ZG9jdW1lbnQud3JpdGUoJzxTQ1JJUFQgTEFOR1VBR0U9IkphdmFTY3JpcHQiIFNSQz0iaHR0cDovL2FkLmZyLmRvdWJsZWNsaWNrLm5ldC9hZGovWlpFWFRfcmVjXzFfMzAweDI1MF9hZHYuYzY7c3o9MzAweDI1MDtjbGljaz1odHRwOi8vYWQuYWR2ZXJ0c3RyZWFtLmNvbS9hL2FkY2xpY2sucGhwP2Jhbm5lcmlkPTQ5MzUwJnR5cGVfY2FtcD1DUE0mYW1wO2NwbWU9bXBCZzh2aEpubmRXMWJwZHFaU2RWLTAmYW1wO3pvbmVpZD0zNDIyNiZhbXA7bl9jbGljPTM0MjI2NDA2OTM3NDg5NzkzNiZhbXA7c291cmNlPSZhbXA7ZGVzdD07b3JkPScgKyBvcmQgKyAnPyIgPjxcL1NDUklQVD4nKTs8L1NDUklQVD48Tk9TQ1JJUFQ%2BPEEgSFJFRj0iaHR0cDovL2FkLmZyLmRvdWJsZWNsaWNrLm5ldC9qdW1wL1paRVhUX3JlY18xXzMwMHgyNTBfYWR2LmM2Lztzej0zMDB4MjUwO29yZD0xMjM0NTY3ODk%2FIiBUQVJHRVQ9Il9ibGFuayI%2BPElNRyBTUkM9Imh0dHA6Ly9hZC5mci5kb3VibGVjbGljay5uZXQvYWQvWlpFWFRfcmVjXzFfMzAweDI1MF9hZHYuYzYvO3N6PTMwMHgyNTA7b3JkPTEyMzQ1Njc4OT8iIFdJRFRIPSIzMDAiIEhFSUdIVD0iMjUwIiBCT1JERVI9IjAiIEFMVD0iIj48L0E%2BPC9OT1NDUklQVD48IS0tIEVuZCBhZCB0YWcgLS0%2B&refresh=45&refreshmax=60&w=300&h=250&zone=34226&banner=49350&version=&nav=Chrome&ver=19&os=Windows&tst=1339668822&referrer=http%3A//mrproof.blogspot.com/2010/09/corrige-etude-de-cas-application-de.html&limit=0&bakl=http%3A//l.advertstream.com/%3FnpyLlpCRwp6ZmZacl56YmpKWkYqM2Z2ekZGajZabwsvGzMrP2ZyTlpqRi5abws7Myc7L2YWQkZqWm8LMy83NydmemZmWk5aei5qWm8LOy8rGy9mLho-aoJ2ekZGWmo2aws_ZjJCKjZyawtmRoJabmpGLlpmWnJ6LlpCRwszLzc3JzMvOxsjHycvOx8bIy9mWj8LOz8rRzsvO0cvL0cnH2ZCJmo2TnobCz9mcj5Kaws3Nz8_Zi4aPmqCcnpKPwryvstmPnoaMwrK-2ZOekZiKmsK5rdmTkJiMipmWh5rC2Y-NkJmWk7abws7Gy8fG2ZydwsybzsvMm52Zxsiez8fJzZnIzMudzZ3Gz52cnJ2bnJvM&bakb=http%3A//d.advertstream.com/a/adjs2.php%3Fzoneid%3D34226%26parr%3D1%26parrStyle%3D1%26parrPos%3Dh%26special%3D11111%26nav%3Dch%26version%3D19%26os%3Dwin%26domain%3Dmrproof.blogspot.com%26r%3D0.7019087292719632%26alea%3D1339667309%26excludePartner%255B0%255D%3D13614" />');
            document.write('<img src="http://cl105.advertstream.com/dbg.php?name=passbackHtml&var='+ex.message+'&uri=/passback.php?partner=13614&ref=http://d.advertstream.com/publicite/i/10.php?code=PCEtLSBiZWdpbiBhZCB0YWcgLS0%2BPFNDUklQVCBMQU5HVUFHRT0iSmF2YVNjcmlwdCI%2Bb3JkPU1hdGgucmFuZG9tKCkqMTAwMDAwMDAwMDAwMDAwMDA7ZG9jdW1lbnQud3JpdGUoJzxTQ1JJUFQgTEFOR1VBR0U9IkphdmFTY3JpcHQiIFNSQz0iaHR0cDovL2FkLmZyLmRvdWJsZWNsaWNrLm5ldC9hZGovWlpFWFRfcmVjXzFfMzAweDI1MF9hZHYuYzY7c3o9MzAweDI1MDtjbGljaz1odHRwOi8vYWQuYWR2ZXJ0c3RyZWFtLmNvbS9hL2FkY2xpY2sucGhwP2Jhbm5lcmlkPTQ5MzUwJnR5cGVfY2FtcD1DUE0mYW1wO2NwbWU9bXBCZzh2aEpubmRXMWJwZHFaU2RWLTAmYW1wO3pvbmVpZD0zNDIyNiZhbXA7bl9jbGljPTM0MjI2NDA2OTM3NDg5NzkzNiZhbXA7c291cmNlPSZhbXA7ZGVzdD07b3JkPScgKyBvcmQgKyAnPyIgPjxcL1NDUklQVD4nKTs8L1NDUklQVD48Tk9TQ1JJUFQ%2BPEEgSFJFRj0iaHR0cDovL2FkLmZyLmRvdWJsZWNsaWNrLm5ldC9qdW1wL1paRVhUX3JlY18xXzMwMHgyNTBfYWR2LmM2Lztzej0zMDB4MjUwO29yZD0xMjM0NTY3ODk%2FIiBUQVJHRVQ9Il9ibGFuayI%2BPElNRyBTUkM9Imh0dHA6Ly9hZC5mci5kb3VibGVjbGljay5uZXQvYWQvWlpFWFRfcmVjXzFfMzAweDI1MF9hZHYuYzYvO3N6PTMwMHgyNTA7b3JkPTEyMzQ1Njc4OT8iIFdJRFRIPSIzMDAiIEhFSUdIVD0iMjUwIiBCT1JERVI9IjAiIEFMVD0iIj48L0E%2BPC9OT1NDUklQVD48IS0tIEVuZCBhZCB0YWcgLS0%2B&refresh=45&refreshmax=60&w=300&h=250&zone=34226&banner=49350&version=&nav=Chrome&ver=19&os=Windows&tst=1339668822&referrer=http%3A//mrproof.blogspot.com/2010/09/corrige-etude-de-cas-application-de.html&limit=0&bakl=http%3A//l.advertstream.com/%3FnpyLlpCRwp6ZmZacl56YmpKWkYqM2Z2ekZGajZabwsvGzMrP2ZyTlpqRi5abws7Myc7L2YWQkZqWm8LMy83NydmemZmWk5aei5qWm8LOy8rGy9mLho-aoJ2ekZGWmo2aws_ZjJCKjZyawtmRoJabmpGLlpmWnJ6LlpCRwszLzc3JzMvOxsjHycvOx8bIy9mWj8LOz8rRzsvO0cvL0cnH2ZCJmo2TnobCz9mcj5Kaws3Nz8_Zi4aPmqCcnpKPwryvstmPnoaMwrK-2ZOekZiKmsK5rdmTkJiMipmWh5rC2Y-NkJmWk7abws7Gy8fG2ZydwsybzsvMm52Zxsiez8fJzZnIzMudzZ3Gz52cnJ2bnJvM&bakb=http%3A//d.advertstream.com/a/adjs2.php%3Fzoneid%3D34226%26parr%3D1%26parrStyle%3D1%26parrPos%3Dh%26special%3D11111%26nav%3Dch%26version%3D19%26os%3Dwin%26domain%3Dmrproof.blogspot.com%26r%3D0.7019087292719632%26alea%3D1339667309%26excludePartner%255B0%255D%3D13614" />');
        }
    }
    
    function stopRotation()
    {
        try { if (window.advst_rotationBan) { window.advst_rotationBanStop=true; } } catch(e) {}
        try { if (parent.window.advst_rotationBan) { parent.window.advst_rotationBanStop=true; } } catch(e) {}
        try { if (parent.parent.window.advst_rotationBan) { parent.parent.window.advst_rotationBanStop=true; } } catch(e) {}
    }
    
    function doProcess()
    {
        stopRotation();
        initVars();
        
        if (diffback) {
            doScript();
            return;
        }
        
        if (passback) {
            callPassback();
        }
    }
    
    try {
        doProcess();
    } catch (e) {}

})();

