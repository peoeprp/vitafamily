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
    'pv-hero':   '1DWTd2fKzpOhWMm6U_xW-MxbD2615Hxlq',   // Provence — слайдер на первом экране
    'bz-all':    '1H3WF3NLgrdjHfZqGFVrFDZ2JMmDe5C7e'    // Bazar
  },
  /* Палитра над галереей Provence: кружок с цветом (или сочетанием двух цветов) → по нажатию открывается своя фотография.
     colors — один или два цвета кружка, name — название (видно при наведении),
     photo — точное имя файла в папке Provence на Google Диске (можно без .jpg).
     Если photo пустое или файл не найден — берётся фото по порядку (1-е, 2-е…).
     Кружок можно добавить или убрать, скопировав/удалив строку.

     СОРТИРОВКА ПО ЦВЕТУ: впишите в folder ID отдельной папки Google Диска с фото этого цвета
     (часть ссылки после /folders/, папка открыта «Все, у кого есть ссылка → Читатель»).
     Нажали на цвет с папкой — в галерее остаются только фото из его папки, повторное нажатие или «Все фото» — показать всё.
     Цвет без folder просто открывает одно фото (photo или по порядку).
     Если папки указаны, галерея Provence собирается из фото всех цветовых папок (а не из основной папки 'pv-all');
     слайдер на первом экране берёт фото из отдельной папки 'pv-hero'. */
  palette: {
    'pv-all': [
      { colors: ['#F3EBDD'],            name: 'Айвори',               photo: '', folder: '1PoVvkfXmkRtUY5eikdGDp03bnfboZnMl' },
      { colors: ['#F3EBDD', '#6E1A2B'], name: 'Айвори + бургунди',    photo: '', folder: '1j3v3ZRPV9ZHrFDK3t_hEvhfquwQ94Vb4' },
      { colors: ['#F3EBDD', '#6B7442'], name: 'Айвори + оливка',      photo: '', folder: '1VkjumBfNWlxAGAVOEexNjVLI90Em5SLY' },
      { colors: ['#A9C4DE', '#E58A3A'], name: 'Голубой + оранж',      photo: '', folder: '1v5GGnav4N2XaEEHfUQLfspWuX0ftDHuQ' },
      { colors: ['#A9C4DE', '#6E1A2B'], name: 'Голубой + бургунди',   photo: '', folder: '1pN_dq2y9nnjCi0yTrhlaPTKYY502ueDa' },
      { colors: ['#E8B9C3'],            name: 'Розовый',              photo: '', folder: '1Hg887c0e8qNWgLqkralcM_e-epR3Yvlt' },
      { colors: ['#6B7442'],            name: 'Оливковый',            photo: '', folder: '1OYcQ9DV1ZoDWifpCXt7Czt8dspAApwe_' },
      { colors: ['#6B7442', '#6E1A2B'], name: 'Оливковый + бургунди', photo: '', folder: '1eyrgJBkKJAaLwCd1U8-TkgWl1ISTt7dT' }
    ]
  },
  /* Папки, где фото идут строго по имени файла: 1.webp, 2.webp, 3.webp… (10 — после 9).
     Слайдер Provence: чтобы поменять фото, замените файл с тем же номером в папке 'pv-hero'. */
  orderByName: ['pv-hero'],
  perPage: 12          // сколько фото показывать сразу, остальные — по кнопке «Показать ещё»
};
