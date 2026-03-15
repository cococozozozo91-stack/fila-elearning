// Loads the saved system logo on every page
(function () {
    function applyLogo() {
        const saved = localStorage.getItem('systemLogo');
        if (!saved) return;
        document.querySelectorAll('img[src="logo.png"], img[alt="Logo"]').forEach(function (img) {
            img.src = saved;
            img.style.display = '';
        });
    }
    // Run immediately if DOM is ready, otherwise wait
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyLogo);
    } else {
        applyLogo();
    }
})();
