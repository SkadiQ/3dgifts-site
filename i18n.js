// Мови сайту: uk (за замовчуванням), en, pl. Мова береться з налаштувань браузера (navigator.languages),
// вибір користувача (кнопки UA/EN/PL) запам'ятовується. Тексти відправляються в бот завжди українською.
(function () {
  'use strict';
  var D = {
    'Акція −33% на всі фігурки.': ['Sale −33% on all figurines.', 'Promocja −33% na wszystkie figurki.'],
    'До кінця акції залишилось:': ['Time left until the sale ends:', 'Do końca promocji zostało:'],
    'дн': ['d', 'dni'], 'год': ['h', 'godz.'], 'хв': ['min', 'min'], 'с': ['s', 's'],
    '3D-фігурки за фото': ['3D figurines from your photo', 'Figurki 3D ze zdjęcia'],
    'Написати': ['Message us', 'Napisz do nas'],
    'Вартість': ['Prices', 'Cennik'], 'Фігурки': ['Figurines', 'Figurki'], 'Як замовити': ['How to order', 'Jak zamówić'],
    'Відгуки': ['Reviews', 'Opinie'], 'Заявка': ['Request', 'Zgłoszenie'], 'Замовити': ['Order', 'Zamów'],
    '3D-фігурка за вашим фото': ['A 3D figurine from your photo', 'Figurka 3D według Twojego zdjęcia'],
    'Робимо персональні фігурки з фото. Подарунок для пари, родини, батьків чи друзів, який залишиться на памʼять.': ['We make personalised figurines from photos. A gift for a couple, family, parents or friends that will last as a keepsake.', 'Robimy personalizowane figurki ze zdjęć. Prezent dla pary, rodziny, rodziców lub przyjaciół, który zostanie na pamiątkę.'],
    'Написати нам в Instagram': ['Message us on Instagram', 'Napisz do nas na Instagramie'],
    'Написати в Telegram': ['Message us on Telegram', 'Napisz do nas na Telegramie'],
    'Написати в Instagram': ['Message us on Instagram', 'Napisz do nas na Instagramie'],
    'Оформити замовлення': ['Place an order', 'Złóż zamówienie'],
    'Достатньо одного фото': ['One photo is enough', 'Wystarczy jedno zdjęcie'],
    'Модель погоджуємо з вами': ['We agree the model with you', 'Model uzgadniamy z Tobą'],
    'Нова пошта по Україні': ['Nova Poshta delivery across Ukraine', 'Dostawa Nova Poshta po całej Ukrainie'],
    'Розрахуйте вартість': ['Calculate the price', 'Oblicz cenę'],
    'Оберіть стиль, кількість людей і розмір, і одразу побачите орієнтовну ціну.': ['Choose the style, number of people and size, and you will see an estimated price right away.', 'Wybierz styl, liczbę osób i rozmiar, a od razu zobaczysz orientacyjną cenę.'],
    'Стиль': ['Style', 'Styl'], 'Реалістична': ['Realistic', 'Realistyczna'], 'Мультяшна': ['Cartoon', 'Kreskówkowa'],
    'Улюбленець': ['Pet', 'Zwierzak'], 'Авто': ['Car', 'Auto'], 'Снігова куля': ['Snow globe', 'Kula śnieżna'], 'Funko Pop': ['Funko Pop', 'Funko Pop'],
    'Матеріал': ['Material', 'Materiał'], 'Пластик': ['Plastic', 'Plastik'],
    'Фотополімер (краща якість)': ['Photopolymer (higher quality)', 'Fotopolimer (wyższa jakość)'],
    'Термін виготовлення': ['Production time', 'Czas realizacji'],
    'Стандартний термін (2–3 тижні)': ['Standard term (2–3 weeks)', 'Standardowy termin (2–3 tygodnie)'],
    'На конкретну дату': ['For a specific date', 'Na konkretną datę'],
    'Люди сидять або потрібен додатковий декор': ['People are seated or extra décor is needed', 'Osoby siedzą lub potrzebny jest dodatkowy wystrój'],
    'Скільки людей у фігурці': ['How many people in the figurine', 'Ile osób na figurce'], 'Розмір': ['Size', 'Rozmiar'],
    '10 см': ['10 cm', '10 cm'], '15 см': ['15 cm', '15 cm'], '20 см': ['20 cm', '20 cm'], '25 см': ['25 cm', '25 cm'], '5 см': ['5 cm', '5 cm'],
    'Додатково': ['Extras', 'Dodatki'],
    'Унікальна підставка +1\u00a0500': ['Unique stand +1,500', 'Unikatowa podstawka +1 500'],
    'Підсвітка +1\u00a0000': ['Backlight +1,000', 'Podświetlenie +1 000'],
    'Орієнтовна вартість': ['Estimated price', 'Orientacyjna cena'],
    'Замовити цей варіант': ['Order this option', 'Zamów ten wariant'],
    'Або напишіть нам в Instagram': ['Or message us on Instagram', 'Lub napisz do nas na Instagramie'],
    '⚠️ Ціна вказана за людей, які': ['⚠️ The price is for people who are', '⚠️ Cena dotyczy osób, które'],
    'стоять': ['standing', 'stoją'],
    '. Сидячі пози та додатковий декор оплачуються окремо й потребують індивідуального прорахунку.': ['. Seated poses and additional décor are paid separately and need an individual calculation.', '. Pozy siedzące i dodatkowy wystrój płatne są osobno i wymagają indywidualnej wyceny.'],
    '. Якщо люди сидять або потрібен додатковий декор, це оплачується окремо й потребує індивідуального прорахунку: позначте пункт вище, і ми напишемо вартість.': ['. If people are seated or extra décor is needed, it is paid separately and needs an individual calculation: tick the option above and we will write you the price.', '. Jeśli osoby siedzą lub potrzebny jest dodatkowy wystrój, jest to płatne osobno i wymaga indywidualnej wyceny: zaznacz opcję wyżej, a napiszemy cenę.'],
    'Фотополімер: вища деталізація та якість. Для термінового виготовлення ціну скажемо в переписці. Точну вартість підтвердимо після фото.': ['Photopolymer: finer detail and higher quality. For urgent production we will name the price in chat. The exact price is confirmed after we see the photo.', 'Fotopolimer: wyższa szczegółowość i jakość. Cenę za pilną realizację podamy w rozmowie. Dokładną cenę potwierdzimy po zobaczeniu zdjęcia.'],
    'Наші фігурки': ['Our figurines', 'Nasze figurki'],
    'Кожну фігурку ми створюємо за вашим фото. Ось кілька наших робіт.': ['We create every figurine from your photo. Here are some of our works.', 'Każdą figurkę tworzymy na podstawie Twojego zdjęcia. Oto kilka naszych prac.'],
    'Реалістичні фігурки': ['Realistic figurines', 'Figurki realistyczne'], 'Інші стилі': ['Other styles', 'Inne style'],
    'Мультяшний стиль': ['Cartoon style', 'Styl kreskówkowy'], 'Улюбленці': ['Pets', 'Zwierzaki'], 'Снігові кулі': ['Snow globes', 'Kule śnieżne'],
    'Ваша фігурка всередині новорічної кулі зі снігом. Чудовий подарунок до свят: приємно дивитися, як сніг кружляє навколо вашої пари чи родини.': ['Your figurine inside a New Year snow globe. A wonderful holiday gift: it is lovely to watch the snow swirl around your couple or family.', 'Twoja figurka wewnątrz noworocznej kuli ze śniegiem. Świetny prezent na święta: miło patrzeć, jak śnieg wiruje wokół Waszej pary czy rodziny.'],
    'Кому подарувати фігурку': ['Who to give a figurine to', 'Komu podarować figurkę'],
    'Для пари': ['For a couple', 'Dla pary'], 'Подарунок на річницю, весілля чи 14 лютого': ['A gift for an anniversary, wedding or Valentine’s Day', 'Prezent na rocznicę, ślub lub walentynki'],
    'Для родини': ['For a family', 'Dla rodziny'], 'Спільна фігурка з усіма, хто дорогий': ['One figurine with everyone you love', 'Wspólna figurka ze wszystkimi bliskimi'],
    'Для батьків': ['For parents', 'Dla rodziców'], 'Подарунок, який приємно поставити на видне місце': ['A gift that is nice to put on display', 'Prezent, który miło postawić na widocznym miejscu'],
    'Для друзів': ['For friends', 'Dla przyjaciół'], 'Подарунок на день народження, який точно запамʼятають': ['A birthday gift they will definitely remember', 'Prezent urodzinowy, który na pewno zapamiętają'],
    'Для улюбленців': ['For pets', 'Dla zwierzaków'], 'Фігурка вашого песика чи котика': ['A figurine of your dog or cat', 'Figurka Twojego psa lub kota'],
    'Надішліть фото і оберіть розмір': ['Send a photo and choose the size', 'Wyślij zdjęcie i wybierz rozmiar'],
    'Напишіть нам в Instagram чи Telegram, надішліть фото, з якого зробимо фігурку, і скажіть, який розмір хочете. Решту підкажемо в переписці.': ['Message us on Instagram or Telegram, send the photo we will make the figurine from and tell us the size you want. We will guide you through the rest in chat.', 'Napisz do nas na Instagramie lub Telegramie, wyślij zdjęcie, z którego zrobimy figurkę, i powiedz, jaki rozmiar chcesz. Resztę podpowiemy w rozmowie.'],
    'Погоджуємо модель': ['We agree the model', 'Uzgadniamy model'],
    'Показуємо 3D-модель, ви кажете, що поправити, і ми доводимо її до ідеалу.': ['We show you the 3D model, you tell us what to adjust, and we bring it to perfection.', 'Pokazujemy model 3D, Ty mówisz, co poprawić, a my doprowadzamy go do ideału.'],
    'Друкуємо, фарбуємо, відправляємо': ['We print, paint and ship', 'Drukujemy, malujemy, wysyłamy'],
    'Друкуємо фігурку, вручну фарбуємо й відправляємо вам.': ['We print the figurine, paint it by hand and ship it to you.', 'Drukujemy figurkę, ręcznie malujemy i wysyłamy do Ciebie.'],
    'Набори': ['Sets', 'Zestawy'], 'Пара (2 людини)': ['Couple (2 people)', 'Para (2 osoby)'], 'реалістична, 10 см': ['realistic, 10 cm', 'realistyczna, 10 cm'],
    'Сімʼя з 3 осіб': ['Family of 3', 'Rodzina 3-osobowa'], 'Сімʼя з 4 осіб': ['Family of 4', 'Rodzina 4-osobowa'],
    'Ціни за 10 см, пластик; інші розміри та фотополімер ‒ у директі.': ['Prices for 10 cm, plastic; other sizes and photopolymer: in chat.', 'Ceny za 10 cm, plastik; inne rozmiary i fotopolimer: w rozmowie.'],
    'Ціни за стилями': ['Prices by style', 'Ceny według stylu'], 'Реалістична фігурка': ['Realistic figurine', 'Figurka realistyczna'], 'Мультяшна фігурка': ['Cartoon figurine', 'Figurka kreskówkowa'],
    'Домашній улюбленець': ['Pet', 'Zwierzak domowy'],
    'Ціна «від» залежить від розміру, кількості людей і матеріалу. Точну вартість скажемо в переписці після фото.': ['The “from” price depends on size, number of people and material. We will name the exact price in chat after seeing the photo.', 'Cena „od” zależy od rozmiaru, liczby osób i materiału. Dokładną cenę podamy w rozmowie po zobaczeniu zdjęcia.'],
    'Дізнатися вартість за фото': ['Get a price from your photo', 'Poznaj cenę na podstawie zdjęcia'],
    'Відгуки клієнтів': ['Customer reviews', 'Opinie klientów'], 'Так пишуть клієнти після отримання фігурки.': ['This is what customers write after receiving a figurine.', 'Tak piszą klienci po otrzymaniu figurki.'],
    'Понад 1000 фігурок': ['Over 1,000 figurines', 'Ponad 1000 figurek'], 'вже у руках наших клієнтів': ['already in the hands of our customers', 'już w rękach naszych klientów'],
    'Не готові замовити?': ['Not ready to order?', 'Nie jesteś gotowy zamówić?'],
    'Залиште контакт, і ми самі напишемо вам. А якщо вже все знаєте,': ['Leave your contact and we will write to you. And if you already know what you want,', 'Zostaw kontakt, a sami napiszemy do Ciebie. A jeśli już wszystko wiesz,'],
    'оформіть замовлення тут': ['place the order here', 'złóż zamówienie tutaj'],
    'Ваше імʼя': ['Your name', 'Twoje imię'], 'Як з вами звʼязатися': ['How to reach you', 'Jak się z Tobą skontaktować'], 'Що хочете': ['What you want', 'Czego chcesz'],
    'Оберіть': ['Choose', 'Wybierz'], 'Фігурка пари': ['Couple figurine', 'Figurka pary'], 'Фігурка родини': ['Family figurine', 'Figurka rodziny'], 'Фігурка улюбленця': ['Pet figurine', 'Figurka zwierzaka'], 'Фігурка друзів': ['Friends figurine', 'Figurka przyjaciół'], 'Інше': ['Other', 'Inne'],
    'Коментар (необовʼязково)': ['Comment (optional)', 'Komentarz (opcjonalnie)'],
    'Погоджуюсь з': ['I agree to the', 'Zgadzam się z'], 'політикою конфіденційності': ['privacy policy', 'polityką prywatności'],
    'Надіслати заявку': ['Send request', 'Wyślij zgłoszenie'], 'або напишіть самі': ['or message us yourself', 'lub napisz do nas sam'],
    'Публічна оферта': ['Public offer', 'Oferta publiczna'], 'Політика конфіденційності': ['Privacy policy', 'Polityka prywatności'], 'Налаштування cookies': ['Cookie settings', 'Ustawienia cookies'],
    'Оформлення замовлення': ['Place your order', 'Składanie zamówienia'],
    '1. Фігурка': ['1. Figurine', '1. Figurka'], '2. Контакти й доставка': ['2. Contacts & delivery', '2. Kontakt i dostawa'], '3. Підтвердження': ['3. Confirmation', '3. Potwierdzenie'],
    'Фото для фігурки': ['Photos for the figurine', 'Zdjęcia do figurki'],
    'Додайте до 5 фото. Краще, щоб люди були видні в повний зріст і обличчя було чітко видно.': ['Add up to 5 photos. It is best if people are visible full-length and faces are clear.', 'Dodaj do 5 zdjęć. Najlepiej, gdy osoby widać w pełnym wzroście, a twarze są wyraźne.'],
    'Додати фото': ['Add photos', 'Dodaj zdjęcia'],
    'Точну вартість підтвердимо після перегляду фото.': ['We will confirm the exact price after viewing the photo.', 'Dokładną cenę potwierdzimy po obejrzeniu zdjęcia.'],
    'Номер телефону': ['Phone number', 'Numer telefonu'], 'Де вам зручно спілкуватись': ['Where you prefer to chat', 'Gdzie wygodnie Ci rozmawiać'],
    'Нік або посилання (для Telegram чи Instagram)': ['Username or link (for Telegram or Instagram)', 'Nick lub link (dla Telegrama lub Instagrama)'],
    'Доставка Новою поштою': ['Delivery by Nova Poshta', 'Dostawa Nova Poshta'], 'Місто': ['City', 'Miasto'],
    'Відділення або поштомат (номер)': ['Branch or parcel locker (number)', 'Oddział lub paczkomat (numer)'],
    'Отримувач інша людина': ['The recipient is someone else', 'Odbiorcą jest ktoś inny'], 'Імʼя та телефон отримувача': ['Recipient name and phone', 'Imię i telefon odbiorcy'],
    'Оплату на сайті не беремо. Після підтвердження ми перевіримо фото, назвемо точну вартість і надішлемо реквізити для оплати у вибраному месенджері.': ['We do not take payment on the site. After you confirm, we will check the photo, name the exact price and send payment details in your chosen messenger.', 'Nie pobieramy płatności na stronie. Po potwierdzeniu sprawdzimy zdjęcie, podamy dokładną cenę i wyślemy dane do płatności w wybranym komunikatorze.'],
    'умовами замовлення (оферта)': ['order terms (offer)', 'warunkami zamówienia (ofertą)'], 'та': ['and', 'oraz'],
    'від': ['from', 'od'],
    'Назад': ['Back', 'Wstecz'], 'Далі': ['Next', 'Dalej'], 'Підтвердити замовлення': ['Confirm order', 'Potwierdź zamówienie'], 'Надсилаємо…': ['Sending…', 'Wysyłanie…'],
    'Дякуємо, замовлення прийнято!': ['Thank you, your order is received!', 'Dziękujemy, zamówienie przyjęte!'], 'Номер вашого замовлення:': ['Your order number:', 'Numer Twojego zamówienia:'],
    'Ми перевіримо фото, підтвердимо вартість і надішлемо реквізити для оплати. Щоб не чекати, напишіть нам просто зараз і назвіть номер замовлення.': ['We will check the photo, confirm the price and send payment details. To avoid waiting, message us right now and give the order number.', 'Sprawdzimy zdjęcie, potwierdzimy cenę i wyślemy dane do płatności. Żeby nie czekać, napisz do nas teraz i podaj numer zamówienia.'],
    'Ми використовуємо cookies Google Analytics, щоб розуміти, звідки приходять відвідувачі. Без вашої згоди вони вимкнені. Докладніше в': ['We use Google Analytics cookies to understand where visitors come from. They are off without your consent. More in the', 'Używamy plików cookies Google Analytics, aby rozumieć, skąd przychodzą odwiedzający. Bez Twojej zgody są wyłączone. Więcej w'],
    'політиці конфіденційності': ['privacy policy', 'polityce prywatności'], 'Погоджуюсь': ['Accept', 'Zgadzam się'], 'Тільки необхідні': ['Necessary only', 'Tylko niezbędne'],
    // атрибути та поля
    'Telegram-нік, телефон або Instagram': ['Telegram username, phone or Instagram', 'Nick na Telegramie, telefon lub Instagram'],
    'Для кого подарунок і коли він потрібен': ['Who the gift is for and when it is needed', 'Dla kogo prezent i na kiedy'],
    '@нік': ['@username', '@nick'], 'Наприклад: відділення №12': ['For example: branch No. 12', 'Na przykład: oddział nr 12'],
    'Для кого подарунок, до якої дати, побажання': ['Who the gift is for, by what date, your wishes', 'Dla kogo prezent, na jaką datę, życzenia'],
    'Закрити': ['Close', 'Zamknij'], 'Розділи сторінки': ['Page sections', 'Sekcje strony'], 'Кількість людей': ['Number of people', 'Liczba osób'], 'Термін': ['Term', 'Termin'], 'Бажана дата': ['Desired date', 'Preferowana data'],
    'Приклад фігурки обраного стилю': ['Example figurine in the chosen style', 'Przykładowa figurka w wybranym stylu'],
    '3d.gifts.prints, на початок': ['3d.gifts.prints, back to top', '3d.gifts.prints, na górę'],
    'Прибрати фото': ['Remove photo', 'Usuń zdjęcie'],
    // повідомлення скрипта
    'Додайте хоча б одне фото, з якого зробимо фігурку.': ['Add at least one photo to make the figurine from.', 'Dodaj co najmniej jedno zdjęcie, z którego zrobimy figurkę.'],
    'Оберіть дату, до якої потрібна фігурка.': ['Choose the date by which you need the figurine.', 'Wybierz datę, na którą potrzebna jest figurka.'],
    'Вкажіть імʼя.': ['Enter your name.', 'Podaj imię.'], 'Вкажіть номер телефону.': ['Enter your phone number.', 'Podaj numer telefonu.'],
    'Вкажіть місто та відділення Нової пошти.': ['Enter the city and Nova Poshta branch.', 'Podaj miasto i oddział Nova Poshta.'],
    'Потрібна згода з умовами та політикою конфіденційності.': ['Agreement to the terms and privacy policy is required.', 'Wymagana jest zgoda na warunki i politykę prywatności.'],
    'Секунду, оформлюємо замовлення…': ['One moment, placing your order…', 'Chwileczkę, składamy zamówienie…'], 'Обробляємо фото…': ['Processing photos…', 'Przetwarzanie zdjęć…'],
    'Не вдалося надіслати замовлення. Спробуйте ще раз або напишіть нам: Telegram t.me/order_gifts3d чи Instagram 3d.gifts.prints.': ['Could not send the order. Try again or message us: Telegram t.me/order_gifts3d or Instagram 3d.gifts.prints.', 'Nie udało się wysłać zamówienia. Spróbuj ponownie lub napisz do nas: Telegram t.me/order_gifts3d albo Instagram 3d.gifts.prints.'],
    '✅ Усі фото завантажено.': ['✅ All photos uploaded.', '✅ Wszystkie zdjęcia przesłane.'],
    'Ціну підтвердимо після фото': ['We will confirm the price after the photo', 'Cenę potwierdzimy po zdjęciu'],
    'Індивідуальний прорахунок': ['Individual calculation', 'Indywidualna wycena'],
    'Сидячі пози та додатковий декор рахуємо окремо: напишемо вартість після перегляду фото.': ['Seated poses and extra décor are priced separately: we will write the price after viewing the photo.', 'Pozy siedzące i dodatkowy wystrój wyceniamy osobno: napiszemy cenę po obejrzeniu zdjęcia.'],
    'Для цього варіанта ціну назвемо після перегляду фото.': ['For this option we will name the price after viewing the photo.', 'Dla tego wariantu podamy cenę po obejrzeniu zdjęcia.'],
    'Оберіть дату: від неї залежить, чи потрібна доплата за терміновість.': ['Choose a date: it determines whether an urgency surcharge applies.', 'Wybierz datę: od niej zależy, czy obowiązuje dopłata za pilność.'],
    'Це ціна за стандартний термін. На обрану дату виготовлення термінове: доплату назвемо після перегляду фото.': ['This is the price for the standard term. Production for the chosen date is urgent: we will name the surcharge after viewing the photo.', 'To cena za standardowy termin. Realizacja na wybraną datę jest pilna: dopłatę podamy po obejrzeniu zdjęcia.'],
    'Снігова куля: до 2 людей у кулі. Фігурки пластикові.': ['Snow globe: up to 2 people per globe. Figurines are plastic.', 'Kula śnieżna: do 2 osób w kuli. Figurki są plastikowe.'],
    'Для кількох улюбленців вказано ціну за кількість фігурок.': ['For several pets, the price is for that number of figurines.', 'Dla kilku zwierzaków podano cenę za daną liczbę figurek.'],
    'Фігурка:': ['Figurine:', 'Figurka:'], 'Фото:': ['Photos:', 'Zdjęcia:'], 'Орієнтовна вартість:': ['Estimated price:', 'Orientacyjna cena:'], 'Контакт:': ['Contact:', 'Kontakt:'], 'Доставка:': ['Delivery:', 'Dostawa:'], 'Отримувач:': ['Recipient:', 'Odbiorca:'],
    'Дякуємо! Ми напишемо вам найближчим часом.': ['Thank you! We will write to you shortly.', 'Dziękujemy! Napiszemy do Ciebie wkrótce.'],
    'Вкажіть імʼя та як з вами звʼязатися.': ['Enter your name and how to reach you.', 'Podaj imię i sposób kontaktu.'],
    'Потрібна згода з політикою конфіденційності.': ['Agreement to the privacy policy is required.', 'Wymagana jest zgoda na politykę prywatności.'],
    'Надсилаємо…': ['Sending…', 'Wysyłanie…']
  };
  // Токени для складених рядків (підсумок замовлення, ціни): заміна всередині тексту
  var TOK = {
    'Реалістична': ['Realistic', 'Realistyczna'], 'Мультяшна': ['Cartoon', 'Kreskówkowa'], 'Улюбленець': ['Pet', 'Zwierzak'], 'Авто': ['Car', 'Auto'], 'Снігова куля': ['Snow globe', 'Kula śnieżna'],
    'людина': ['person', 'osoba'], 'людини': ['people', 'osoby'], 'людей': ['people', 'osób'], ' см': [' cm', ' cm'], 'пластик': ['plastic', 'plastik'], 'фотополімер': ['photopolymer', 'fotopolimer'],
    'стандартний термін': ['standard term', 'standardowy termin'], 'на дату': ['for date', 'na datę'], ' грн': [' UAH', ' UAH'], 'від ': ['from ', 'od '], 'підтвердимо після фото': ['to be confirmed after the photo', 'do potwierdzenia po zdjęciu'],
    'унікальна підставка': ['unique stand', 'unikatowa podstawka'], 'підсвітка': ['backlight', 'podświetlenie'], 'Нова пошта': ['Nova Poshta', 'Nova Poshta'],
    'Telegram': ['Telegram', 'Telegram'], 'Instagram': ['Instagram', 'Instagram'], 'Viber': ['Viber', 'Viber'],
    'СИДЯЧІ/ДОДАТКОВИЙ ДЕКОР: індивідуальний прорахунок': ['SEATED/EXTRA DÉCOR: individual calculation', 'SIEDZĄCE/DODATKOWY WYSTRÓJ: indywidualna wycena']
  };
  var RX = [
    [/^Завантажуємо фото: (\d+) з (\d+)\. Не закривайте сторінку\.$/, ['Uploading photos: $1 of $2. Please keep this page open.', 'Przesyłanie zdjęć: $1 z $2. Nie zamykaj strony.']],
    [/^Не всі фото завантажились \((\d+) з (\d+)\)\. Надішліть решту у чаті, вказавши номер замовлення\.$/, ['Not all photos uploaded ($1 of $2). Send the rest in chat, quoting your order number.', 'Nie wszystkie zdjęcia zostały przesłane ($1 z $2). Wyślij resztę w rozmowie, podając numer zamówienia.']],
    [/^У ціну включено доплату за термінове виготовлення \(\+(\d+)%\)\.$/, ['The price includes a surcharge for urgent production (+$1%).', 'W cenie uwzględniono dopłatę za pilną realizację (+$1%).']],
    [/^Ціни в (\S+) орієнтовні, за курсом НБУ \(1 \S+ = (\S+) грн\)\. Рахунок виставляємо в гривнях\.$/, ['Prices in $1 are approximate, at the NBU rate (1 $1 = $2 UAH). The invoice is issued in UAH.', '']],
    [/^🔥 Акція (.*)$/, ['🔥 Sale $1', '🔥 Promocja $1']]
  ];
  var LANGS = ['uk', 'en'], IDX = { en: 0, pl: 1 };
  function detect() {
    var saved = ''; try { saved = localStorage.getItem('lang') || ''; } catch (e) {}
    if (LANGS.indexOf(saved) >= 0) return saved;
    var ls = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'uk'];
    for (var i = 0; i < ls.length; i++) {
      var c = String(ls[i]).toLowerCase().slice(0, 2);
      if (c === 'uk' || c === 'ru') return 'uk';
      if (c === 'en') return 'en';
    }
    return 'en'; // невідома мова → англійська; українська лишається для uk/ru
  }
  var lang = detect();
  var toks = Object.keys(TOK).sort(function (a, b) { return b.length - a.length; });
  function T(s, l) {
    l = l || lang; if (l === 'uk' || s == null) return s;
    var raw = String(s), k = raw.replace(/\s+/g, ' ').trim(); if (!k) return raw;
    var i = IDX[l], e = D[k] || D[k.replace(/\u00a0/g, ' ')];
    if (e) return raw.replace(k, e[i]);
    for (var r = 0; r < RX.length; r++) { var m = k.match(RX[r][0]); if (m) return raw.replace(k, k.replace(RX[r][0], RX[r][1][i])); }
    if (!/[А-Яа-яІіЇїЄєҐґ]/.test(k)) return raw;
    var out = k; toks.forEach(function (t) { if (out.indexOf(t) >= 0) out = out.split(t).join(TOK[t][i]); });
    return out === k ? raw : raw.replace(k, out);
  }
  window.T = T; window.getLang = function () { return lang; };
  var ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
  function node(n) {
    if (n.nodeType === 3) {
      if (n.parentNode && /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) return;
      if (n.__uk === undefined || (n.__tr !== n.nodeValue)) { n.__uk = n.nodeValue; }
      var v = lang === 'uk' ? n.__uk : T(n.__uk); n.__tr = v; if (n.nodeValue !== v) n.nodeValue = v;
    } else if (n.nodeType === 1) {
      if (/^(SCRIPT|STYLE)$/.test(n.nodeName)) return;
      ATTRS.forEach(function (a) { if (n.hasAttribute && n.hasAttribute(a)) {
        var key = '__uk_' + a; var cur = n.getAttribute(a);
        if (n[key] === undefined || n['__tr_' + a] !== cur) n[key] = cur;
        var v = lang === 'uk' ? n[key] : T(n[key]); n['__tr_' + a] = v; if (cur !== v) n.setAttribute(a, v);
      } });
      for (var c = n.firstChild; c; c = c.nextSibling) node(c);
    }
  }
  var busy = false, mo;
  function run(root) { busy = true; try { node(root || document.body); } finally { busy = false; } }
  function meta() {
    document.documentElement.lang = lang;
    var M = { en: ['3D figurine from your photo | 3d.gifts.prints', 'Personalised 3D figurine from your photo: a gift for a couple, family, parents or friends. Over 1,000 figurines made.'],
      pl: ['Figurka 3D według Twojego zdjęcia | 3d.gifts.prints', 'Spersonalizowana figurka 3D ze zdjęcia: prezent dla pary, rodziny, rodziców lub przyjaciół. Ponad 1000 wykonanych figurek.'] };
    if (!document.__ukTitle) document.__ukTitle = [document.title, (document.querySelector('meta[name=description]') || {}).content];
    var t = lang === 'uk' ? document.__ukTitle : M[lang]; document.title = t[0];
    var d = document.querySelector('meta[name=description]'); if (d && t[1]) d.content = t[1];
  }
  function setLang(l) {
    lang = l; try { localStorage.setItem('lang', l); } catch (e) {}
    [].forEach.call(document.querySelectorAll('#lang [data-l]'), function (b) { b.classList.toggle('on', b.getAttribute('data-l') === l); b.setAttribute('aria-pressed', b.getAttribute('data-l') === l); });
    meta(); run();
  }
  window.setLang = setLang;
  function start() {
    [].forEach.call(document.querySelectorAll('#lang [data-l]'), function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-l')); }); });
    mo = new MutationObserver(function (ms) {
      if (busy || lang === 'uk') return;
      busy = true;
      try { ms.forEach(function (m) { if (m.type === 'characterData') node(m.target); else m.addedNodes.forEach(function (a) { node(a); }); }); } finally { busy = false; }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    setLang(lang);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
