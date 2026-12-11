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
let shortcuts = []

for (const row of rows) {
    for (const shortcut of row.children) {
        shortcuts.push(shortcut)
    }
}

if (!document.cookie) {
    document.cookie = JSON.stringify(DEFAULT_COOKIE)
}

for (const shortcut of shortcuts) {
    index = shortcuts.indexOf(shortcut)
    shortcut.textContent = DEFAULT_COOKIE[index]["name"]
    shortcut.href = DEFAULT_COOKIE[index]["href"]
}


