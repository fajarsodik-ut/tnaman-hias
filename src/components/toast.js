const container = document.createElement('div');
container.className = 'toast-container';
container.id = 'toast-container';

let mounted = false;

function mount() {
    if (!mounted) {
        document.body.appendChild(container);
        mounted = true;
    }
}

export function showToast(message, type = 'success', duration = 3000) {
    mount();

    const icons = { success: '✅', error: '❌', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
    <span class="toast__icon">${icons[type] || icons.info}</span>
    <span class="toast__message">${message}</span>
  `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('toast-exit');
        setTimeout(() => toast.remove(), 300);
    }, duration);
}
