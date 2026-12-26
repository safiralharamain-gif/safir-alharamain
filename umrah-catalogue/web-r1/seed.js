function effectiveFeed(){return (!feed||(feed.preview===true&&!feed.offers.length))?bundledFeed:feed}
function isBundled(){return effectiveFeed()===bundledFeed}
function thumbMarkup(o,large=false){return programThumb106.markup(o,large,room,{logo:verifiedLogo105,format:fmt})+(o?.id==='asl1448_13_jan21'&&fullMatch115(o)?'<figure class="janFlyer118 '+(large?'large':'small')+'"><img src="aslJan21Flyer.webp" alt="إعلان أصل المقام الأصلي لعمرة 21 يناير 2027" loading="lazy"><figcaption>من الإعلان الأصلي · أرقام الاتصال محجوبة</figcaption></figure>':'')}
