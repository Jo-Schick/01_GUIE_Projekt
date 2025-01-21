document.addEventListener('DOMContentLoaded', function () {
    const urlParams = new URLSearchParams(window.location.search);

    // Tab-Wechsel basierend auf URL-Parameter tab=?
    const tab = urlParams.get('tab');
    if (tab) {
        const tabs = document.querySelectorAll('ul[data-uk-tab] li');
        const index = ["2024", "2023", "2022", "2021", "archive"].indexOf(tab.toLowerCase());
        if (index !== -1) {
            UIkit.tab(tabs[index].parentNode).show(index);
        }
    }

    // Scrollen zu einer ID basierend auf URL-Parameter id=?
    // Timeout, damit die Seite geladen hat, bevor gescrollt wird
    setTimeout(() => {
        const id = urlParams.get('id');
        if (id) {
            const element = document.getElementById(id);
            if (element) {
                const elementTop = element.getBoundingClientRect().top + window.pageYOffset;
                const offset = 100;
                const offsetPosition = elementTop - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    }, 100);
});
