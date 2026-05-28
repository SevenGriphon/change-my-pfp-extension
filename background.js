// old url: https://static.42.tech/user-pictures/3e6d4915-6a3b-4de3-9461-2fc8843c5c1e
// new url: https://i.pinimg.com/736x/06/a1/6d/06a16d4588a1767d40082a48c59c9e65.jpg
debug = false;

if (debug)
    chrome.storage.local.clear();

chrome.runtime.onInstalled.addListener(
    () => 
    {
        chrome.storage.local.get(["ext_status", "current_old_url", "current_new_url"]).then(
            (result) =>
            {
                console.log(result);
                if (!result.ext_status)
                {
                     chrome.storage.local.set({ext_status : "ON"});
                }
                if (!result.old_url)
                {
                    if (debug)
                        chrome.storage.local.set({current_old_url : "https://static.42.tech/user-pictures/3e6d4915-6a3b-4de3-9461-2fc8843c5c1e"});
                    else
                        chrome.storage.local.set({current_old_url : ""});
                }
                if (!result.new_url)
                {
                    if (debug)
                        chrome.storage.local.set({current_new_url : "https://i.pinimg.com/736x/06/a1/6d/06a16d4588a1767d40082a48c59c9e65.jpg"});
                    else
                        chrome.storage.local.set({current_new_url : ""});
                }
            }
        )
    }
);
