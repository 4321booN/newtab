DEFAULT_COOKIE = {
    "shortcuts": [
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
    ],
}

shortcut_container = document.getElementById("shortcut-container")
console.log(shortcut_container.children)
shortcuts = []

for (let row = 0; row <= shortcut_container.children.length; row ++) {
    for (let shortcut = 0; shortcut <= row.children.length; shortcut ++) {
        shortcuts.push(shortcut)
    }
}

console.log(shortcuts)