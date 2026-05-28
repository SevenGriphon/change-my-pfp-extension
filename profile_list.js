profile_list = document.querySelector("#profileList")
template = document.querySelector("#profile_entry_template").content;
console.log(template);

chrome.storage.local.get(["profiles", "size"]).then(
    (result) => {
        profiles = result.profiles ? result.profiles : {};
        size = result.size ? result.size : 0;
        if (size == 0)
        {
            return;
        }
        for (let i = 0; i < size; i++) {
            const profile = profiles[i];
            entry = template.cloneNode(true)
            entry.querySelector(".oldPfpUrl").value = profile.old_url;
            entry.querySelector(".newPfpUrl").value = profile.new_url;
            profile_list.appendChild(entry);
        }
    })