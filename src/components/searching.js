import {createComparison, rules} from "../lib/compare.js";



export function initSearching(fieldName) {
    // Создаем компаратор для поиска
    const compare = createComparison(
        ['skipNonExistentSourceFields', 'skipEmptyTargetValues'],
        [rules.searchMultipleFields(fieldName, ['date', 'customer', 'seller'], false)]
    );

    return (data, state, action) => {
        console.log(action);
        return data.filter(row => compare(row, state));
    };
}

// import {createComparison, rules} from "../lib/compare.js";

// // Пропускать пустые значения в целевом объекте
// const skipEmptyTargetValues = () => (key, sourceValue, targetValue) => {
//     if (targetValue === undefined || targetValue === null || targetValue === '') {
//         return { skip: true };
//     }
//     return { skip: false };
// };

// export function initSearching(fieldName) {
//     // Создаем компаратор для поиска
//     const compare = createComparison(
//         ['skipNonExistentSourceFields', 'skipEmptyTargetValues'],
//         [rules.searchMultipleFields(fieldName, ['date', 'customer', 'seller'], false)]
//     );

//     return (data, state, action) => {
//         return data.filter(row => compare(row, state));
//     };
// }