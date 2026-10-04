var scriptUrl =
    "https://www.youtube.com/s/player/afc53320/www-widgetapi.vflset/www-widgetapi.js";

try {
    var ttPolicy = window.trustedTypes.createPolicy(
        "youtube-widget-api",
        {
            createScriptURL: function (x) {
                return x;
            }
        }
    );
    scriptUrl = ttPolicy.createScriptURL(scriptUrl);
} catch (e) {}

/* YT base objects */
var YT;
if (!window["YT"]) {
    YT = { loading: 0, loaded: 0 };
}

var YTConfig;
if (!window["YTConfig"]) {
    YTConfig = { host: "https://www.youtube.com" };
}

/* Load YouTube Widget API */
if (!YT.loading) {
    YT.loading = 1;

    (function () {
        var callbacks = [];

        YT.ready = function (fn) {
            if (YT.loaded) {
                fn();
            } else {
                callbacks.push(fn);
            }
        };

        window.onYTReady = function () {
            YT.loaded = 1;
            for (var i = 0; i < callbacks.length; i++) {
                try {
                    callbacks[i]();
                } catch (e) {}
            }
        };

        YT.setConfig = function (config) {
            for (var key in config) {
                if (config.hasOwnProperty(key)) {
                    YTConfig[key] = config[key];
                }
            }
        };

        var script = document.createElement("script");
        script.type = "text/javascript";
        script.id = "www-widgetapi-script";
        script.src = scriptUrl;
        script.async = true;

        var currentScript = document.currentScript;
        if (currentScript) {
            var nonce =
                currentScript.nonce ||
                currentScript.getAttribute("nonce");
            if (nonce) {
                script.setAttribute("nonce", nonce);
            }
        }

        var firstScript = document.getElementsByTagName("script")[0];
        firstScript.parentNode.insertBefore(script, firstScript);
    })();
}



let player;



function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        videoId: 'zXVUpEX9Sr0',
        playerVars: {
            rel: 0,
            modestbranding: 1,

        },
        events: {
            onReady: updateTitle
        }
    });
}

function updateTitle() {
    const title = player.getVideoData().title;
    document.getElementById("videoTitle").innerText = title;
}

// Playlist click

const items = document.querySelectorAll(".course__playlist li");
const pdfBtn = document.getElementById("pdfBtn");

items.forEach(item => {
    console.log(item.getAttribute('datavideo'))
    item.addEventListener("click", () => {

        items.forEach(i => i.classList.remove("active"));
        item.classList.add("active");
        

        const videoId = item.getAttribute('datavideo')
        const pdf = item.datapdf;

        player.loadVideoById(videoId);
        pdfBtn.href = pdf;

        // Small delay so title updates correctly
        setTimeout(() => {
            updateTitle();
        }, 500);
    });
});

window.addEventListener("scroll", () => {
    document.querySelector("nav").classList.toggle(
        "window-scroll",
        window.scrollY > 0
    );
});