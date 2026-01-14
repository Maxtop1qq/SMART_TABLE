import {cloneTemplate} from "../lib/utils.js";

/**
 * Инициализирует таблицу и вызывает коллбэк при любых изменениях и нажатиях на кнопки
 *
 * @param {Object} settings
 * @param {(action: HTMLButtonElement | undefined) => void} onAction
 * @returns {{container: Node, elements: *, render: render}}
 */
export function initTable(settings, onAction) {
    const {tableTemplate, rowTemplate, before, after} = settings;
    const root = cloneTemplate(tableTemplate);

    // @todo: #1.2 —  вывести дополнительные шаблоны до и после таблицы
    before.forEach(item => {    
        root[item] = cloneTemplate(item);
        root.container.prepend(root[item].container);
    })

    after.forEach(item => {    
        root[item] = cloneTemplate(item);
        root.container.append(root[item].container);
    })

    // @todo: #1.3 —  обработать события и вызвать onAction()

    root.container.addEventListener('change', () => {
        onAction();
    });
    root.container.addEventListener('reset', () => {
        setTimeout(onAction);
    });
    root.container.addEventListener('submit', (e) => {
        e.preventDefault();
        onAction(e.submitter)
    })

    const render = (data) => {

        const nextRows = data.map(item => {
            const clone = cloneTemplate(rowTemplate);
            // Заполняем данные
            Object.keys(clone.elements).forEach(key => {
                const element = clone.elements[key];
                element.textContent = item[key];
            }); 
            return clone.container
        });
        root.elements.rows.replaceChildren(...nextRows);
    }
    return {...root, render};
}