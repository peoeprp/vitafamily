/* =====================================================================
   ГАЛЕРЕИ С GOOGLE ДИСКА
   Фото в галереях берутся из папок на Google Диске: положили новое фото
   в папку — оно само появилось на сайте (новые сверху).
   Те же фото листаются в слайдере на первом экране страницы.
   Пока ключ или папка не указаны, в слайдере показываются фото из папки img/ сайта, а галерея скрыта.

   1. apiKey — ключ Google API (как получить — в инструкции от разработчика).
   2. ID папки — часть ссылки на папку после /folders/
      https://drive.google.com/drive/folders/1AbCdEf...  →  '1AbCdEf...'
      Папка должна быть открыта: «Доступ → Все, у кого есть ссылка → Читатель».
   ===================================================================== */
window.GALLERY_CONFIG = {
  apiKey: 'AIzaSyDI35gA1ahdto1x_9cMQ5bvfZXffycElSw',
  // Папка с PDF «Сегодня на ланч» (Leckoff): в ней лежит один PDF, сайт показывает самый свежий
  lunchFolder: '1zkwGiUTykO-uvyaFPJrADkr4_oAxRoQU',
  folders: {
    'lk-main':   '1Qy7JGT1XV3Ej4Nzz69_5NnPgY7guhp_i',   // Leckoff — Основной зал
    'lk-living': '18vJRJSL_j1N_hnLVZoXxtmhSnnDDA_1P',   // Leckoff — Гостиная
    'lk-events': '10ZDt3Ik8tl5vf21a0IxkfFcUsUEtoDye',   // Leckoff — Мероприятия
    'lk-food':   '11PS6qm4l5aGL2Tt509HuvCul9j1L5h1v',   // Leckoff — Еда
    'pv-all':    '1V971Z6aBttVdM5XgsCq6DetG3mb1Ke9Z',   // Provence — зал
    'bz-all':    '1H3WF3NLgrdjHfZqGFVrFDZ2JMmDe5C7e'    // Bazar
  },
  perPage: 12          // сколько фото показывать сразу, остальные — по кнопке «Показать ещё»
};
