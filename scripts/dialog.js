/* Открывает модальное окно по кнопке «Сохранить на память».
Закрывается окно кнопкой «ОК»: она лежит в форме с method="dialog". */

const saveDialog = document.querySelector('.dialog');
const saveButton = document.querySelector('.footer__save-button');

saveButton.addEventListener('click', () => {
  saveDialog.showModal();
});
