import './fonts/ys-display/fonts.css'
import './style.css'

import {data as sourceData} from "./data/dataset_1.js";

import {initData} from "./data.js";
import {processFormData} from "./lib/utils.js";

import {initTable} from "./components/table.js";
import {initPagination} from "./components/pagination.js";
import {initSorting} from "./components/sorting.js";
import { initFiltering } from './components/filtering.js';
import { initSearching } from './components/searching.js';

// @todo: подключение


// Исходные данные используемые в render()
const {data, ...indexes} = initData(sourceData);

/**
 * Сбор и обработка полей из таблицы
 * @returns {Object}
 */
function collectState() {
    const state = processFormData(new FormData(sampleTable.container));
    const rowsPerPage = parseInt(state.rowsPerPage);
    const page = parseInt(state.page ?? 1); 
    console.log(state);

    return {
        ...state,
        rowsPerPage,
        page
    };
}

/**
 * Перерисовка состояния таблицы при любых изменениях
 * @param {HTMLButtonElement?} action
 */
function render(action) {
    let state = collectState(); // состояние полей из таблицы
    let result = [...data]; // копируем для последующего изменения

    result = applySearch(result, state, action);

    result = applySorting(result, state, action);

    result = applyFiltering(result, state, action);

    result = applyPagination(result, state, action);
    // @todo: использование


    sampleTable.render(result)
}

const sampleTable = initTable({
    tableTemplate: 'table',
    rowTemplate: 'row',
    before: ['filter', 'header', 'search'],
    after: ['pagination']
}, render);

// @todo: инициализация

const applyPagination = initPagination(
    sampleTable.pagination.elements, // передаём сюда элементы пагинации, найденные в шаблоне
    (el, page, isCurrent) => { // и колбэк, чтобы заполнять кнопки страниц данными
        const input = el.querySelector('input');
        const label = el.querySelector('span');
        input.value = page;
        input.checked = isCurrent;
        label.textContent = page;
        return el;
    }
);

const applySorting = initSorting([
 sampleTable.header.elements.sortByDate,
 sampleTable.header.elements.sortByTotal,
]);

const applyFiltering = initFiltering(sampleTable.filter.elements, {
    searchBySeller: indexes.sellers,
})

const applySearch = initSearching('search');




const appRoot = document.querySelector('#app');
appRoot.appendChild(sampleTable.container);

render();

// import './fonts/ys-display/fonts.css'
// import './style.css'

// import {data as sourceData} from "./data/dataset_1.js";

// import {initData} from "./data.js";
// import {processFormData} from "./lib/utils.js";

// import {initTable} from "./components/table.js";
// import {initPagination} from "./components/pagination.js";
// import {initSorting} from "./components/sorting.js";
// import {initFiltering} from "./components/filtering.js";
// import {initSearching} from "./components/searching.js";

// // Исходные данные используемые в render()
// const {data, ...indexes} = initData(sourceData);

// // Объявляем переменные, которые будут инициализированы позже
// let sampleTable, applyPagination, applySorting, applyFiltering, applySearch;

// /**
//  * Сбор и обработка полей из таблицы
//  * @returns {Object}
//  */
// function collectState() {
//     const form = sampleTable.container.querySelector('form');
//     if (!form) {
//         console.error('Форма не найдена в контейнере таблицы');
//         return { rowsPerPage: 10, page: 1 };
//     }
    
//     const state = processFormData(new FormData(form));
    
//     const rowsPerPage = parseInt(state.rowsPerPage) || 10;
//     const page = parseInt(state.page ?? 1);
    
//     return {
//         ...state,
//         rowsPerPage,
//         page
//     };
// }

// /**
//  * Перерисовка состояния таблицы при любых изменениях
//  * @param {HTMLButtonElement?} action
//  */
// function render(action) {
//     let state = collectState(); // состояние полей из таблицы
//     let result = [...data]; // копируем для последующего изменения
    
//     // Применяем модули в правильном порядке
//     if (applySearch) {
//         result = applySearch(result, state, action);
//     }
    
//     if (applyFiltering) {
//         result = applyFiltering(result, state, action);
//     }
    
//     if (applySorting) {
//         result = applySorting(result, state, action);
//     }
    
//     if (applyPagination) {
//         result = applyPagination(result, state, action);
//     }
    
//     sampleTable.render(result);
// }

// // Инициализация таблицы
// sampleTable = initTable({
//     tableTemplate: 'table',
//     rowTemplate: 'row',
//     before: ['search', 'header', 'filter'],
//     after: ['pagination']
// }, render);

// // Инициализация модулей
// applyPagination = initPagination(
//     sampleTable.pagination.elements,
//     (el, page, isCurrent) => {
//         const input = el.querySelector('input');
//         const label = el.querySelector('span');
//         input.value = page;
//         input.checked = isCurrent;
//         label.textContent = page;
//         return el;
//     }
// );

// applySorting = initSorting([
//     sampleTable.header.elements.sortByDate,
//     sampleTable.header.elements.sortByTotal
// ]);

// applyFiltering = initFiltering(sampleTable.filter.elements, {
//     searchBySeller: indexes.sellers
// });

// applySearch = initSearching('search');

// // Добавляем таблицу в DOM
// const appRoot = document.querySelector('#app');
// appRoot.appendChild(sampleTable.container);

// // Первоначальный рендеринг
// render();