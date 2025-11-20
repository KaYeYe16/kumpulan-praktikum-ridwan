<script>
    let highlighted=false;

    function highlightText() {
        const spans = document.querySelectorAll("p span");
        spans.forEach(span => {
            if (!highlighted) {
                span.classList.add("highlight");
                } else {
                span.classList.remove("highlight");
                }
        });
        highlighted = !highlighted;
    }
</script>