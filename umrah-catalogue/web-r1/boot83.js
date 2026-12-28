/* Single first render after feature initialization, preserving the static startup display. */
(()=>{const start=()=>{window.safirReady83=true;window.SafirControl81?.consumeBoot();window.safirLocationBoot83?.();if(document.getElementById('portalBootR27'))render()};if(window.SafirControl81)window.SafirControl81.whenReady(start);else start()})();
