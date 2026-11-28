export type Language = 'ru' | 'ua' | 'me';
export const languages: Language[] = ['ru', 'ua', 'me'];
export const contacts = { whatsapp: '+38268656978', telegram: '@Yevhenii_Shyianov' };
export function messengerLinks(message?: string) {
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return {
    whatsapp: `https://wa.me/${contacts.whatsapp.replace(/\D/g, '')}${query}`,
    telegram: `https://t.me/${contacts.telegram.replace(/^@/, '')}${query}`,
  };
}
export const copy = {
  ru: {
    brand: 'Ваш Дом в Черногории', brandShort: 'Ваш Дом', brandTail: 'в Черногории',
    tagline: 'Забота о вашем доме', nav: ['Услуги', 'Как работаем', 'География', 'Контакты'], quick: 'Обсудить задачу',
    location: 'ПОДГОРИЦА И ПОБЕРЕЖЬЕ ЧЕРНОГОРИИ', hero: 'Ваш дом.\nНаше заботливое\nдело.', intro: 'Переезды, ремонт и забота о недвижимости в Черногории. Поможем с большим и малым — спокойно, аккуратно и по делу.', apply: 'Оставить заявку', explore: 'Смотреть услуги', message: 'Написать нам',
    trust: ['Бережно к вашим вещам', 'Прозрачные договорённости', 'На связи на вашем языке'], homeTag: 'Дома хорошо. Даже когда вы далеко.',
    serviceLabel: 'ЧЕМ МОЖЕМ ПОМОЧЬ', serviceTitle: 'Для дома. Для жизни. Для вас.', serviceIntro: 'Одна команда для разных задач — от переезда до регулярного ухода за вашим жильём.',
    services: [
      { title: 'Переезды', description: 'Новый адрес — без лишних хлопот. Бережно перевезём вещи, мебель и технику.', details: ['Перевозка вещей и мебели', 'Погрузка и разгрузка', 'Помощь с бусом и техникой'], tag: 'Легко на новом месте' },
      { title: 'Строительные работы', description: 'От небольшой починки до обновления пространства. Аккуратно и с вниманием к деталям.', details: ['Мелкий и текущий ремонт', 'Монтаж и установка', 'Отделка и подготовительные работы'], tag: 'Порядок в каждой детали' },
      { title: 'Работы по дому', description: 'Те самые задачи, до которых не доходят руки. Соберём, установим, поможем.', details: ['Сборка мебели', 'Установка и бытовые задачи', 'Хозяйственная помощь'], tag: 'Меньше дел, больше жизни' },
      { title: 'Уход за недвижимостью', description: 'Ваш дом в надёжных руках, даже когда вы далеко. Присмотр и забота круглый год.', details: ['Регулярный присмотр и контроль', 'Подготовка жилья к заезду', 'Фотоотчёты владельцам'], tag: 'Спокойствие на расстоянии' },
    ], more: 'Подробнее', processLabel: 'ПРОСТО И ПОНЯТНО', processTitle: 'От первого «привет» до готового дела',
    steps: [{title: 'Вы рассказываете', text: 'Оставьте заявку или напишите нам о вашей задаче.'}, {title: 'Мы договариваемся', text: 'Уточним детали, согласуем стоимость и удобное время.'}, {title: 'Берёмся за дело', text: 'Приезжаем и выполняем работу аккуратно и в срок.'}, {title: 'Вы спокойны', text: 'Проверяем результат вместе. Остаёмся на связи.'}],
    geoLabel: 'РЯДОМ С ВАМИ', geoTitle: 'Дома — по всей Черногории', geoText: 'Наша база — в Подгорице. Выезжаем в прибрежные города и другие уголки страны. Работаем с частными клиентами и владельцами жилья.', cities: ['Подгорица', 'Будва', 'Тиват', 'Котор', 'Бар', 'Херцег-Нови'], geoNote: 'Вашего города нет в списке? Давайте обсудим выезд.',
    formLabel: 'НАЧНЁМ С РАЗГОВОРА', formTitle: 'Что нужно вашему дому?', formText: 'Расскажите о задаче. Вместе найдём подходящее решение.', name: 'Ваше имя', namePlaceholder: 'Как к вам обращаться?', contact: 'Контакт', contactPlaceholder: 'Телефон, WhatsApp или Telegram', service: 'Выберите услугу', comment: 'О задаче', commentPlaceholder: 'Что нужно сделать, где и когда?', submit: 'Подготовить заявку', privacy: 'Данные не сохраняются. Вы сами отправляете заявку в мессенджер.',
    ready: 'Ваша заявка готова', readyText: 'Проверьте текст и отправьте его нам в удобном мессенджере.', wa: 'Отправить в WhatsApp', tg: 'Отправить в Telegram', edit: 'Изменить заявку', close: 'Закрыть', copied: 'Текст скопирован', copy: 'Скопировать текст', noContacts: 'Контакты сервиса пока не добавлены. Скопируйте заявку, чтобы отправить её позже.',
    footerText: 'Надёжная помощь. Забота о доме. Черногория.', footerContact: 'Будем на связи', pending: 'Контакты скоро появятся', rights: 'Все права защищены.', request: 'Здравствуйте! Хочу обсудить задачу.', required: 'Укажите имя и контакт.',
  },
  ua: {
    brand: 'Ваш дім у Чорногорії', brandShort: 'Ваш дім', brandTail: 'у Чорногорії',
    tagline: 'Турбота про ваш дім', nav: ['Послуги', 'Як працюємо', 'Географія', 'Контакти'], quick: 'Обговорити завдання',
    location: 'ПОДГОРИЦЯ ТА УЗБЕРЕЖЖЯ ЧОРНОГОРІЇ', hero: 'Ваш дім.\nНаша турботлива\nсправа.', intro: 'Переїзди, ремонт і турбота про нерухомість у Чорногорії. Допоможемо з великим і малим — спокійно, охайно та по суті.', apply: 'Залишити заявку', explore: 'Переглянути послуги', message: 'Написати нам',
    trust: ['Дбайливо до ваших речей', 'Прозорі домовленості', 'На зв’язку вашою мовою'], homeTag: 'Вдома добре. Навіть коли ви далеко.',
    serviceLabel: 'ЧИМ МОЖЕМО ДОПОМОГТИ', serviceTitle: 'Для дому. Для життя. Для вас.', serviceIntro: 'Одна команда для різних завдань — від переїзду до регулярного догляду за вашим житлом.',
    services: [
      { title: 'Переїзди', description: 'Нова адреса — без зайвих клопотів. Дбайливо перевеземо речі, меблі й техніку.', details: ['Перевезення речей і меблів', 'Завантаження й розвантаження', 'Допомога з бусом і технікою'], tag: 'Легко на новому місці' },
      { title: 'Будівельні роботи', description: 'Від невеликого ремонту до оновлення простору. Охайно та з увагою до деталей.', details: ['Дрібний і поточний ремонт', 'Монтаж і встановлення', 'Оздоблення та підготовчі роботи'], tag: 'Порядок у кожній деталі' },
      { title: 'Роботи по дому', description: 'Ті самі завдання, до яких не доходять руки. Зберемо, встановимо, допоможемо.', details: ['Збирання меблів', 'Встановлення та побутові завдання', 'Господарська допомога'], tag: 'Менше справ, більше життя' },
      { title: 'Догляд за нерухомістю', description: 'Ваш дім у надійних руках, навіть коли ви далеко. Нагляд і турбота цілий рік.', details: ['Регулярний нагляд і контроль', 'Підготовка житла до заїзду', 'Фотозвіти власникам'], tag: 'Спокій на відстані' },
    ], more: 'Докладніше', processLabel: 'ПРОСТО І ЗРОЗУМІЛО', processTitle: 'Від першого «привіт» до готової справи',
    steps: [{title: 'Ви розповідаєте', text: 'Залиште заявку або напишіть нам про ваше завдання.'}, {title: 'Ми домовляємося', text: 'Уточнимо деталі, узгодимо вартість і зручний час.'}, {title: 'Беремося до справи', text: 'Приїжджаємо й виконуємо роботу охайно та вчасно.'}, {title: 'Ви спокійні', text: 'Перевіряємо результат разом. Залишаємося на зв’язку.'}],
    geoLabel: 'ПОРУЧ ІЗ ВАМИ', geoTitle: 'Вдома — по всій Чорногорії', geoText: 'Наша база — у Подгориці. Виїжджаємо до прибережних міст та інших куточків країни. Працюємо з приватними клієнтами й власниками житла.', cities: ['Подгориця', 'Будва', 'Тиват', 'Котор', 'Бар', 'Херцег-Нові'], geoNote: 'Вашого міста немає у списку? Обговорімо виїзд.',
    formLabel: 'ПОЧНІМО З РОЗМОВИ', formTitle: 'Що потрібно вашому дому?', formText: 'Розкажіть про завдання. Разом знайдемо відповідне рішення.', name: 'Ваше ім’я', namePlaceholder: 'Як до вас звертатися?', contact: 'Контакт', contactPlaceholder: 'Телефон, WhatsApp або Telegram', service: 'Оберіть послугу', comment: 'Про завдання', commentPlaceholder: 'Що потрібно зробити, де і коли?', submit: 'Підготувати заявку', privacy: 'Дані не зберігаються. Ви самі надсилаєте заявку в месенджер.',
    ready: 'Ваша заявка готова', readyText: 'Перевірте текст і надішліть його нам у зручному месенджері.', wa: 'Надіслати у WhatsApp', tg: 'Надіслати у Telegram', edit: 'Змінити заявку', close: 'Закрити', copied: 'Текст скопійовано', copy: 'Скопіювати текст', noContacts: 'Контакти сервісу поки не додано. Скопіюйте заявку, щоб надіслати її пізніше.',
    footerText: 'Надійна допомога. Турбота про дім. Чорногорія.', footerContact: 'Будемо на зв’язку', pending: 'Контакти незабаром з’являться', rights: 'Усі права захищено.', request: 'Вітаю! Хочу обговорити завдання.', required: 'Вкажіть ім’я та контакт.',
  },
  me: {
    brand: 'Vaš dom u Crnoj Gori', brandShort: 'Vaš dom', brandTail: 'u Crnoj Gori',
    tagline: 'Briga o vašem domu', nav: ['Usluge', 'Kako radimo', 'Lokacije', 'Kontakt'], quick: 'Razgovarajmo',
    location: 'PODGORICA I CRNOGORSKO PRIMORJE', hero: 'Vaš dom.\nNaša brižna\nmisija.', intro: 'Selidbe, popravke i briga o nekretninama u Crnoj Gori. Pomažemo u velikim i malim poslovima — mirno, pažljivo i pouzdano.', apply: 'Pošaljite upit', explore: 'Pogledajte usluge', message: 'Pišite nam',
    trust: ['Pažljivo s vašim stvarima', 'Jasni dogovori', 'Govorimo vaš jezik'], homeTag: 'Kod kuće je lijepo. Čak i kada ste daleko.',
    serviceLabel: 'KAKO MOŽEMO POMOĆI', serviceTitle: 'Za dom. Za život. Za vas.', serviceIntro: 'Jedan tim za različite poslove — od selidbe do redovnog održavanja vašeg doma.',
    services: [
      { title: 'Selidbe', description: 'Nova adresa — bez nepotrebnih briga. Pažljivo prevozimo stvari, namještaj i uređaje.', details: ['Prevoz stvari i namještaja', 'Utovar i istovar', 'Pomoć s kombijem i uređajima'], tag: 'Lako na novoj adresi' },
      { title: 'Građevinski radovi', description: 'Od male popravke do osvježenja prostora. Uredno i uz pažnju prema detaljima.', details: ['Sitne i tekuće popravke', 'Montaža i ugradnja', 'Završni i pripremni radovi'], tag: 'Red u svakom detalju' },
      { title: 'Kućni poslovi', description: 'Poslovi za koje nikad nema vremena. Sastavljamo, postavljamo i pomažemo.', details: ['Montaža namještaja', 'Ugradnja i kućni poslovi', 'Pomoć u domaćinstvu'], tag: 'Manje obaveza, više života' },
      { title: 'Briga o nekretninama', description: 'Vaš dom u sigurnim rukama, čak i kada ste daleko. Nadzor i briga tokom cijele godine.', details: ['Redovni nadzor i kontrola', 'Priprema za dolazak', 'Foto-izvještaji za vlasnike'], tag: 'Mir i kada ste daleko' },
    ], more: 'Detaljnije', processLabel: 'JEDNOSTAVNO I JASNO', processTitle: 'Od prvog „zdravo” do završenog posla',
    steps: [{title: 'Recite nam', text: 'Pošaljite upit ili nam pišite o svom zadatku.'}, {title: 'Dogovaramo se', text: 'Razjašnjavamo detalje, cijenu i odgovarajuće vrijeme.'}, {title: 'Krećemo na posao', text: 'Dolazimo i završavamo posao pažljivo i na vrijeme.'}, {title: 'Vi ste mirni', text: 'Zajedno provjeravamo rezultat. Ostajemo u kontaktu.'}],
    geoLabel: 'BLIZU VAS', geoTitle: 'Kod kuće — širom Crne Gore', geoText: 'Naša baza je u Podgorici. Dolazimo u primorske gradove i druge krajeve zemlje. Radimo s privatnim klijentima i vlasnicima nekretnina.', cities: ['Podgorica', 'Budva', 'Tivat', 'Kotor', 'Bar', 'Herceg Novi'], geoNote: 'Vaš grad nije na listi? Dogovorimo dolazak.',
    formLabel: 'POČNIMO RAZGOVOROM', formTitle: 'Šta je potrebno vašem domu?', formText: 'Recite nam o zadatku. Zajedno ćemo pronaći pravo rješenje.', name: 'Vaše ime', namePlaceholder: 'Kako da vam se obraćamo?', contact: 'Kontakt', contactPlaceholder: 'Telefon, WhatsApp ili Telegram', service: 'Izaberite uslugu', comment: 'O zadatku', commentPlaceholder: 'Šta treba uraditi, gdje i kada?', submit: 'Pripremite upit', privacy: 'Podaci se ne čuvaju. Upit šaljete sami putem aplikacije za poruke.',
    ready: 'Vaš upit je spreman', readyText: 'Provjerite tekst i pošaljite nam ga putem željene aplikacije.', wa: 'Pošalji putem WhatsApp-a', tg: 'Pošalji putem Telegram-a', edit: 'Izmijeni upit', close: 'Zatvori', copied: 'Tekst je kopiran', copy: 'Kopiraj tekst', noContacts: 'Kontakti servisa još nijesu dodati. Kopirajte upit da biste ga poslali kasnije.',
    footerText: 'Pouzdana pomoć. Briga o domu. Crna Gora.', footerContact: 'Ostanimo u kontaktu', pending: 'Kontakti uskoro', rights: 'Sva prava zadržana.', request: 'Zdravo! Želim da razgovaramo o zadatku.', required: 'Unesite ime i kontakt.',
  },
};
export type RequestData = { name: string; contact: string; service: number; comment: string };
export function prepareRequest(language: Language, data: RequestData) {
  const t = copy[language];
  return `${t.request}\n\n${t.name}: ${data.name.trim()}\n${t.contact}: ${data.contact.trim()}\n${t.service}: ${t.services[data.service]?.title ?? ''}\n${t.comment}: ${data.comment.trim()}`;
}