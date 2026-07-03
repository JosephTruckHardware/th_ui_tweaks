(() => {
    const FORMAT = "MMM D, YYYY h:mm A";

    function formatTimestamp(el) {
        const $el = $(el);
        const ts = $el.data("timestamp");
        if (!ts) return;
        const formatted = moment(ts).format(FORMAT);
        if ($el.text() !== formatted) {
            $el.text(formatted);
        }
    }

    function formatAllTimestamps(root = document) {
        $(root).find(".frappe-timestamp").each(function () {
            formatTimestamp(this);
        });
    }

    // Initial pass in case anything's already on screen
    $(document).ready(() => formatAllTimestamps());

    // Catch every future render, no matter what triggered it
    const observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
            for (const node of mutation.addedNodes) {
                if (node.nodeType !== 1) continue; // only elements

                if (node.classList && node.classList.contains("frappe-timestamp")) {
                    formatTimestamp(node);
                } else if (node.querySelectorAll) {
                    node.querySelectorAll(".frappe-timestamp").forEach(formatTimestamp);
                }
            }
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true,
    });
})();