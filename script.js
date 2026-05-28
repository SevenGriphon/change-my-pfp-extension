old_pfps = [];
new_pfps = [];

function replace_src(element, filter_src, new_src)
{
    if (element.src == filter_src)
    {
        element.src = new_src;
    }
}

function replace_pfps(elements, filter_src_list, new_src_list)
{
    for (let i = 0; i < elements.length; i++) {
        const element = elements[i];
        for (let j = 0; j < filter_src_list.length; j++) {
            const filter_src = filter_src_list[j];
            const new_src = new_src_list[j];
            replace_src(element, filter_src, new_src);
        }
    }
}

function start_observer()
{
    const observer = new MutationObserver(
        () => replace_pfps(document.querySelectorAll("img"), old_pfps, new_pfps)
    );

    observer.observe(document, {childList : true, subtree : true});
}

chrome.storage.local.get(["ext_status"]).then((result) => 
{
    console.log(`the extension is ${result.ext_status}`);
    if (result.ext_status == "ON")
    {
        chrome.storage.local.get(["profiles", "size"]).then((result) =>
            {
                profiles = result.profiles;
                if (!profiles)
                {
                    console.log("No profiles found!");
                    return;
                }
                console.log(profiles[0])
                for (let i = 0; i < result.size; i++) {
                    old_pfps.push(profiles[i].old_url);
                    new_pfps.push(profiles[i].new_url);
                }
                console.log(old_pfps);
                start_observer();
            });
    }
});