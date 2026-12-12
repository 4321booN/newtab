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
const rows = shortcut_container.children
const edit_button = document.getElementById("edit-button")
const edit_menu = document.getElementById("edit-menu")

let shortcuts = []
let loaded_shortcut_info = []


function update_shortcuts() {
    for (const shortcut of shortcuts) {
        index = shortcuts.indexOf(shortcut)
        shortcut.textContent = loaded_shortcut_info[index]["name"]
        shortcut.href = loaded_shortcut_info[index]["href"]
    }
}

function toggle_edit_menu_visibility() {
    console.log(edit_menu.style.visibility == "visible")
    if (edit_menu.style.visibility == "visible") {
        edit_menu.style.visibility = "hidden"
    } else {
        edit_menu.style.visibility = "visible"
    }
}


edit_button.addEventListener("click", toggle_edit_menu_visibility)

for (const row of rows) {
    for (const shortcut of row.children) {
        shortcuts.push(shortcut)
    }
}

if (!document.cookie) {
    loaded_shortcut_info = DEFAULT_COOKIE
} else {
    loaded_shortcut_info = JSON.parse(document.cookie)
}
update_shortcuts()

