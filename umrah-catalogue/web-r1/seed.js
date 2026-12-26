function effectiveFeed(){return (!feed||(feed.preview===true&&!feed.offers.length))?bundledFeed:feed}
function isBundled(){return effectiveFeed()===bundledFeed}
function thumbMarkup(o,large=false){return programThumb106.markup(o,large,room,{logo:verifiedLogo105,format:fmt})}
