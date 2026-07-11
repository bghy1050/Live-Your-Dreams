(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"点击继续6_atlas_1", frames: [[0,0,1919,198],[0,200,1919,198],[0,400,1919,198],[0,600,1919,198],[0,800,1919,198],[0,1000,1919,198],[386,1200,785,99],[1142,1301,638,99],[1173,1200,647,99],[0,1418,831,99],[386,1301,754,99],[0,1200,384,216]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.CachedBmp_71 = function() {
	this.initialize(ss["点击继续6_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_70 = function() {
	this.initialize(ss["点击继续6_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_69 = function() {
	this.initialize(ss["点击继续6_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_68 = function() {
	this.initialize(ss["点击继续6_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_67 = function() {
	this.initialize(ss["点击继续6_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_66 = function() {
	this.initialize(ss["点击继续6_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_65 = function() {
	this.initialize(ss["点击继续6_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_64 = function() {
	this.initialize(ss["点击继续6_atlas_1"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_63 = function() {
	this.initialize(ss["点击继续6_atlas_1"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_62 = function() {
	this.initialize(ss["点击继续6_atlas_1"]);
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_61 = function() {
	this.initialize(ss["点击继续6_atlas_1"]);
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib._378002a3a8bc46d49d4976bfd930eac5jpegtplva9rns2rl98downsize_watermark_1_6_b = function() {
	this.initialize(ss["点击继续6_atlas_1"]);
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.文字改点击继续1 = function() {
	this.initialize(img.文字改点击继续1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2848,1600);


(lib.元件1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 图层_1
	this.shape = new cjs.Shape();
	var sprImg_shape = cjs.SpriteSheetUtils.extractFrame(ss["点击继续6_atlas_1"],11);
	sprImg_shape.onload = function(){
		this.shape.graphics.bf(sprImg_shape, null, new cjs.Matrix2D(1,0,0,1,-192,-108)).s().p("A9/Q4IAA6vILjAAIAAnAMAwcAAAMAAAAhvg")
	}.bind(this);
	this.shape.setTransform(192,108);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1).to({scaleX:1.193,scaleY:1.193,x:192.0488,y:108.04},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-37,-20.8,458.1,257.7);


// stage content:
(lib.点击继续6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,244];
	// timeline functions:
	this.frame_0 = function() {
		playSound("RiverFlowsInYou你的心河钢琴版纯音乐");
	}
	this.frame_244 = function() {
		/* 在此帧处停止
		时间轴将在插入此代码的帧处停止/暂停。
		也可用于停止/暂停影片剪辑的时间轴。
		*/
		
		this.stop();
		
		/* 单击以转到 Web 页
		单击指定的元件实例会在新浏览器窗口中加载 URL。
		
		说明:
		1. 用所需 URL 地址替换 http://www.adobe.com。
		   保留引号 ("")。
		*/
		
		this.button_1.addEventListener("click", fl_ClickToGoToWebPage);
		
		function fl_ClickToGoToWebPage() {
			window.open("游戏开始-1.html", "_self");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(244).call(this.frame_244).wait(1));

	// 继续
	this.button_1 = new lib.元件1();
	this.button_1.name = "button_1";
	this.button_1.setTransform(1468.8,1606.7,1.6539,1.6539,0,0,0,192.1,108);
	this.button_1._off = true;
	new cjs.ButtonHelper(this.button_1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.button_1).wait(225).to({_off:false},0).wait(1).to({regX:192,x:1468,y:1571.8},0).wait(1).to({x:1467.35,y:1536.95},0).wait(1).to({x:1466.7,y:1502.1},0).wait(1).to({x:1466.05,y:1467.2},0).wait(1).to({x:1465.4,y:1432.35},0).wait(1).to({x:1464.75,y:1397.5},0).wait(1).to({x:1464.15,y:1362.65},0).wait(1).to({x:1463.5,y:1327.75},0).wait(1).to({x:1462.85,y:1292.9},0).wait(1).to({x:1462.2,y:1258.05},0).wait(1).to({x:1461.55,y:1223.2},0).wait(1).to({x:1460.9,y:1188.3},0).wait(1).to({x:1460.25,y:1153.45},0).wait(1).to({x:1459.65,y:1118.6},0).wait(1).to({x:1459,y:1083.75},0).wait(1).to({x:1458.35,y:1048.85},0).wait(1).to({x:1457.7,y:1014},0).wait(1).to({x:1457.05,y:979.15},0).wait(1).to({x:1456.4,y:944.25},0).wait(1));

	// 特效
	this.instance = new lib.CachedBmp_61();
	this.instance.setTransform(3538.05,1157.6);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(154).to({_off:false},0).wait(1).to({x:3488.73,y:1158.0229},0).wait(1).to({x:3439.41,y:1158.4457},0).wait(1).to({x:3390.09,y:1158.8686},0).wait(1).to({x:3340.77,y:1159.2914},0).wait(1).to({x:3291.45,y:1159.7143},0).wait(1).to({x:3242.13,y:1160.1371},0).wait(1).to({x:3192.81,y:1160.56},0).wait(1).to({x:3143.49,y:1160.9829},0).wait(1).to({x:3094.17,y:1161.4057},0).wait(1).to({x:3044.85,y:1161.8286},0).wait(1).to({x:2995.53,y:1162.2514},0).wait(1).to({x:2946.21,y:1162.6743},0).wait(1).to({x:2896.89,y:1163.0971},0).wait(1).to({x:2847.57,y:1163.52},0).wait(1).to({x:2798.25,y:1163.9429},0).wait(1).to({x:2748.93,y:1164.3657},0).wait(1).to({x:2699.61,y:1164.7886},0).wait(1).to({x:2650.29,y:1165.2114},0).wait(1).to({x:2600.97,y:1165.6343},0).wait(1).to({x:2551.65,y:1166.0571},0).wait(1).to({x:2502.33,y:1166.48},0).wait(1).to({x:2453.01,y:1166.9029},0).wait(1).to({x:2403.69,y:1167.3257},0).wait(1).to({x:2354.37,y:1167.7486},0).wait(1).to({x:2305.05,y:1168.1714},0).wait(1).to({x:2255.73,y:1168.5943},0).wait(1).to({x:2206.41,y:1169.0171},0).wait(1).to({x:2157.09,y:1169.44},0).wait(1).to({x:2107.77,y:1169.8629},0).wait(1).to({x:2058.45,y:1170.2857},0).wait(1).to({x:2009.13,y:1170.7086},0).wait(1).to({x:1959.81,y:1171.1314},0).wait(1).to({x:1910.49,y:1171.5543},0).wait(1).to({x:1861.17,y:1171.9771},0).wait(1).to({x:1811.85,y:1172.4},0).wait(1).to({x:1762.53,y:1172.8229},0).wait(1).to({x:1713.21,y:1173.2457},0).wait(1).to({x:1663.89,y:1173.6686},0).wait(1).to({x:1614.57,y:1174.0914},0).wait(1).to({x:1565.25,y:1174.5143},0).wait(1).to({x:1515.93,y:1174.9371},0).wait(1).to({x:1466.61,y:1175.36},0).wait(1).to({x:1417.29,y:1175.7829},0).wait(1).to({x:1367.97,y:1176.2057},0).wait(1).to({x:1318.65,y:1176.6286},0).wait(1).to({x:1269.33,y:1177.0514},0).wait(1).to({x:1220.01,y:1177.4743},0).wait(1).to({x:1170.69,y:1177.8971},0).wait(1).to({x:1121.37,y:1178.32},0).wait(1).to({x:1072.05,y:1178.7429},0).wait(1).to({x:1022.73,y:1179.1657},0).wait(1).to({x:973.41,y:1179.5886},0).wait(1).to({x:924.09,y:1180.0114},0).wait(1).to({x:874.77,y:1180.4343},0).wait(1).to({x:825.45,y:1180.8571},0).wait(1).to({x:776.13,y:1181.28},0).wait(1).to({x:726.81,y:1181.7029},0).wait(1).to({x:677.49,y:1182.1257},0).wait(1).to({x:628.17,y:1182.5486},0).wait(1).to({x:578.85,y:1182.9714},0).wait(1).to({x:529.53,y:1183.3943},0).wait(1).to({x:480.21,y:1183.8171},0).wait(1).to({x:430.89,y:1184.24},0).wait(1).to({x:381.57,y:1184.6629},0).wait(1).to({x:332.25,y:1185.0857},0).wait(1).to({x:282.93,y:1185.5086},0).wait(1).to({x:233.61,y:1185.9314},0).wait(1).to({x:184.29,y:1186.3543},0).wait(1).to({x:134.97,y:1186.7771},0).wait(1).to({x:85.65,y:1187.2},0).wait(21));

	// 后期
	this.instance_1 = new lib.CachedBmp_62();
	this.instance_1.setTransform(3351.25,1013.7);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(154).to({_off:false},0).wait(1).to({x:3304.5986,y:1013.6857},0).wait(1).to({x:3257.9471,y:1013.6714},0).wait(1).to({x:3211.2957,y:1013.6571},0).wait(1).to({x:3164.6443,y:1013.6429},0).wait(1).to({x:3117.9929,y:1013.6286},0).wait(1).to({x:3071.3414,y:1013.6143},0).wait(1).to({x:3024.69,y:1013.6},0).wait(1).to({x:2978.0386,y:1013.5857},0).wait(1).to({x:2931.3871,y:1013.5714},0).wait(1).to({x:2884.7357,y:1013.5571},0).wait(1).to({x:2838.0843,y:1013.5429},0).wait(1).to({x:2791.4329,y:1013.5286},0).wait(1).to({x:2744.7814,y:1013.5143},0).wait(1).to({x:2698.13,y:1013.5},0).wait(1).to({x:2651.4786,y:1013.4857},0).wait(1).to({x:2604.8271,y:1013.4714},0).wait(1).to({x:2558.1757,y:1013.4571},0).wait(1).to({x:2511.5243,y:1013.4429},0).wait(1).to({x:2464.8729,y:1013.4286},0).wait(1).to({x:2418.2214,y:1013.4143},0).wait(1).to({x:2371.57,y:1013.4},0).wait(1).to({x:2324.9186,y:1013.3857},0).wait(1).to({x:2278.2671,y:1013.3714},0).wait(1).to({x:2231.6157,y:1013.3571},0).wait(1).to({x:2184.9643,y:1013.3429},0).wait(1).to({x:2138.3129,y:1013.3286},0).wait(1).to({x:2091.6614,y:1013.3143},0).wait(1).to({x:2045.01,y:1013.3},0).wait(1).to({x:1998.3586,y:1013.2857},0).wait(1).to({x:1951.7071,y:1013.2714},0).wait(1).to({x:1905.0557,y:1013.2571},0).wait(1).to({x:1858.4043,y:1013.2429},0).wait(1).to({x:1811.7529,y:1013.2286},0).wait(1).to({x:1765.1014,y:1013.2143},0).wait(1).to({x:1718.45,y:1013.2},0).wait(1).to({x:1671.7986,y:1013.1857},0).wait(1).to({x:1625.1471,y:1013.1714},0).wait(1).to({x:1578.4957,y:1013.1571},0).wait(1).to({x:1531.8443,y:1013.1429},0).wait(1).to({x:1485.1929,y:1013.1286},0).wait(1).to({x:1438.5414,y:1013.1143},0).wait(1).to({x:1391.89,y:1013.1},0).wait(1).to({x:1345.2386,y:1013.0857},0).wait(1).to({x:1298.5871,y:1013.0714},0).wait(1).to({x:1251.9357,y:1013.0571},0).wait(1).to({x:1205.2843,y:1013.0429},0).wait(1).to({x:1158.6329,y:1013.0286},0).wait(1).to({x:1111.9814,y:1013.0143},0).wait(1).to({x:1065.33,y:1013},0).wait(1).to({x:1018.6786,y:1012.9857},0).wait(1).to({x:972.0271,y:1012.9714},0).wait(1).to({x:925.3757,y:1012.9571},0).wait(1).to({x:878.7243,y:1012.9429},0).wait(1).to({x:832.0729,y:1012.9286},0).wait(1).to({x:785.4214,y:1012.9143},0).wait(1).to({x:738.77,y:1012.9},0).wait(1).to({x:692.1186,y:1012.8857},0).wait(1).to({x:645.4671,y:1012.8714},0).wait(1).to({x:598.8157,y:1012.8571},0).wait(1).to({x:552.1643,y:1012.8429},0).wait(1).to({x:505.5129,y:1012.8286},0).wait(1).to({x:458.8614,y:1012.8143},0).wait(1).to({x:412.21,y:1012.8},0).wait(1).to({x:365.5586,y:1012.7857},0).wait(1).to({x:318.9071,y:1012.7714},0).wait(1).to({x:272.2557,y:1012.7571},0).wait(1).to({x:225.6043,y:1012.7429},0).wait(1).to({x:178.9529,y:1012.7286},0).wait(1).to({x:132.3014,y:1012.7143},0).wait(1).to({x:85.65,y:1012.7},0).wait(21));

	// 音乐
	this.instance_2 = new lib.CachedBmp_63();
	this.instance_2.setTransform(3161.35,845.3);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(154).to({_off:false},0).wait(1).to({x:3117.4114,y:845.2857},0).wait(1).to({x:3073.4729,y:845.2714},0).wait(1).to({x:3029.5343,y:845.2571},0).wait(1).to({x:2985.5957,y:845.2429},0).wait(1).to({x:2941.6571,y:845.2286},0).wait(1).to({x:2897.7186,y:845.2143},0).wait(1).to({x:2853.78,y:845.2},0).wait(1).to({x:2809.8414,y:845.1857},0).wait(1).to({x:2765.9029,y:845.1714},0).wait(1).to({x:2721.9643,y:845.1571},0).wait(1).to({x:2678.0257,y:845.1429},0).wait(1).to({x:2634.0871,y:845.1286},0).wait(1).to({x:2590.1486,y:845.1143},0).wait(1).to({x:2546.21,y:845.1},0).wait(1).to({x:2502.2714,y:845.0857},0).wait(1).to({x:2458.3329,y:845.0714},0).wait(1).to({x:2414.3943,y:845.0571},0).wait(1).to({x:2370.4557,y:845.0429},0).wait(1).to({x:2326.5171,y:845.0286},0).wait(1).to({x:2282.5786,y:845.0143},0).wait(1).to({x:2238.64,y:845},0).wait(1).to({x:2194.7014,y:844.9857},0).wait(1).to({x:2150.7629,y:844.9714},0).wait(1).to({x:2106.8243,y:844.9571},0).wait(1).to({x:2062.8857,y:844.9429},0).wait(1).to({x:2018.9471,y:844.9286},0).wait(1).to({x:1975.0086,y:844.9143},0).wait(1).to({x:1931.07,y:844.9},0).wait(1).to({x:1887.1314,y:844.8857},0).wait(1).to({x:1843.1929,y:844.8714},0).wait(1).to({x:1799.2543,y:844.8571},0).wait(1).to({x:1755.3157,y:844.8429},0).wait(1).to({x:1711.3771,y:844.8286},0).wait(1).to({x:1667.4386,y:844.8143},0).wait(1).to({x:1623.5,y:844.8},0).wait(1).to({x:1579.5614,y:844.7857},0).wait(1).to({x:1535.6229,y:844.7714},0).wait(1).to({x:1491.6843,y:844.7571},0).wait(1).to({x:1447.7457,y:844.7429},0).wait(1).to({x:1403.8071,y:844.7286},0).wait(1).to({x:1359.8686,y:844.7143},0).wait(1).to({x:1315.93,y:844.7},0).wait(1).to({x:1271.9914,y:844.6857},0).wait(1).to({x:1228.0529,y:844.6714},0).wait(1).to({x:1184.1143,y:844.6571},0).wait(1).to({x:1140.1757,y:844.6429},0).wait(1).to({x:1096.2371,y:844.6286},0).wait(1).to({x:1052.2986,y:844.6143},0).wait(1).to({x:1008.36,y:844.6},0).wait(1).to({x:964.4214,y:844.5857},0).wait(1).to({x:920.4829,y:844.5714},0).wait(1).to({x:876.5443,y:844.5571},0).wait(1).to({x:832.6057,y:844.5429},0).wait(1).to({x:788.6671,y:844.5286},0).wait(1).to({x:744.7286,y:844.5143},0).wait(1).to({x:700.79,y:844.5},0).wait(1).to({x:656.8514,y:844.4857},0).wait(1).to({x:612.9129,y:844.4714},0).wait(1).to({x:568.9743,y:844.4571},0).wait(1).to({x:525.0357,y:844.4429},0).wait(1).to({x:481.0971,y:844.4286},0).wait(1).to({x:437.1586,y:844.4143},0).wait(1).to({x:393.22,y:844.4},0).wait(1).to({x:349.2814,y:844.3857},0).wait(1).to({x:305.3429,y:844.3714},0).wait(1).to({x:261.4043,y:844.3571},0).wait(1).to({x:217.4657,y:844.3429},0).wait(1).to({x:173.5271,y:844.3286},0).wait(1).to({x:129.5886,y:844.3143},0).wait(1).to({x:85.65,y:844.3},0).wait(21));

	// 绘画
	this.instance_3 = new lib.CachedBmp_64();
	this.instance_3.setTransform(3023.55,667.7);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(154).to({_off:false},0).wait(1).to({x:2981.58,y:667.6857},0).wait(1).to({x:2939.61,y:667.6714},0).wait(1).to({x:2897.64,y:667.6571},0).wait(1).to({x:2855.67,y:667.6429},0).wait(1).to({x:2813.7,y:667.6286},0).wait(1).to({x:2771.73,y:667.6143},0).wait(1).to({x:2729.76,y:667.6},0).wait(1).to({x:2687.79,y:667.5857},0).wait(1).to({x:2645.82,y:667.5714},0).wait(1).to({x:2603.85,y:667.5571},0).wait(1).to({x:2561.88,y:667.5429},0).wait(1).to({x:2519.91,y:667.5286},0).wait(1).to({x:2477.94,y:667.5143},0).wait(1).to({x:2435.97,y:667.5},0).wait(1).to({x:2394,y:667.4857},0).wait(1).to({x:2352.03,y:667.4714},0).wait(1).to({x:2310.06,y:667.4571},0).wait(1).to({x:2268.09,y:667.4429},0).wait(1).to({x:2226.12,y:667.4286},0).wait(1).to({x:2184.15,y:667.4143},0).wait(1).to({x:2142.18,y:667.4},0).wait(1).to({x:2100.21,y:667.3857},0).wait(1).to({x:2058.24,y:667.3714},0).wait(1).to({x:2016.27,y:667.3571},0).wait(1).to({x:1974.3,y:667.3429},0).wait(1).to({x:1932.33,y:667.3286},0).wait(1).to({x:1890.36,y:667.3143},0).wait(1).to({x:1848.39,y:667.3},0).wait(1).to({x:1806.42,y:667.2857},0).wait(1).to({x:1764.45,y:667.2714},0).wait(1).to({x:1722.48,y:667.2571},0).wait(1).to({x:1680.51,y:667.2429},0).wait(1).to({x:1638.54,y:667.2286},0).wait(1).to({x:1596.57,y:667.2143},0).wait(1).to({x:1554.6,y:667.2},0).wait(1).to({x:1512.63,y:667.1857},0).wait(1).to({x:1470.66,y:667.1714},0).wait(1).to({x:1428.69,y:667.1571},0).wait(1).to({x:1386.72,y:667.1429},0).wait(1).to({x:1344.75,y:667.1286},0).wait(1).to({x:1302.78,y:667.1143},0).wait(1).to({x:1260.81,y:667.1},0).wait(1).to({x:1218.84,y:667.0857},0).wait(1).to({x:1176.87,y:667.0714},0).wait(1).to({x:1134.9,y:667.0571},0).wait(1).to({x:1092.93,y:667.0429},0).wait(1).to({x:1050.96,y:667.0286},0).wait(1).to({x:1008.99,y:667.0143},0).wait(1).to({x:967.02,y:667},0).wait(1).to({x:925.05,y:666.9857},0).wait(1).to({x:883.08,y:666.9714},0).wait(1).to({x:841.11,y:666.9571},0).wait(1).to({x:799.14,y:666.9429},0).wait(1).to({x:757.17,y:666.9286},0).wait(1).to({x:715.2,y:666.9143},0).wait(1).to({x:673.23,y:666.9},0).wait(1).to({x:631.26,y:666.8857},0).wait(1).to({x:589.29,y:666.8714},0).wait(1).to({x:547.32,y:666.8571},0).wait(1).to({x:505.35,y:666.8429},0).wait(1).to({x:463.38,y:666.8286},0).wait(1).to({x:421.41,y:666.8143},0).wait(1).to({x:379.44,y:666.8},0).wait(1).to({x:337.47,y:666.7857},0).wait(1).to({x:295.5,y:666.7714},0).wait(1).to({x:253.53,y:666.7571},0).wait(1).to({x:211.56,y:666.7429},0).wait(1).to({x:169.59,y:666.7286},0).wait(1).to({x:127.62,y:666.7143},0).wait(1).to({x:85.65,y:666.7},0).wait(21));

	// 弹幕
	this.instance_4 = new lib.CachedBmp_65();
	this.instance_4.setTransform(2849,498.15);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(154).to({_off:false},0).wait(1).to({x:2809.5236,y:498.1357},0).wait(1).to({x:2770.0471,y:498.1214},0).wait(1).to({x:2730.5707,y:498.1071},0).wait(1).to({x:2691.0943,y:498.0929},0).wait(1).to({x:2651.6179,y:498.0786},0).wait(1).to({x:2612.1414,y:498.0643},0).wait(1).to({x:2572.665,y:498.05},0).wait(1).to({x:2533.1886,y:498.0357},0).wait(1).to({x:2493.7121,y:498.0214},0).wait(1).to({x:2454.2357,y:498.0071},0).wait(1).to({x:2414.7593,y:497.9929},0).wait(1).to({x:2375.2829,y:497.9786},0).wait(1).to({x:2335.8064,y:497.9643},0).wait(1).to({x:2296.33,y:497.95},0).wait(1).to({x:2256.8536,y:497.9357},0).wait(1).to({x:2217.3771,y:497.9214},0).wait(1).to({x:2177.9007,y:497.9071},0).wait(1).to({x:2138.4243,y:497.8929},0).wait(1).to({x:2098.9479,y:497.8786},0).wait(1).to({x:2059.4714,y:497.8643},0).wait(1).to({x:2019.995,y:497.85},0).wait(1).to({x:1980.5186,y:497.8357},0).wait(1).to({x:1941.0421,y:497.8214},0).wait(1).to({x:1901.5657,y:497.8071},0).wait(1).to({x:1862.0893,y:497.7929},0).wait(1).to({x:1822.6129,y:497.7786},0).wait(1).to({x:1783.1364,y:497.7643},0).wait(1).to({x:1743.66,y:497.75},0).wait(1).to({x:1704.1836,y:497.7357},0).wait(1).to({x:1664.7071,y:497.7214},0).wait(1).to({x:1625.2307,y:497.7071},0).wait(1).to({x:1585.7543,y:497.6929},0).wait(1).to({x:1546.2779,y:497.6786},0).wait(1).to({x:1506.8014,y:497.6643},0).wait(1).to({x:1467.325,y:497.65},0).wait(1).to({x:1427.8486,y:497.6357},0).wait(1).to({x:1388.3721,y:497.6214},0).wait(1).to({x:1348.8957,y:497.6071},0).wait(1).to({x:1309.4193,y:497.5929},0).wait(1).to({x:1269.9429,y:497.5786},0).wait(1).to({x:1230.4664,y:497.5643},0).wait(1).to({x:1190.99,y:497.55},0).wait(1).to({x:1151.5136,y:497.5357},0).wait(1).to({x:1112.0371,y:497.5214},0).wait(1).to({x:1072.5607,y:497.5071},0).wait(1).to({x:1033.0843,y:497.4929},0).wait(1).to({x:993.6079,y:497.4786},0).wait(1).to({x:954.1314,y:497.4643},0).wait(1).to({x:914.655,y:497.45},0).wait(1).to({x:875.1786,y:497.4357},0).wait(1).to({x:835.7021,y:497.4214},0).wait(1).to({x:796.2257,y:497.4071},0).wait(1).to({x:756.7493,y:497.3929},0).wait(1).to({x:717.2729,y:497.3786},0).wait(1).to({x:677.7964,y:497.3643},0).wait(1).to({x:638.32,y:497.35},0).wait(1).to({x:598.8436,y:497.3357},0).wait(1).to({x:559.3671,y:497.3214},0).wait(1).to({x:519.8907,y:497.3071},0).wait(1).to({x:480.4143,y:497.2929},0).wait(1).to({x:440.9379,y:497.2786},0).wait(1).to({x:401.4614,y:497.2643},0).wait(1).to({x:361.985,y:497.25},0).wait(1).to({x:322.5086,y:497.2357},0).wait(1).to({x:283.0321,y:497.2214},0).wait(1).to({x:243.5557,y:497.2071},0).wait(1).to({x:204.0793,y:497.1929},0).wait(1).to({x:164.6029,y:497.1786},0).wait(1).to({x:125.1264,y:497.1643},0).wait(1).to({x:85.65,y:497.15},0).wait(21));

	// 图层_2
	this.instance_5 = new lib.CachedBmp_66();
	this.instance_5.setTransform(1082.1,221.05,0.5,0.5);

	this.instance_6 = new lib.CachedBmp_67();
	this.instance_6.setTransform(1082.1,221.05,0.5,0.5);

	this.instance_7 = new lib.CachedBmp_68();
	this.instance_7.setTransform(1082.1,221.05,0.5,0.5);

	this.instance_8 = new lib.CachedBmp_69();
	this.instance_8.setTransform(1082.1,221.05,0.5,0.5);

	this.instance_9 = new lib.CachedBmp_70();
	this.instance_9.setTransform(1262.8,221.05,0.5,0.5);

	this.instance_10 = new lib.CachedBmp_71();
	this.instance_10.setTransform(1262.8,221.05,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5}]}).to({state:[{t:this.instance_6}]},23).to({state:[{t:this.instance_7}]},33).to({state:[{t:this.instance_8}]},35).to({state:[{t:this.instance_9}]},31).to({state:[{t:this.instance_10}]},32).wait(91));

	// 图层_1
	this.instance_11 = new lib.文字改点击继续1();

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(245));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(1416,750,2876.1000000000004,1069.8);
// library properties:
lib.properties = {
	id: 'FEC522D24ABFF846877D618E2101CD2B',
	width: 2832,
	height: 1500,
	fps: 25,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/文字改点击继续1.png?1782756946852", id:"文字改点击继续1"},
		{src:"images/点击继续6_atlas_1.png?1782756946825", id:"点击继续6_atlas_1"},
		{src:"sounds/RiverFlowsInYou你的心河钢琴版纯音乐.mp3?1782756946852", id:"RiverFlowsInYou你的心河钢琴版纯音乐"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['FEC522D24ABFF846877D618E2101CD2B'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;