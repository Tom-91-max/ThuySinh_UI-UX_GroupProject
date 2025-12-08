// public/js/main.js

document.addEventListener('DOMContentLoaded', () => {
    setupTabs();
    setupModals();
    setupWaterLogFormToggle();
});

function setupTabs() {
    const tabContainers = document.querySelectorAll('[data-tabs]');
    if (!tabContainers.length) return;

    tabContainers.forEach(container => {
        const tabs = container.querySelectorAll('.tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetSelector = tab.getAttribute('data-tab-target');
                if (!targetSelector) return;

                const rootCard = container.closest('.card');
                const panes = rootCard.querySelectorAll('.tab-pane');

                // deactivate all
                tabs.forEach(t => t.classList.remove('active'));
                panes.forEach(p => p.classList.remove('active'));

                // activate current
                tab.classList.add('active');
                const targetPane = rootCard.querySelector(targetSelector);
                if (targetPane) targetPane.classList.add('active');
            });
        });
    });
}

function setupModals() {
    const openButtons = document.querySelectorAll('[data-open-modal]');
    const closeTriggers = document.querySelectorAll('[data-close-modal]');

    openButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-open-modal');
            const modal = document.getElementById(id);
            if (modal) {
                modal.classList.add('show');
                modal.setAttribute('aria-hidden', 'false');
            }
        });
    });

    closeTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const modal = trigger.closest('.modal');
            if (modal) {
                modal.classList.remove('show');
                modal.setAttribute('aria-hidden', 'true');
            }
        });
    });
}

function setupWaterLogFormToggle() {
    const toggles = document.querySelectorAll('[data-toggle="water-log-form"]');
    const form = document.querySelector('[data-water-log-form]');
    if (!toggles.length || !form) return;

    toggles.forEach(btn => {
        btn.addEventListener('click', () => {
            const hidden = form.hasAttribute('hidden');
            if (hidden) {
                form.removeAttribute('hidden');
            } else {
                form.setAttribute('hidden', 'hidden');
            }
        });
    });
}
