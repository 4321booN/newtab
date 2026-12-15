DEFAULT_COOKIE = [
    {
        "name": "Gmail",
        "href": "https://mail.google.com/"
    },
    {
        "name": "Google Account",
        "href": "https://myaccount.google.com/"
    },
    {
        "name": "Tumblr",
        "href": "https://tumblr.com/"
    },
    {
        "name": "Youtube",
        "href": "https://youtube.com/"
    },
    {
        "name": "Freesound",
        "href": "https://freesound.org/"
    },
    {
        "name": "Chord Identifier",
        "href": "https://chord.rocks/piano/identify-chord/"
    },
    {
        "name": "Minecraft Wiki",
        "href": "https://minecraft.wiki/"
    },
    {
        "name": "Github",
        "href": "https://github.com/"
    },
]
const shortcut_container = document.getElementById("shortcut-container")
const shortcut_rows = shortcut_container.children
const edit_button = document.getElementById("edit-button")
const edit_menu = document.getElementById("edit-menu")
const edit_container = document.getElementById("edit-container")
const edit_rows = edit_container.children

let shortcuts = []
let editors = []
let loaded_shortcut_info = []


function update_shortcuts() {
    for (const shortcut of shortcuts) {
        index = shortcuts.indexOf(shortcut)
        shortcut.textContent = loaded_shortcut_info[index]["name"]
        shortcut.href = loaded_shortcut_info[index]["href"]
    }
    for (const editor of editors) {
        index = editors.indexOf(editor)
        editor["name"].value = loaded_shortcut_info[index]["name"]
        editor["url"].value = loaded_shortcut_info[index]["href"]
    }
}


function save_shortcuts() {
    for (const editor of editors) {
        index = editors.indexOf(editor)
        loaded_shortcut_info[index]["name"] = editor["name"].value
        loaded_shortcut_info[index]["href"] = editor["url"].value
    }
    localStorage.setItem("shortcuts", JSON.stringify(loaded_shortcut_info))
}


function toggle_edit_menu_visibility() {
    if (edit_menu.style.visibility == "visible") {
        edit_menu.style.visibility = "hidden"
        save_shortcuts()
        update_shortcuts()
    } else {
        edit_menu.style.visibility = "visible"
    }
}


edit_button.addEventListener("click", toggle_edit_menu_visibility)

for (const row of shortcut_rows) {
    for (const shortcut of row.children) {
        shortcuts.push(shortcut)
    }
}
for (const row of edit_rows) {
    for (const editor of row.children) {
        editors.push({"name": editor.querySelector("#name"), "url": editor.querySelector("#url")})
    }
}

if (!localStorage.getItem("shortcuts")) {
    localStorage.setItem("shortcuts", JSON.stringify(DEFAULT_COOKIE))
}
loaded_shortcut_info = JSON.parse(localStorage.getItem("shortcuts"))
update_shortcuts()

