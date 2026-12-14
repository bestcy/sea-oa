    var time =500;
    var h = 0;

    function topadCount()
    {
        if(time>0)
        {
            time--;
            h = h+5;
        }
        else
        {
            return;
        }
        if(h>185)  //高度
        {
            return;
        }
        document.getElementById("topad").style.display = "";
        document.getElementById("topad").style.height = h+"px";
        setTimeout("topadCount()",50);
    }

   function showAds()
    {
        //topadCount();   去掉下移
        setTimeout("topnoneAds()",20000); //停留时间自己适当调整
    }

    var T = 185;
    var N = 185; //高度
    function topnoneAds()
    {
        if(T>0)
        {
            T--;
            N = N-40;
        }
        else
        {
            return;
        }
        if(N<0)
        {
            document.getElementById("topad").style.display = "none";
            return;
        }

        document.getElementById("topad").style.height = N+"px";
        setTimeout("topnoneAds()",20);
    }

   // document.writeln("<div id=\"topad\" style=\"margin:auto; display:none;top:0px; height:0px; overflow:hidden; text-align:center;margin-top:0px; margin-bottom:0px;\">");
//document.writeln("<a rel=\"nofollow href=\"\/pers\/reg.asp\" target=\"_blank\"><img src=\"\/ad\/gg_index_top01.jpg\" width=\"995\" height=\"157\" border=\"0\" \/><\/a>");
//document.writeln("<\/div>");
showAds();

