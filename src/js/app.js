const Collapse = require('./Collapse');

class App {
    constructor() {
        this.init();
    }

    init() {
        const container = document.getElementById('collapse-widget');

        new Collapse(container, {
            title: 'Нажмите, чтобы развернуть',
            content: 'Это содержимое collapse-контейнера. Здесь может быть любой текст. Попробуйте нажать на заголовок, чтобы свернуть или развернуть этот блок.'
        });

        // Можно добавить второй collapse для демонстрации
        new Collapse(container, {
            title: 'Ещё один collapse',
            content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
        });
    }
}

module.exports = App;