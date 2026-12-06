/* تبديل اللغة عربي / English — يترجم الواجهة والرسائل الديناميكية معاً */
(function(){
  var EXACT = {
    'ص':'AM','م':'PM','انضمام':'Join','مُسجَّل ✓':'Joined ✓',
    'صباح':'Morning','نوم':'Sleep','خروج':'Away','الآن':'Now','بعد الظهر':'Afternoon',
    'فتح الباب':'Unlock door','قفل الباب':'Lock door','مفتوحة':'Open','مغلقة':'Closed',
    'نظيفة':'Clean','شاغرة':'Vacant','ليلاس':'Lilas','التقييم':'Rating','غرفة':'Room','مطفأ':'Off','مطفأة':'Off'
  };
  var PHRASES = [
    ['اتصال سلس... وضيافة رقمية فاخرة','Seamless connection... luxury digital hospitality'],
    ['مرحباً بك في المنتجع','Welcome to the resort'],
    ['جهازك اتصل بشبكة "Resort-Guest". أكمل تسجيل الدخول للحصول على إنترنت آمن والوصول إلى خدمات غرفتك.','Your device is connected to "Resort-Guest". Complete sign-in to get secure internet and access your room services.'],
    ['متابعة تسجيل الدخول','Continue to sign in'],
    ['Resort-Guest · متصل','Resort-Guest · Connected'],
    ['تسجيل دخول الضيف','Guest sign-in'],
    ['أدخل رقم الغرفة واسم العائلة كما في الحجز','Enter your room number and family name as on your booking'],
    ['أدخل رقم الغرفة واسم العائلة للمتابعة.','Enter your room number and family name to continue.'],
    ['رقم الغرفة','Room number'],['اسم العائلة','Family name'],
    ['مثال: ليلاس','e.g. Lilas'],['مثال: 214','e.g. 214'],
    ['اتصال آمن بالواي فاي','Connect securely to Wi-Fi'],
    ['يتم عزل جهازك في شبكة فرعية خاصة بغرفتك (WPA3 + VLAN) — لا يمكن لأي ضيف آخر رؤية جهازك.','Your device is isolated on a private subnet for your room (WPA3 + VLAN) — no other guest can see your device.'],
    ['نُزل الشاطئ','Shore Lodge'],['أهلاً، أسرة','Welcome, family'],
    ['متصل بأمان — WPA3','Securely connected — WPA3'],
    ['مفتاحك الرقمي صالح حتى المغادرة غداً 12:00 ظهراً','Your digital key is valid until checkout tomorrow at 12:00 noon'],
    ['الفعاليات','Events'],['غرفتي','My room'],['الخدمات','Services'],['الأمان','Security'],
    ['يوغا الشروق على الشاطئ','Sunrise yoga on the beach'],['الشاطئ الجنوبي · مستوى مبتدئ','South beach · Beginner level'],
    ['رحلة غوص للشعاب المرجانية','Coral reef diving trip'],['مركز الغوص · مدتها ساعتان','Diving centre · 2 hours'],
    ['كرة الطائرة الشاطئية','Beach volleyball'],['ملعب الشاطئ · لكل الأعمار','Beach court · All ages'],
    ['غروب وشواء على الرمل','Sunset BBQ on the sand'],['الرصيف الخشبي · حجز مطلوب','Wooden pier · Booking required'],
    ['أجواء الغرفة','Room scenes'],
    ['قفل الباب الذكي','Smart door lock'],['مقفل · آمن','Locked · Secure'],['مفتوح الآن','Open now'],
    ['يمكنك أيضاً فتح الباب عبر هاتفك كبديل عن البطاقة','You can also unlock the door with your phone instead of a keycard'],
    ['تم قفل الباب تلقائياً.','The door locked automatically.'],
    ['الباب مفتوح — سيُقفل تلقائياً خلال دقيقة لو لم يُغلق يدوياً.','The door is open — it will lock automatically within a minute if not closed manually.'],
    ['🔒 تم قفل الباب','🔒 Door locked'],['🔓 تم فتح الباب','🔓 Door unlocked'],
    ['تم فتح الباب بالمفتاح الرقمي','door unlocked with the digital key'],['تم قفل الباب','door locked'],
    ['إضاءة الغرفة','Room lighting'],['مضاءة · دافئة','On · Warm'],['خافت','Dim'],['ساطع','Bright'],
    ['تكييف الغرفة','Air conditioning'],['الستائر الذكية','Smart curtains'],['مغلقة بالكامل','Fully closed'],
    ['آلة القهوة','Coffee machine'],['قهوة عربية · جاهزة للتشغيل','Arabic coffee · Ready'],
    ['تشغيل مرة أخرى','Brew again'],['تشغيل الآن','Start now'],['جارٍ التحضير…','Brewing…'],['جارٍ تحضير القهوة…','Brewing coffee…'],
    ['☕ القهوة جاهزة — بالهناء!','☕ Coffee is ready — enjoy!'],['جدولة يومية','Schedule daily'],
    ['تم جدولة القهوة يومياً الساعة','Coffee scheduled daily at'],['— ستُحضَّر تلقائياً قبل استيقاظك.','— it will brew automatically before you wake up.'],
    ['تمت جدولة القهوة الساعة','Coffee scheduled at'],
    ['طلب تنظيف الغرفة','Request room cleaning'],['اختر الوقت المناسب لك','Choose a time that suits you'],
    ['عدم الإزعاج','Do not disturb'],['عدم إزعاج','Do not disturb'],['تحديد وقت','Set time'],['بعد الظهر','afternoon'],
    ['تم جدولة التنظيف الساعة','Cleaning scheduled at'],['وإرساله لفريق التدبير المنزلي.','and sent to housekeeping.'],
    ['تم إرسال طلبك لفريق التدبير المنزلي:','Your request was sent to housekeeping:'],
    ['فريق التدبير المنزلي يعمل في غرفتك حالياً.','Housekeeping is working in your room right now.'],
    ['تم إعلام فريق النظافة بعدم الإزعاج حتى إشعار آخر.','Housekeeping has been told: do not disturb until further notice.'],
    ['بدأ فريق التدبير المنزلي تنظيف غرفتك الآن.','Housekeeping has started cleaning your room.'],
    ['تم الانتهاء من تنظيف غرفتك ✓','Your room cleaning is complete ✓'],
    ['اطلب ما تحتاجه وسيصل مباشرة لفريق الفندق.','Request what you need and it goes straight to the hotel team.'],
    ['مناشف إضافية','Extra towels'],['وسائد إضافية','Extra pillows'],['مياه وعصائر','Water & juices'],
    ['فطور في الغرفة','Breakfast in room'],['طلب صيانة','Maintenance request'],['تمديد المغادرة','Late checkout'],
    ['اطلب الآن','Order now'],['قيد التنفيذ…','In progress…'],
    ['كيف كانت إقامتك؟','How was your stay?'],['إرسال التقييم','Submit rating'],
    ['شكراً لك! يصل رأيك لإدارة الفندق مباشرة.','Thank you! Your feedback goes straight to hotel management.'],
    ['تشفير WPA3','WPA3 encryption'],['أعلى معيار تشفير متاح لحماية بيانات جهازك أثناء التصفح.','The highest encryption standard available to protect your device data while browsing.'],
    ['عزل شبكي لكل غرفة','Per-room network isolation'],['جهازك على شبكة فرعية معزولة، فلا يمكن لأي جهاز ضيف آخر الوصول إليه.','Your device is on an isolated subnet, so no other guest device can reach it.'],
    ['انتهاء صلاحية تلقائي','Automatic expiry'],['تُقفل الجلسة وصلاحيات التحكم بالأجهزة تلقائياً عند تسجيل المغادرة.','The session and device-control permissions lock automatically at checkout.'],
    ['مراقبة سلوك الأجهزة','Device behaviour monitoring'],['رصد أي نشاط غير معتاد على شبكتك وتنبيه فريق تقنية المعلومات فوراً.','Unusual activity on your network is detected and the IT team is alerted immediately.'],
    ['قفل ذكي مشفّر','Encrypted smart lock'],['مفتاح الباب الرقمي صالح فقط أثناء إقامتك، ويُلغى تلقائياً عند تسجيل المغادرة.','Your digital door key is valid only during your stay and is cancelled automatically at checkout.'],
    ['تسجيل الخروج ومحاكاة زائر جديد','Sign out and simulate a new guest'],
    ['شرح النظام','How it works'],['لوحة إدارة الفندق · التدبير المنزلي','Hotel admin · Housekeeping'],['لوحة إدارة الفندق','Hotel admin'],
    ['كيف يعمل النظام خلف هذه الشاشة','How the system works behind this screen'],
    ['بوابة دخول ذكية (Captive Portal)','Smart sign-in gateway (Captive Portal)'],
    ['عند اتصال الضيف بالواي فاي، يُحوَّل تلقائياً لصفحة تسجيل تتحقق من رقم الغرفة عبر نظام إدارة الفندق (PMS).','When a guest connects to Wi-Fi, they are redirected to a sign-in page that checks the room number through the hotel management system (PMS).'],
    ['عزل شبكي فوري (VLAN لكل غرفة)','Instant network isolation (a VLAN per room)'],
    ['بمجرد التحقق، يُنشأ للجهاز نطاق شبكي معزول، ويُربط تلقائياً بأجهزة IoT الخاصة بتلك الغرفة فقط.','Once verified, an isolated network segment is created for the device and linked automatically to that room\'s IoT devices only.'],
    ['طبقة IoT موحّدة (Matter / MQTT)','Unified IoT layer (Matter / MQTT)'],
    ['الإضاءة والتكييف وآلة القهوة تتواصل عبر بروتوكول موحّد، فيتحكم بها الضيف بنقرة واحدة من نفس الشاشة.','Lighting, AC and the coffee machine talk over one protocol, so the guest controls them with one tap from the same screen.'],
    ['ربط تشغيلي مع فريق الفندق','Operational link with the hotel team'],
    ['طلب التنظيف أو حالة الغرفة ينعكس لحظياً على لوحة تحكم موظفي التشغيل وحالة الحجز في PMS.','Cleaning requests and room status show instantly on the staff control panel and in the booking status in the PMS.'],
    ['الأدوات المقترحة للـ MVP','Suggested MVP tools'],['معيار الأجهزة: Matter','Device standard: Matter'],['الأمان: WPA3 + VLAN','Security: WPA3 + VLAN'],['PMS تجريبي: قاعدة بيانات JSON','Demo PMS: JSON database'],
    ['تتحدث لحظياً مع شاشة الضيف. جرّب طلب تنظيف من غرفة','Syncs live with the guest screen. Try requesting a cleaning from room'],['ثم تابع الطلب هنا.','then follow the request here.'],
    ['مباشر · متزامن مع PMS','Live · synced with PMS'],
    ['بانتظار الدور','Waiting'],['قيد التنظيف الآن','Cleaning now'],['قيد التنظيف','Cleaning'],
    ['حالة الغرف','Room status'],['طلبات النظافة','Cleaning requests'],['محاكاة مغادرة ضيف (PMS)','Simulate guest checkout (PMS)'],
    ['سجل النشاط','Activity log'],['طلبات خدمة الغرف','Room service requests'],['رضا الضيوف','Guest satisfaction'],
    ['غرفة الضيف','Guest room'],['من تطبيق الضيف','From guest app'],['من PMS','From PMS'],['بعد المغادرة','After checkout'],
    ['لا توجد طلبات نظافة حالياً','No cleaning requests right now'],['لا توجد طلبات خدمة حالياً','No service requests right now'],
    ['تم الانتهاء من التنظيف والغرفة جاهزة','cleaning finished, room ready'],['تم الانتهاء','Done'],['بدء التنظيف','Start cleaning'],['تم التنفيذ','Served'],
    ['اتصل الضيف بالشبكة وعُزل جهازه في','guest connected and device isolated in'],
    ['انتهت جلسة الضيف وأُغلقت صلاحيات التحكم بالأجهزة','guest session ended and device-control permissions closed'],
    ['تشغيل آلة القهوة','coffee machine started'],['تفعيل عدم الإزعاج','do not disturb on'],['بدأ فريق التدبير المنزلي التنظيف','housekeeping started cleaning'],
    ['ألغى الانضمام إلى','cancelled joining'],['انضم إلى','joined'],['تم تسجيلك في:','You joined:'],['تم إلغاء التسجيل','Registration cancelled'],
    ['طلب تنظيف','cleaning request'],['طلب خدمة','service request'],['تم تنفيذ طلب','request completed'],
    ['تم تفعيل:','Activated:'],['تفعيل ','activated '],['وضع النوم','Sleep mode'],['صباح الخير','Good morning'],['وضع الخروج','Away mode'],
    ['تم إرسال طلبك:','Request sent:'],['طلبك قيد التنفيذ بالفعل','Your request is already in progress'],['✓ تم تنفيذ طلبك:','✓ Your request is done:'],
    ['اختر عدد النجوم أولاً','Choose a star rating first'],['شكراً لتقييمك','Thanks for rating'],
    ['اكتملت مزامنة حالة الغرف','room status sync complete'],['لا توجد غرف متاحة لمحاكاة المغادرة','no rooms available for checkout simulation'],
    ['تسجيل مغادرة غرفة','checkout registered for room'],['وإضافة طلب تنظيف تلقائياً','and a cleaning request added automatically'],
    ['🌙 وضع ليلي','🌙 Night mode'],['☀️ وضع نهاري','☀️ Day mode'],['الآن','now']
  ];
  PHRASES.sort(function(a,b){return b[0].length-a[0].length;});
  var RULES = [
    [/قيّم الإقامة (\d) من 5/g,'rated the stay $1 out of 5'],
    [/من (\d+) تقييمات/g,'from $1 ratings'],
    [/(\d+)° مئوية/g,'$1°C'],
    [/مفتوحة · (\d+)%/g,'Open · $1%'],
    [/(\d) من (\d)/g,'$1 of $2'],
    [/الساعة (?=\d)/g,'at '],
    [/غرفة (?=[\dA-Za-z])/g,'Room ']
  ];
  var AR = /[؀-ۿ]/;
  function tr(s){
    var t = s.trim(); if(!t || !AR.test(t)) return s;
    var lead = s.slice(0, s.indexOf(t)), trail = s.slice(s.indexOf(t) + t.length);
    if(EXACT.hasOwnProperty(t)) return lead + EXACT[t] + trail;
    var out = t, i;
    for(i=0;i<PHRASES.length && AR.test(out);i++) if(out.indexOf(PHRASES[i][0])>-1) out = out.split(PHRASES[i][0]).join(PHRASES[i][1]);
    for(i=0;i<RULES.length;i++) out = out.replace(RULES[i][0], RULES[i][1]);
    return lead + out + trail;
  }

  var lang = 'ar', nodes = new Map(), attrs = new Map(), obs = null;
  var ATTRS = ['placeholder','aria-label','alt','title'];

  function doText(n){
    var v = n.nodeValue, e = nodes.get(n);
    if(e && v === e.tr) return;
    var r = tr(v);
    if(r !== v){ nodes.set(n, {orig:v, tr:r}); n.nodeValue = r; }
  }
  function walk(root){
    if(root.nodeType === 3){ doText(root); return; }
    if(root.nodeType !== 1) return;
    var tag = root.tagName; if(tag === 'SCRIPT' || tag === 'STYLE') return;
    ATTRS.forEach(function(a){
      if(root.hasAttribute(a)){
        var v = root.getAttribute(a), r = tr(v);
        if(r !== v){ if(!attrs.has(root)) attrs.set(root, {}); attrs.get(root)[a] = v; root.setAttribute(a, r); }
      }
    });
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var n; while((n = w.nextNode())) doText(n);
    root.querySelectorAll('[placeholder],[aria-label],[alt],[title]').forEach(function(el){
      ATTRS.forEach(function(a){
        if(el.hasAttribute(a)){
          var v = el.getAttribute(a), r = tr(v);
          if(r !== v){ if(!attrs.has(el)) attrs.set(el, {}); if(!(a in attrs.get(el))) attrs.get(el)[a] = v; el.setAttribute(a, r); }
        }
      });
    });
  }
  function start(){
    walk(document.body);
    obs = new MutationObserver(function(recs){
      obs.disconnect();
      recs.forEach(function(r){
        if(r.type === 'characterData') doText(r.target);
        else r.addedNodes.forEach(function(n){ walk(n); });
      });
      obs.observe(document.body,{childList:true,characterData:true,subtree:true});
    });
    obs.observe(document.body,{childList:true,characterData:true,subtree:true});
  }
  function stop(){
    if(obs){ obs.disconnect(); obs = null; }
    nodes.forEach(function(e, n){ if(n.nodeValue === e.tr) n.nodeValue = e.orig; });
    nodes.clear();
    attrs.forEach(function(o, el){ for(var a in o) el.setAttribute(a, o[a]); });
    attrs.clear();
  }

  function setLang(l){
    if(l === lang) return;
    lang = l;
    var root = document.documentElement;
    var inp = document.getElementById('lastName');
    if(l === 'en'){
      root.setAttribute('lang','en'); root.setAttribute('dir','ltr');
      if(inp && inp.value === 'ليلاس') inp.value = 'Lilas';
      start();
    } else {
      stop();
      root.setAttribute('lang','ar'); root.setAttribute('dir','rtl');
      if(inp && inp.value === 'Lilas') inp.value = 'ليلاس';
    }
    var b = document.getElementById('langBtn');
    if(b) b.textContent = l === 'en' ? 'عربي' : 'English';
    try{ localStorage.setItem('madeef-lang', l); }catch(e){}
  }
  window.toggleLang = function(){ setLang(lang === 'ar' ? 'en' : 'ar'); };

  var saved = null;
  try{ saved = localStorage.getItem('madeef-lang'); }catch(e){}
  if(/[?&]lang=en/.test(location.search)) saved = 'en';
  if(saved === 'en') setLang('en');
})();
