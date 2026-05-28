checkbox = document.querySelector("#state");
oldUrlField = document.querySelector("#oldPfpUrl");
newUrlField = document.querySelector("#newPfpUrl");
checkboxLabel = document.querySelector("#stateText");
addButton = document.querySelector(".addButton");

function set_checkbox_text(text)
{
    console.log(checkboxLabel);
    checkboxLabel.textContent = text;
    checkboxLabel.classList.remove(text == "ON" ? "off" : "on");
    checkboxLabel.classList.add(text == "ON" ? "on" : "off");
}

chrome.storage.local.get(["ext_status", "current_old_url", "current_new_url"]).then(
    (result) =>
    {
        console.log(result);
        set_checkbox_text(result.ext_status);
        checkbox.checked = result.ext_status == "ON" ? true : false;
        oldUrlField.value = result.current_old_url;
        newUrlField.value = result.current_new_url;
    }
)

checkbox.addEventListener("input", 
    () => {
        chrome.storage.local.set({ext_status : checkbox.checked ? "ON" : "OFF"});
        set_checkbox_text(checkbox.checked ? "ON" : "OFF");
    }
);

oldUrlField.addEventListener("input",
    () => {
        chrome.storage.local.set({current_old_url : oldUrlField.value});
    }
)

newUrlField.addEventListener("input",
    () => {
        chrome.storage.local.set({current_new_url : newUrlField.value});
        console.log(addButton);
    }
)

addButton.addEventListener("click",
    () => {
        console.log("Click!");
        chrome.storage.local.get(["size", "profiles"]).then(
            (result) =>
            {
                profiles = result.profiles ? result.profiles : {};
                console.log(profiles);
                size = result.size ? result.size : 0;
                profiles[size] = {
                    old_url : oldUrlField.value,
                    new_url : newUrlField.value
                };
                chrome.storage.local.set({profiles : profiles}).then(
                    () => 
                    {
                        chrome.storage.local.get(["profiles", "ext_status"]).then(
                            (result) => {
                                console.log(result);
                            }
                        );
                    }
                );
                chrome.storage.local.set({size : size + 1});
            }
        )
    }
)