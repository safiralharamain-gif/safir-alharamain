function effectiveFeed(){return (!feed||(feed.preview===true&&!feed.offers.length))?(window.SafirControl81?.getFeed()||bundledFeed):feed}
function isBundled(){return effectiveFeed()===bundledFeed}
function thumbMarkup(o,large=false,r=room){return programThumb106.markup(o,large,r,{logo:verifiedLogo105,format:fmt})}
