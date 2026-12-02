/* =====================================================================
   КАЛЕНДАРИ БРОНИРОВАНИЯ
   Даты берутся из опубликованных Google Таблиц (лист «Календарь», формат CSV):
   «Файл → Поделиться → Опубликовать в интернете → лист «Календарь» → CSV».
   Пока ссылки нет, все даты показываются как «уточняйте по телефону».

   Provence — статусы: Занято / Предварительно / Свободно.
   Leckoff  — статусы: Полное закрытие / Основной зал / Гостиная / Свободно.
   ===================================================================== */
window.BOOKING_CONFIG = {
  provence: {
    sheetCsvUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRnZKa77fQxA3rU4SiZOxXp7xSsNg-drRAH9Tp6pylu883Nz79_hTyF8nsfu4v4JjzVCcb-BDdqSONk/pub?gid=348324930&single=true&output=csv',
    whatsapp: '79219547503',   // для кнопки «Написать в WhatsApp», без плюса
    monthsAhead: 18
  },
  leckoff: {
    sheetCsvUrl: 'https://docs.google.com/spreadsheets/d/1lzCJPyg7kRYbfwJzIXueJtjzJGAU78RLW4TcC_mC2XI/gviz/tq?tqx=out:csv&sheet=%D0%9A%D0%B0%D0%BB%D0%B5%D0%BD%D0%B4%D0%B0%D1%80%D1%8C',   // таблица «Календарь Leckoff», лист «Календарь»
    monthsAhead: 18
  }
};
