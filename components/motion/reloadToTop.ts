/**
 * Inline <head> script: a refresh starts at the top instead of restoring a
 * mid-page position. Manual restoration is held only through this one load,
 * then handed back to the browser so Back and Forward still return the
 * visitor to where they were.
 */
export const reloadToTop = `(function(){try{var n=performance.getEntriesByType("navigation")[0];if(!n||n.type!=="reload"||location.hash||!("scrollRestoration" in history))return;history.scrollRestoration="manual";scrollTo(0,0);addEventListener("load",function(){scrollTo(0,0);setTimeout(function(){history.scrollRestoration="auto"},600)},{once:true})}catch(e){}})();`;
