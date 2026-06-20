class Collapse {
    constructor(container, options = {}) {
        this.container = container;
        this.title = options.title || 'Заголовок';
        this.content = options.content || 'Содержимое collapse-контейнера. Здесь может быть любой текст.';
        this.isOpen = false;
        this.element = null;
        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
    }

    render() {
        this.element = document.createElement('div');
        this.element.className = 'collapse-container';

        this.element.innerHTML = `
            <div class="collapse-header">
                <span class="collapse-title">${this.title}</span>
                <span class="collapse-icon">▼</span>
            </div>
            <div class="collapse-body">
                <p>${this.content}</p>
            </div>
        `;

        this.container.appendChild(this.element);
    }

    bindEvents() {
        const header = this.element.querySelector('.collapse-header');
        const body = this.element.querySelector('.collapse-body');
        const icon = this.element.querySelector('.collapse-icon');

        header.addEventListener('click', () => {
            this.toggle();
        });
    }

    toggle() {
        const body = this.element.querySelector('.collapse-body');
        const icon = this.element.querySelector('.collapse-icon');

        this.isOpen = !this.isOpen;

        if (this.isOpen) {
            body.classList.add('open');
            icon.classList.add('open');
        } else {
            body.classList.remove('open');
            icon.classList.remove('open');
        }
    }

    open() {
        if (!this.isOpen) {
            this.toggle();
        }
    }

    close() {
        if (this.isOpen) {
            this.toggle();
        }
    }

    destroy() {
        if (this.element && this.element.parentNode) {
            this.element.remove();
        }
    }
}

module.exports = Collapse;