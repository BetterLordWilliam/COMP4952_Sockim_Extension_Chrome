// browser.browserAction.onClicked.addListener(() => {
//     browser.sidebarAction.open();
// });

let opened = false;

// chrome.action.onClicked.addListener(() => {
//     console.log('The action button was clicked');
//     opened = !opened;
//     chrome.sidePanel.setOptions({
//         path: 'popup/sockim.html',
//         enabled: opened
//     });
// });

chrome.sidePanel
    .setPanelBehavior({ openPanelOnActionClick: true })
    .catch((err) => console.log(err));
