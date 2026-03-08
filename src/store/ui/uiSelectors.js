// store/ui/uiSelectors.js
export const selectGlobalLoading = (state) => state.ui.globalLoading;
export const selectOperationError = (state) => state.ui.operationError;
export const selectEditingId = (state) => state.ui.editingId;

// Функция для проверки редактирования конкретной задачи
export const selectIsEditing = (state, todoId) => state.ui.editingId === todoId;

