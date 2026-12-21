// Мови сайту: uk (за замовчуванням), en, es, de, fr, pt. Мова береться з налаштувань браузера (navigator.languages),
// вибір користувача (прапорці у шапці) запам'ятовується. Валюта залежить від мови (app.js): uk = грн, en = $, es/de/fr/pt = €.
// Тексти, що йдуть у бот, завжди українською.
(function () {
  'use strict';
  var LANGS = ['uk', 'en', 'es', 'de', 'fr', 'pt'], IDX = { en: 0, es: 1, de: 2, fr: 3, pt: 4 };
  var NAMES = { uk: 'Українська', en: 'English', es: 'Español', de: 'Deutsch', fr: 'Français', pt: 'Português' };
  var FLAG = { uk: 'ua', en: 'gb', es: 'es', de: 'de', fr: 'fr', pt: 'pt' };
  var D = {
    "Додайте до 5 фото. Краще, щоб люди були видні в повний зріст і обличчя було чітко видно. Бажано додати ще окреме фото обличчя крупним планом для кожної людини з фігурки.": ["Add up to 5 photos. Ideally, people are visible full-length with clear faces. It is also best to add a separate close-up photo of the face of each person in the figurine.", "Añade hasta 5 fotos. Lo ideal es que las personas se vean de cuerpo entero y con la cara nítida. También conviene añadir una foto aparte de primer plano de la cara de cada persona de la figura.", "Fügen Sie bis zu 5 Fotos hinzu. Am besten sind die Personen in voller Größe und mit gut sichtbaren Gesichtern zu sehen. Wünschenswert ist außerdem ein separates Nahaufnahme-Foto des Gesichts jeder Person der Figur.", "Ajoutez jusqu’à 5 photos. L’idéal : les personnes visibles en pied, visage bien net. Il est aussi souhaitable d’ajouter une photo en gros plan du visage de chaque personne de la figurine.", "Adicione até 5 fotos. O ideal é que as pessoas apareçam de corpo inteiro e com o rosto nítido. É também desejável juntar uma foto em grande plano do rosto de cada pessoa da figura."],
    "Вся сума": ["Full amount", "Importe total", "Gesamtbetrag", "Montant total", "Valor total"],
    "Передоплата 50%": ["50% deposit", "Anticipo del 50 %", "50 % Anzahlung", "Acompte de 50 %", "Sinal de 50%"],
    "Решту 50% (": ["The remaining 50% (", "El 50 % restante (", "Die restlichen 50 % (", "Les 50 % restants (", "Os restantes 50% ("],
    ") сплачуєте після погодження моделі.": [") is paid after the model is approved.", ") se paga tras aprobar el modelo.", ") zahlen Sie nach der Freigabe des Modells.", ") se règle après validation du modèle.", ") paga-se após a aprovação do modelo."],
    "Доставка": ["Delivery", "Entrega", "Lieferung", "Livraison", "Entrega"],
    "Куди доставити": ["Deliver to", "Entregar en", "Lieferung nach", "Livrer à", "Entregar em"],
    "Україна (Нова пошта)": ["Ukraine (Nova Poshta)", "Ucrania (Nova Poshta)", "Ukraine (Nova Poshta)", "Ukraine (Nova Poshta)", "Ucrânia (Nova Poshta)"],
    "Інша країна": ["Another country", "Otro país", "Anderes Land", "Autre pays", "Outro país"],
    "Країна": ["Country", "País", "Land", "Pays", "País"],
    "Адреса (вулиця, будинок, квартира)": ["Address (street, house, apartment)", "Dirección (calle, número, piso)", "Adresse (Straße, Hausnummer, Wohnung)", "Adresse (rue, numéro, appartement)", "Morada (rua, número, apartamento)"],
    "Поштовий індекс": ["Postal code", "Código postal", "Postleitzahl", "Code postal", "Código postal"],
    "Вартість доставки в іншу країну рахуємо індивідуально й повідомимо вам перед оплатою.": ["We calculate delivery to another country individually and will tell you the cost before payment.", "El envío a otro país se calcula individualmente y te informaremos del coste antes del pago.", "Die Lieferung in ein anderes Land berechnen wir individuell und teilen Ihnen die Kosten vor der Zahlung mit.", "La livraison vers un autre pays est calculée individuellement et nous vous indiquerons le coût avant le paiement.", "A entrega para outro país é calculada individualmente e informaremos o custo antes do pagamento."],
    "Вкажіть країну, місто, адресу та поштовий індекс.": ["Please enter the country, city, address and postal code.", "Indica el país, la ciudad, la dirección y el código postal.", "Bitte Land, Stadt, Adresse und Postleitzahl angeben.", "Indiquez le pays, la ville, l’adresse et le code postal.", "Indique o país, a cidade, a morada e o código postal."],
    "Доставка по всьому світу": ["Worldwide delivery", "Envío a todo el mundo", "Weltweiter Versand", "Livraison dans le monde entier", "Entrega para todo o mundo"],
    "Ми перевіримо фото, підтвердимо вартість і надішлемо реквізити для оплати. Щоб не чекати, напишіть нам просто зараз у Telegram чи Instagram і назвіть номер замовлення.": ["We will check the photo, confirm the price and send payment details. To avoid waiting, message us right now on Telegram or Instagram and give the order number.", "Revisaremos la foto, confirmaremos el precio y te enviaremos los datos de pago. Para no esperar, escríbenos ahora por Telegram o Instagram con el número de pedido.", "Wir prüfen das Foto, bestätigen den Preis und senden die Zahlungsdaten. Um nicht zu warten, schreiben Sie uns jetzt per Telegram oder Instagram und nennen Sie die Bestellnummer.", "Nous vérifierons la photo, confirmerons le prix et enverrons les coordonnées de paiement. Pour ne pas attendre, écrivez-nous maintenant sur Telegram ou Instagram avec le numéro de commande.", "Vamos verificar a foto, confirmar o preço e enviar os dados de pagamento. Para não esperar, escreva-nos já por Telegram ou Instagram com o número da encomenda."],
    "Найменування отримувача:": ["Recipient name:", "Nombre del beneficiario:", "Name des Empfängers:", "Nom du bénéficiaire :", "Nome do beneficiário:"],
    "Рахунок (IBAN):": ["Account (IBAN):", "Cuenta (IBAN):", "Konto (IBAN):", "Compte (IBAN) :", "Conta (IBAN):"],
    "Код отримувача:": ["Recipient tax code:", "Código fiscal del beneficiario:", "Steuernummer des Empfängers:", "Code fiscal du bénéficiaire :", "Código fiscal do beneficiário:"],
    "Банк:": ["Bank:", "Banco:", "Bank:", "Banque :", "Banco:"],
    "Призначення:": ["Purpose:", "Concepto:", "Verwendungszweck:", "Motif :", "Finalidade:"],
    ", замовлення": [", order", ", pedido", ", Bestellung", ", commande", ", encomenda"],
    "Оплата означає згоду з": ["Payment means you agree to the", "El pago implica la aceptación de los", "Die Zahlung bedeutet Ihr Einverständnis mit den", "Le paiement vaut acceptation des", "O pagamento implica a aceitação dos"],
    "Умовами використання та покупки": ["Terms of use and purchase", "Términos de uso y compra", "Nutzungs- und Kaufbedingungen", "Conditions d’utilisation et d’achat", "Termos de utilização e compra"],
    "Нік або посилання (для Telegram, Instagram, Facebook чи Threads)": ["Nickname or link (for Telegram, Instagram, Facebook or Threads)", "Usuario o enlace (para Telegram, Instagram, Facebook o Threads)", "Nutzername oder Link (für Telegram, Instagram, Facebook oder Threads)", "Pseudo ou lien (pour Telegram, Instagram, Facebook ou Threads)", "Utilizador ou link (para Telegram, Instagram, Facebook ou Threads)"],
    "Почніть вводити назву й оберіть зі списку": ["Start typing the name and pick from the list", "Empieza a escribir el nombre y elige de la lista", "Beginnen Sie mit dem Namen und wählen Sie aus der Liste", "Commencez à saisir le nom et choisissez dans la liste", "Comece a escrever o nome e escolha da lista"],
    "Введіть номер і оберіть зі списку": ["Enter the number and pick from the list", "Escribe el número y elige de la lista", "Nummer eingeben und aus der Liste wählen", "Saisissez le numéro et choisissez dans la liste", "Escreva o número e escolha da lista"],
    "Як вам зручніше?": ["Which do you prefer?", "¿Qué prefieres?", "Was ist Ihnen lieber?", "Que préférez-vous ?", "O que prefere?"],
    "Можна оплатити одразу або спочатку зв’язатися з нами.": ["You can pay right away or contact us first.", "Puedes pagar ahora o contactarnos primero.", "Sie können sofort zahlen oder uns zuerst kontaktieren.", "Vous pouvez payer tout de suite ou nous contacter d’abord.", "Pode pagar já ou contactar-nos primeiro."],
    "Оплатити зараз": ["Pay now", "Pagar ahora", "Jetzt zahlen", "Payer maintenant", "Pagar agora"],
    "Спочатку зв’язатися": ["Contact us first", "Contactar primero", "Zuerst Kontakt aufnehmen", "Nous contacter d’abord", "Contactar primeiro"],
    "Реквізити для оплати": ["Payment details", "Datos de pago", "Zahlungsdaten", "Coordonnées de paiement", "Dados de pagamento"],
    "Сума до сплати:": ["Amount to pay:", "Importe a pagar:", "Zu zahlender Betrag:", "Montant à payer :", "Valor a pagar:"],
    "Отримувач:": ["Recipient:", "Destinatario:", "Empfänger:", "Destinataire :", "Destinatário:"],
    "Картка:": ["Card:", "Tarjeta:", "Karte:", "Carte :", "Cartão:"],
    "Призначення платежу: замовлення": ["Payment reference: order", "Concepto del pago: pedido", "Verwendungszweck: Bestellung", "Motif du paiement : commande", "Referência do pagamento: encomenda"],
    "Після оплати надішліть скрін у Telegram або Instagram і назвіть номер замовлення, ми одразу почнемо роботу.": ["After paying, send a screenshot in Telegram or Instagram with the order number and we will start right away.", "Tras pagar, envía una captura por Telegram o Instagram con el número de pedido y empezamos enseguida.", "Senden Sie nach der Zahlung einen Screenshot per Telegram oder Instagram mit der Bestellnummer, und wir legen sofort los.", "Après le paiement, envoyez une capture sur Telegram ou Instagram avec le numéro de commande et nous commençons aussitôt.", "Depois de pagar, envie uma captura de ecrã por Telegram ou Instagram com o número da encomenda e começamos de imediato."],
    "Копіювати": ["Copy", "Copiar", "Kopieren", "Copier", "Copiar"],
    "Скопійовано": ["Copied", "Copiado", "Kopiert", "Copié", "Copiado"],
    "Опишіть позу й декор (необовʼязково)": ["Describe the pose and décor (optional)", "Describe la pose y la decoración (opcional)", "Beschreiben Sie Pose und Deko (optional)", "Décrivez la pose et le décor (facultatif)", "Descreva a pose e a decoração (opcional)"],
    "Можна не описувати, якщо побажання видно на доданому фото. Позу та декор оплачуємо окремо: вартість розрахуємо індивідуально після перегляду фото.": ["You can skip the description if your wishes are visible in the attached photo. Pose and décor are paid separately: we will calculate the price individually after viewing the photo.", "Puedes no describirlo si tus deseos se ven en la foto adjunta. La pose y la decoración se pagan aparte: calcularemos el precio individualmente tras ver la foto.", "Sie können auf die Beschreibung verzichten, wenn Ihre Wünsche auf dem Foto zu sehen sind. Pose und Deko werden separat berechnet: Wir kalkulieren den Preis individuell nach Ansicht des Fotos.", "Vous pouvez ne rien décrire si vos souhaits se voient sur la photo jointe. La pose et le décor sont facturés à part : nous calculerons le prix individuellement après avoir vu la photo.", "Pode não descrever se os seus pedidos se veem na foto anexada. A pose e a decoração são pagas à parte: calcularemos o preço individualmente depois de vermos a foto."],
    "⚠️ Ціна вказана за людей у стандартній позі (стоять). Нестандартна поза, додатковий декор, унікальна підставка чи улюбленці оплачуються окремо й потребують індивідуального прорахунку: позначте потрібне в блоці «Індивідуальне замовлення», і ми напишемо вартість.": ["⚠️ The price is for people in a standard pose (standing). A non-standard pose, extra décor, a unique stand or pets are paid separately and need an individual calculation: tick what you need in the “Individual order” block and we will write you the price.", "⚠️ El precio es para personas en pose estándar (de pie). Una pose no estándar, decoración adicional, una peana única o mascotas se pagan aparte y requieren un cálculo individual: marca lo que necesites en el bloque «Pedido individual» y te escribiremos el precio.", "⚠️ Der Preis gilt für Personen in Standardpose (stehend). Eine nicht standardmäßige Pose, zusätzliche Deko, ein einzigartiger Sockel oder Haustiere werden separat berechnet und erfordern eine individuelle Kalkulation: Wählen Sie das Gewünschte im Block „Individuelle Bestellung“, und wir schreiben Ihnen den Preis.", "⚠️ Le prix correspond à des personnes en pose standard (debout). Une pose non standard, un décor supplémentaire, un socle unique ou des animaux sont facturés à part et nécessitent un calcul individuel : cochez ce qu’il vous faut dans le bloc « Commande personnalisée » et nous vous écrirons le prix.", "⚠️ O preço é para pessoas em pose padrão (em pé). Uma pose fora do padrão, decoração adicional, uma base única ou animais de estimação são pagos à parte e exigem cálculo individual: assinale o que precisa no bloco «Encomenda individual» e escreveremos o preço."],
    "Нестандартна поза, є декор чи тваринка: індивідуальний прорахунок": ["Non-standard pose, with décor or a pet: individual calculation", "Pose no estándar, con decoración o mascota: cálculo individual", "Nicht standardmäßige Pose, mit Deko oder Haustier: individuelle Kalkulation", "Pose non standard, avec décor ou animal : calcul individuel", "Pose fora do padrão, com decoração ou animal: cálculo individual"],
    "Нестандартну позу, декор, унікальну підставку й улюбленців рахуємо окремо: напишемо вартість після перегляду фото.": ["A non-standard pose, décor, a unique stand and pets are priced separately: we will write the price after viewing the photo.", "La pose no estándar, la decoración, la peana única y las mascotas se calculan aparte: te escribiremos el precio tras ver la foto.", "Nicht standardmäßige Pose, Deko, einzigartiger Sockel und Haustiere kalkulieren wir separat: Wir schreiben Ihnen den Preis nach Ansicht des Fotos.", "La pose non standard, le décor, le socle unique et les animaux sont calculés à part : nous vous écrirons le prix après avoir vu la photo.", "A pose fora do padrão, a decoração, a base única e os animais são calculados à parte: escreveremos o preço depois de vermos a foto."],
    "15 см · 🔥 хіт": ["15 cm · 🔥 top pick", "15 cm · 🔥 el favorito", "15 cm · 🔥 Favorit", "15 cm · 🔥 favori", "15 cm · 🔥 o preferido"],
    "🔥 Найчастіше замовляють 15 см: понад дві третини наших замовлень.": ["🔥 15 cm is ordered most often: over two thirds of our orders.", "🔥 Lo más pedido es 15 cm: más de dos tercios de nuestros pedidos.", "🔥 Am häufigsten wird 15 cm bestellt: über zwei Drittel unserer Bestellungen.", "🔥 Le plus commandé : 15 cm, plus des deux tiers de nos commandes.", "🔥 O mais encomendado é 15 cm: mais de dois terços das nossas encomendas."],
    "Більше 25 см": ["Over 25 cm", "Más de 25 cm", "Über 25 cm", "Plus de 25 cm", "Mais de 25 cm"],
    "5 і більше": ["5 or more", "5 o más", "5 oder mehr", "5 ou plus", "5 ou mais"],
    "Розмір понад 25 см або 5 і більше людей: вартість рахуємо індивідуально після перегляду фото.": ["Size over 25 cm or 5 or more people: we calculate the price individually after viewing the photo.", "Tamaño de más de 25 cm o 5 o más personas: calculamos el precio individualmente tras ver la foto.", "Größe über 25 cm oder 5 und mehr Personen: Wir kalkulieren den Preis individuell nach Ansicht des Fotos.", "Taille de plus de 25 cm ou 5 personnes ou plus : nous calculons le prix individuellement après avoir vu la photo.", "Tamanho acima de 25 cm ou 5 ou mais pessoas: calculamos o preço individualmente depois de vermos a foto."],
    "Стандартний термін (до 3 тижнів)": ["Standard term (up to 3 weeks)", "Plazo estándar (hasta 3 semanas)", "Standardfrist (bis zu 3 Wochen)", "Délai standard (jusqu’à 3 semaines)", "Prazo padrão (até 3 semanas)"],
    "Швидше: на конкретну дату": ["Faster: for a specific date", "Más rápido: para una fecha concreta", "Schneller: zu einem bestimmten Datum", "Plus rapide : pour une date précise", "Mais rápido: para uma data específica"],
    "Оберіть дату. Якщо раніше ніж за 3 тижні, діє доплата за терміновість: чим менше часу, тим більша.": ["Choose a date. If it is sooner than 3 weeks, a rush surcharge applies: the less time, the higher it is.", "Elige una fecha. Si es antes de 3 semanas, se aplica un recargo por urgencia: cuanto menos tiempo, mayor.", "Wählen Sie ein Datum. Liegt es vor Ablauf von 3 Wochen, fällt ein Eilzuschlag an: je weniger Zeit, desto höher.", "Choisissez une date. Si c’est dans moins de 3 semaines, un supplément d’urgence s’applique : moins il y a de temps, plus il est élevé.", "Escolha uma data. Se for antes de 3 semanas, aplica-se um suplemento de urgência: quanto menos tempo, maior."],
    "Авто разом із людиною": ["Car together with a person", "Coche junto con una persona", "Auto zusammen mit einer Person", "Voiture avec une personne", "Carro junto com uma pessoa"],
    "Додати людину до авто": ["Add a person to the car", "Añadir una persona al coche", "Person zum Auto hinzufügen", "Ajouter une personne à la voiture", "Adicionar uma pessoa ao carro"],
    "✨ Індивідуальне замовлення": ["✨ Individual order", "✨ Pedido individual", "✨ Individuelle Bestellung", "✨ Commande personnalisée", "✨ Encomenda individual"],
    "Нестандартна поза, унікальна підставка, додаткові предмети на фігурці, домашні улюбленці: усе це рахуємо індивідуально після перегляду фото. Позначте, що потрібно:": ["Non-standard pose, unique stand, extra items on the figurine, pets: all of this is priced individually after we see the photo. Tick what you need:", "Pose no estándar, peana única, objetos adicionales en la figura, mascotas: todo se calcula individualmente tras ver la foto. Marca lo que necesitas:", "Nicht standardmäßige Pose, einzigartiger Sockel, zusätzliche Gegenstände an der Figur, Haustiere: All das kalkulieren wir individuell, nachdem wir das Foto gesehen haben. Wählen Sie aus, was Sie brauchen:", "Pose non standard, socle unique, objets supplémentaires sur la figurine, animaux : tout cela est calculé individuellement après avoir vu la photo. Cochez ce dont vous avez besoin :", "Pose fora do padrão, base única, objetos adicionais na figura, animais de estimação: tudo isto é calculado individualmente depois de vermos a foto. Assinale o que precisa:"],
    "Нестандартна поза": ["Non-standard pose", "Pose no estándar", "Nicht standardmäßige Pose", "Pose non standard", "Pose fora do padrão"],
    "Унікальна підставка": ["Unique stand", "Peana única", "Einzigartiger Sockel", "Socle unique", "Base única"],
    "Додаткові предмети на фігурці": ["Extra items on the figurine", "Objetos adicionales en la figura", "Zusätzliche Gegenstände an der Figur", "Objets supplémentaires sur la figurine", "Objetos adicionais na figura"],
    "Домашній улюбленець": ["Pet", "Mascota", "Haustier", "Animal de compagnie", "Animal de estimação"],
    "Декор": ["Décor", "Decoración", "Deko", "Décor", "Decoração"],
    "Схема вашого вибору (орієнтовно, не остаточний вигляд)": ["Sketch of your choice (approximate, not the final look)", "Esquema de tu elección (orientativo, no es el aspecto final)", "Skizze Ihrer Auswahl (ungefähr, nicht das endgültige Aussehen)", "Schéma de votre choix (indicatif, pas l’aspect final)", "Esquema da sua escolha (indicativo, não o aspeto final)"],
    "Схематичний приклад": ["Schematic example", "Ejemplo esquemático", "Schematisches Beispiel", "Exemple schématique", "Exemplo esquemático"],
    "Куля на 3 людей: ціну назвемо після перегляду фото. Фігурки пластикові.": ["Globe for 3 people: we will name the price after viewing the photo. Figurines are plastic.", "Globo para 3 personas: indicaremos el precio tras ver la foto. Las figuras son de plástico.", "Kugel für 3 Personen: den Preis nennen wir nach Ansicht des Fotos. Die Figuren sind aus Kunststoff.", "Boule pour 3 personnes : nous indiquerons le prix après avoir vu la photo. Les figurines sont en plastique.", "Globo para 3 pessoas: indicamos o preço depois de vermos a foto. As figuras são de plástico."],
    "Снігова куля: до 3 людей у кулі, +1\u00a0500 грн за кожну наступну людину. Фігурки пластикові.": ["Snow globe: up to 3 people in the globe, +1,500 UAH for each additional person. Figurines are plastic.","Bola de nieve: hasta 3 personas, +1500 UAH por cada persona adicional. Las figuras son de plástico.","Schneekugel: bis zu 3 Personen, +1500 UAH für jede weitere Person. Die Figuren sind aus Kunststoff.","Boule à neige : jusqu’à 3 personnes, +1500 UAH par personne supplémentaire. Les figurines sont en plastique.","Globo de neve: até 3 pessoas, +1500 UAH por cada pessoa adicional. As figuras são de plástico."],
    "Підходить і обрізане (немає ніг чи рук): нижню частину ми дорисуємо": ["Cropped photos work too (legs or arms missing): we will draw in the missing part", "También sirven las fotos recortadas (faltan piernas o brazos): dibujamos la parte que falta", "Auch abgeschnittene Fotos gehen (Beine oder Arme fehlen): den fehlenden Teil zeichnen wir dazu", "Les photos recadrées conviennent aussi (jambes ou bras manquants) : nous dessinons la partie manquante", "Fotos cortadas também servem (faltam pernas ou braços): desenhamos a parte em falta"],
    "Сидять, є декор чи тваринка: індивідуальний прорахунок": ["Seated, with décor or a pet: individual calculation", "Sentados, con decoración o mascota: cálculo individual", "Sitzend, mit Deko oder Haustier: individuelle Kalkulation", "Assis, avec décor ou animal : calcul individuel", "Sentados, com decoração ou animal: cálculo individual"],
    "Приклад: обрізане фото теж підходить": ["Example: a cropped photo also works", "Ejemplo: una foto recortada también sirve", "Beispiel: ein abgeschnittenes Foto geht auch", "Exemple : une photo recadrée convient aussi", "Exemplo: uma foto cortada também serve"],
    "Розміри 10 і 15 см виготовляємо лише з фотополімеру: вища деталізація дрібних елементів.": ["Sizes 10 and 15 cm are made from photopolymer only: finer detail on small elements.", "Los tamaños de 10 y 15 cm se fabrican solo en fotopolímero: más detalle en los elementos pequeños.", "Die Größen 10 und 15 cm fertigen wir nur aus Photopolymer: feinere Details bei kleinen Elementen.", "Les tailles 10 et 15 cm sont fabriquées uniquement en photopolymère : détails plus fins sur les petits éléments.", "Os tamanhos de 10 e 15 cm são feitos apenas em fotopolímero: mais detalhe nos elementos pequenos."],
    "Індивідуальна поза або додатковий декор": ["Individual pose or extra décor", "Pose individual o decoración adicional", "Individuelle Pose oder zusätzliche Deko", "Pose personnalisée ou décor supplémentaire", "Pose individual ou decoração adicional"],
    "Опишіть позу й декор": ["Describe the pose and décor", "Describe la pose y la decoración", "Beschreiben Sie Pose und Deko", "Décrivez la pose et le décor", "Descreva a pose e a decoração"],
    "Наприклад: сидять на дивані, обіймаються; додати ялинку та напис «Родина»": ["For example: sitting on a sofa, hugging; add a Christmas tree and the inscription “Family”", "Por ejemplo: sentados en un sofá, abrazados; añadir un árbol de Navidad y el texto «Familia»", "Zum Beispiel: sitzen auf dem Sofa, umarmen sich; Weihnachtsbaum und Schriftzug „Familie“ hinzufügen", "Par exemple : assis sur un canapé, enlacés ; ajouter un sapin et l’inscription « Famille »", "Por exemplo: sentados num sofá, abraçados; acrescentar uma árvore de Natal e a inscrição «Família»"],
    "Позу та декор оплачуємо окремо: вартість розрахуємо індивідуально після перегляду фото.": ["Pose and décor are paid separately: we will calculate the price individually after viewing the photo.", "La pose y la decoración se pagan aparte: calcularemos el precio individualmente tras ver la foto.", "Pose und Deko werden separat berechnet: Wir kalkulieren den Preis individuell nach Ansicht des Fotos.", "La pose et le décor sont facturés à part : nous calculerons le prix individuellement après avoir vu la photo.", "A pose e a decoração são pagas à parte: calcularemos o preço individualmente depois de vermos a foto."],
    "Опишіть бажану позу або декор.": ["Describe the pose or décor you want.", "Describe la pose o la decoración que quieres.", "Beschreiben Sie die gewünschte Pose oder Deko.", "Décrivez la pose ou le décor souhaité.", "Descreva a pose ou a decoração pretendida."],
    "Приклад фото": ["Photo examples", "Ejemplos de fotos", "Fotobeispiele", "Exemples de photos", "Exemplos de fotos"],
    "Підходить: у повний зріст, стоять, обличчя чітко видно": ["Good: full-length, standing, face clearly visible", "Adecuada: cuerpo entero, de pie, cara bien visible", "Geeignet: in voller Größe, stehend, Gesicht gut sichtbar", "Convient : en pied, debout, visage bien visible", "Adequada: corpo inteiro, em pé, rosto bem visível"],
    "Не підходить: обрізано (немає ніг чи рук)": ["Not suitable: cropped (legs or arms missing)", "No adecuada: recortada (faltan piernas o brazos)", "Ungeeignet: abgeschnitten (Beine oder Arme fehlen)", "Ne convient pas : recadrée (jambes ou bras manquants)", "Não adequada: cortada (faltam pernas ou braços)"],
    "Сидять: індивідуальний прорахунок": ["Seated: individual calculation", "Sentados: cálculo individual", "Sitzend: individuelle Kalkulation", "Assis : calcul individuel", "Sentados: cálculo individual"],
    "Приклад: підходить": ["Example: suitable", "Ejemplo: adecuada", "Beispiel: geeignet", "Exemple : convient", "Exemplo: adequada"],
    "Приклад: обрізано": ["Example: cropped", "Ejemplo: recortada", "Beispiel: abgeschnitten", "Exemple : recadrée", "Exemplo: cortada"],
    "Приклад: сидить": ["Example: seated", "Ejemplo: sentado", "Beispiel: sitzend", "Exemple : assis", "Exemplo: sentado"],
"Акція −33% на всі фігурки.": [
"Sale −33% on all figurines.",
"Oferta −33% en todas las figuras.",
"Aktion −33 % auf alle Figuren.",
"Promo −33 % sur toutes les figurines.",
"Promoção −33% em todas as figuras."
],
"До кінця акції залишилось:": [
"Time left until the sale ends:",
"Tiempo restante hasta el fin de la oferta:",
"Bis zum Ende der Aktion noch:",
"Temps restant avant la fin de la promo :",
"Tempo restante até ao fim da promoção:"
],
"дн": [
"d",
"d",
"T",
"j",
"d"
],
"год": [
"h",
"h",
"Std",
"h",
"h"
],
"хв": [
"min",
"min",
"Min",
"min",
"min"
],
"с": [
"s",
"s",
"Sek",
"s",
"s"
],
"3D-фігурки за фото": [
"3D figurines from your photo",
"Figuras 3D a partir de tu foto",
"3D-Figuren nach Ihrem Foto",
"Figurines 3D à partir de votre photo",
"Figuras 3D a partir da sua foto"
],
"Написати": [
"Message us",
"Escríbenos",
"Schreiben Sie uns",
"Écrivez-nous",
"Escreva-nos"
],
"Вартість": [
"Prices",
"Precios",
"Preise",
"Tarifs",
"Preços"
],
"Фігурки": [
"Figurines",
"Figuras",
"Figuren",
"Figurines",
"Figuras"
],
"Як замовити": [
"How to order",
"Cómo pedir",
"So bestellen Sie",
"Comment commander",
"Como encomendar"
],
"Відгуки": [
"Reviews",
"Opiniones",
"Bewertungen",
"Avis",
"Avaliações"
],
"Заявка": [
"Request",
"Solicitud",
"Anfrage",
"Demande",
"Pedido"
],
"Замовити": [
"Order",
"Pedir",
"Bestellen",
"Commander",
"Encomendar"
],
"3D-фігурка за вашим фото": [
"A 3D figurine from your photo",
"Una figura 3D a partir de tu foto",
"Eine 3D-Figur nach Ihrem Foto",
"Une figurine 3D à partir de votre photo",
"Uma figura 3D a partir da sua foto"
],
"Робимо персональні фігурки з фото. Подарунок для пари, родини, батьків чи друзів, який залишиться на памʼять.": [
"We make personalised figurines from photos. A gift for a couple, family, parents or friends that will last as a keepsake.",
"Hacemos figuras personalizadas a partir de fotos. Un regalo para una pareja, familia, padres o amigos que quedará como recuerdo.",
"Wir fertigen personalisierte Figuren nach Fotos. Ein Geschenk für Paare, Familie, Eltern oder Freunde, das als Erinnerung bleibt.",
"Nous fabriquons des figurines personnalisées à partir de photos. Un cadeau pour un couple, une famille, des parents ou des amis, qui restera en souvenir.",
"Fazemos figuras personalizadas a partir de fotos. Uma prenda para um casal, família, pais ou amigos que ficará de recordação."
],
"Написати нам в Instagram": [
"Message us on Instagram",
"Escríbenos por Instagram",
"Schreiben Sie uns auf Instagram",
"Écrivez-nous sur Instagram",
"Escreva-nos no Instagram"
],
"Написати в Telegram": [
"Message us on Telegram",
"Escríbenos por Telegram",
"Schreiben Sie uns auf Telegram",
"Écrivez-nous sur Telegram",
"Escreva-nos no Telegram"
],
"Написати в Instagram": [
"Message us on Instagram",
"Escríbenos por Instagram",
"Schreiben Sie uns auf Instagram",
"Écrivez-nous sur Instagram",
"Escreva-nos no Instagram"
],
"Оформити замовлення": [
"Place an order",
"Hacer un pedido",
"Bestellung aufgeben",
"Passer commande",
"Fazer encomenda"
],
"Достатньо одного фото": [
"One photo is enough",
"Basta con una foto",
"Ein Foto genügt",
"Une seule photo suffit",
"Basta uma foto"
],
"Модель погоджуємо з вами": [
"We agree the model with you",
"Acordamos el modelo contigo",
"Wir stimmen das Modell mit Ihnen ab",
"Nous validons le modèle avec vous",
"Combinamos o modelo consigo"
],
"Нова пошта по Україні": [
"Nova Poshta delivery across Ukraine",
"Envío por Nova Poshta a toda Ucrania",
"Lieferung mit Nova Poshta in der ganzen Ukraine",
"Livraison Nova Poshta dans toute l’Ukraine",
"Entrega Nova Poshta em toda a Ucrânia"
],
"Розрахуйте вартість": [
"Calculate the price",
"Calcula el precio",
"Preis berechnen",
"Calculer le prix",
"Calcular o preço"
],
"Оберіть стиль, кількість людей і розмір, і одразу побачите орієнтовну ціну.": [
"Choose the style, number of people and size, and you will see an estimated price right away.",
"Elige el estilo, el número de personas y el tamaño, y verás al instante un precio orientativo.",
"Wählen Sie Stil, Personenzahl und Größe, und Sie sehen sofort einen Richtpreis.",
"Choisissez le style, le nombre de personnes et la taille, et vous verrez aussitôt un prix indicatif.",
"Escolha o estilo, o número de pessoas e o tamanho, e verá logo um preço indicativo."
],
"Стиль": [
"Style",
"Estilo",
"Stil",
"Style",
"Estilo"
],
"Реалістична": [
"Realistic",
"Realista",
"Realistisch",
"Réaliste",
"Realista"
],
"Мультяшна": [
"Cartoon",
"Dibujo animado",
"Cartoon",
"Cartoon",
"Cartoon"
],
"Улюбленець": [
"Pet",
"Mascota",
"Haustier",
"Animal",
"Animal de estimação"
],
"Авто": [
"Car",
"Coche",
"Auto",
"Voiture",
"Carro"
],
"Снігова куля": [
"Snow globe",
"Bola de nieve",
"Schneekugel",
"Boule à neige",
"Bola de neve"
],
"Funko Pop": [
"Funko Pop",
"Funko Pop",
"Funko Pop",
"Funko Pop",
"Funko Pop"
],
"Матеріал": [
"Material",
"Material",
"Material",
"Matériau",
"Material"
],
"Пластик": [
"Plastic",
"Plástico",
"Kunststoff",
"Plastique",
"Plástico"
],
"Фотополімер (краща якість)": [
"Photopolymer (higher quality)",
"Fotopolímero (mayor calidad)",
"Photopolymer (höhere Qualität)",
"Photopolymère (qualité supérieure)",
"Fotopolímero (maior qualidade)"
],
"Термін виготовлення": [
"Production time",
"Plazo de fabricación",
"Fertigungszeit",
"Délai de fabrication",
"Prazo de fabrico"
],
"Стандартний термін (2–3 тижні)": [
"Standard term (2–3 weeks)",
"Plazo estándar (2–3 semanas)",
"Standardfrist (2–3 Wochen)",
"Délai standard (2 à 3 semaines)",
"Prazo padrão (2–3 semanas)"
],
"На конкретну дату": [
"For a specific date",
"Para una fecha concreta",
"Zu einem bestimmten Datum",
"Pour une date précise",
"Para uma data específica"
],
"Люди сидять або потрібен додатковий декор": [
"People are seated or extra décor is needed",
"Las personas están sentadas o se necesita decoración adicional",
"Die Personen sitzen oder es wird zusätzliche Deko benötigt",
"Les personnes sont assises ou un décor supplémentaire est nécessaire",
"As pessoas estão sentadas ou é necessária decoração adicional"
],
"Скільки людей у фігурці": [
"How many people in the figurine",
"Cuántas personas en la figura",
"Wie viele Personen auf der Figur",
"Combien de personnes sur la figurine",
"Quantas pessoas na figura"
],
"Розмір": [
"Size",
"Tamaño",
"Größe",
"Taille",
"Tamanho"
],
"10 см": [
"10 cm",
"10 cm",
"10 cm",
"10 cm",
"10 cm"
],
"15 см": [
"15 cm",
"15 cm",
"15 cm",
"15 cm",
"15 cm"
],
"20 см": [
"20 cm",
"20 cm",
"20 cm",
"20 cm",
"20 cm"
],
"25 см": [
"25 cm",
"25 cm",
"25 cm",
"25 cm",
"25 cm"
],
"5 см": [
"5 cm",
"5 cm",
"5 cm",
"5 cm",
"5 cm"
],
"Додатково": [
"Extras",
"Extras",
"Extras",
"Options",
"Extras"
],
"Унікальна підставка +1 500": [
"Unique stand +1,500",
"Peana única +1.500",
"Einzigartiger Sockel +1.500",
"Socle unique +1 500",
"Base exclusiva +1.500"
],
"Підсвітка +1 000": [
"Backlight +1,000",
"Retroiluminación +1.000",
"Hintergrundbeleuchtung +1.000",
"Rétroéclairage +1 000",
"Retroiluminação +1.000"
],
"Орієнтовна вартість": [
"Estimated price",
"Precio orientativo",
"Richtpreis",
"Prix indicatif",
"Preço indicativo"
],
"Замовити цей варіант": [
"Order this option",
"Pedir esta opción",
"Diese Variante bestellen",
"Commander cette option",
"Encomendar esta opção"
],
"Або напишіть нам в Instagram": [
"Or message us on Instagram",
"O escríbenos por Instagram",
"Oder schreiben Sie uns auf Instagram",
"Ou écrivez-nous sur Instagram",
"Ou escreva-nos no Instagram"
],
"⚠️ Ціна вказана за людей, які": [
"⚠️ The price is for people who are",
"⚠️ El precio es para personas que están",
"⚠️ Der Preis gilt für Personen, die",
"⚠️ Le prix est valable pour des personnes",
"⚠️ O preço é para pessoas que estão"
],
"стоять": [
"standing",
"de pie",
"stehen",
"debout",
"em pé"
],
". Сидячі пози та додатковий декор оплачуються окремо й потребують індивідуального прорахунку.": [
". Seated poses and additional décor are paid separately and need an individual calculation.",
". Las poses sentadas y la decoración adicional se pagan aparte y requieren un cálculo individual.",
". Sitzende Posen und zusätzliche Deko werden separat berechnet und erfordern eine individuelle Kalkulation.",
". Les poses assises et le décor supplémentaire sont facturés à part et nécessitent un calcul individuel.",
". As poses sentadas e a decoração adicional são pagas à parte e exigem um cálculo individual."
],
". Якщо люди сидять або потрібен додатковий декор, це оплачується окремо й потребує індивідуального прорахунку: позначте пункт вище, і ми напишемо вартість.": [
". If people are seated or extra décor is needed, it is paid separately and needs an individual calculation: tick the option above and we will write you the price.",
". Si las personas están sentadas o se necesita decoración adicional, se paga aparte y requiere un cálculo individual: marca la opción de arriba y te escribiremos el precio.",
". Wenn die Personen sitzen oder zusätzliche Deko benötigt wird, wird dies separat berechnet und erfordert eine individuelle Kalkulation: Kreuzen Sie die Option oben an, und wir nennen Ihnen den Preis.",
". Si les personnes sont assises ou si un décor supplémentaire est nécessaire, c’est facturé à part et nécessite un calcul individuel : cochez l’option ci-dessus et nous vous écrirons le prix.",
". Se as pessoas estiverem sentadas ou for necessária decoração adicional, é pago à parte e exige um cálculo individual: assinale a opção acima e escrevemos-lhe o preço."
],
"Фотополімер: вища деталізація та якість. Для термінового виготовлення ціну скажемо в переписці. Точну вартість підтвердимо після фото.": [
"Photopolymer: finer detail and higher quality. For urgent production we will name the price in chat. The exact price is confirmed after we see the photo.",
"Fotopolímero: más detalle y mayor calidad. Para fabricación urgente indicaremos el precio por chat. El precio exacto se confirma tras ver la foto.",
"Photopolymer: feinere Details und höhere Qualität. Für eilige Fertigung nennen wir den Preis im Chat. Der genaue Preis wird bestätigt, sobald wir das Foto gesehen haben.",
"Photopolymère : détails plus fins et qualité supérieure. Pour une fabrication urgente, nous indiquerons le prix par chat. Le prix exact est confirmé après avoir vu la photo.",
"Fotopolímero: mais detalhe e maior qualidade. Para fabrico urgente indicaremos o preço no chat. O preço exato é confirmado depois de vermos a foto."
],
"Наші фігурки": [
"Our figurines",
"Nuestras figuras",
"Unsere Figuren",
"Nos figurines",
"As nossas figuras"
],
"Кожну фігурку ми створюємо за вашим фото. Ось кілька наших робіт.": [
"We create every figurine from your photo. Here are some of our works.",
"Creamos cada figura a partir de tu foto. Aquí tienes algunos de nuestros trabajos.",
"Wir fertigen jede Figur nach Ihrem Foto. Hier einige unserer Arbeiten.",
"Nous créons chaque figurine à partir de votre photo. Voici quelques-unes de nos réalisations.",
"Criamos cada figura a partir da sua foto. Aqui ficam alguns dos nossos trabalhos."
],
"Реалістичні фігурки": [
"Realistic figurines",
"Figuras realistas",
"Realistische Figuren",
"Figurines réalistes",
"Figuras realistas"
],
"Інші стилі": [
"Other styles",
"Otros estilos",
"Weitere Stile",
"Autres styles",
"Outros estilos"
],
"Мультяшний стиль": [
"Cartoon style",
"Estilo dibujo animado",
"Cartoon-Stil",
"Style cartoon",
"Estilo cartoon"
],
"Улюбленці": [
"Pets",
"Mascotas",
"Haustiere",
"Animaux",
"Animais de estimação"
],
"Снігові кулі": [
"Snow globes",
"Bolas de nieve",
"Schneekugeln",
"Boules à neige",
"Bolas de neve"
],
"Ваша фігурка всередині новорічної кулі зі снігом. Чудовий подарунок до свят: приємно дивитися, як сніг кружляє навколо вашої пари чи родини.": [
"Your figurine inside a New Year snow globe. A wonderful holiday gift: it is lovely to watch the snow swirl around your couple or family.",
"Tu figura dentro de una bola de nieve navideña. Un regalo estupendo para las fiestas: es precioso ver cómo la nieve gira alrededor de tu pareja o familia.",
"Ihre Figur in einer Neujahrs-Schneekugel. Ein wunderbares Geschenk zu den Feiertagen: Es ist schön zu sehen, wie der Schnee um Ihr Paar oder Ihre Familie wirbelt.",
"Votre figurine dans une boule à neige du Nouvel An. Un merveilleux cadeau de fêtes : c’est un plaisir de voir la neige tourbillonner autour de votre couple ou de votre famille.",
"A sua figura dentro de uma bola de neve de Ano Novo. Uma prenda maravilhosa para a quadra festiva: é lindo ver a neve a rodopiar à volta do seu casal ou da sua família."
],
"Кому подарувати фігурку": [
"Who to give a figurine to",
"A quién regalar una figura",
"Wem Sie eine Figur schenken können",
"À qui offrir une figurine",
"A quem oferecer uma figura"
],
"Для пари": [
"For a couple",
"Para una pareja",
"Für ein Paar",
"Pour un couple",
"Para um casal"
],
"Подарунок на річницю, весілля чи 14 лютого": [
"A gift for an anniversary, wedding or Valentine’s Day",
"Un regalo para un aniversario, una boda o San Valentín",
"Ein Geschenk zum Jahrestag, zur Hochzeit oder zum Valentinstag",
"Un cadeau pour un anniversaire de couple, un mariage ou la Saint-Valentin",
"Uma prenda para aniversário de casamento, casamento ou Dia dos Namorados"
],
"Для родини": [
"For a family",
"Para una familia",
"Für die Familie",
"Pour une famille",
"Para a família"
],
"Спільна фігурка з усіма, хто дорогий": [
"One figurine with everyone you love",
"Una figura con todos los que quieres",
"Eine gemeinsame Figur mit allen, die Ihnen lieb sind",
"Une figurine avec tous ceux que vous aimez",
"Uma figura com todos os que lhe são queridos"
],
"Для батьків": [
"For parents",
"Para los padres",
"Für die Eltern",
"Pour les parents",
"Para os pais"
],
"Подарунок, який приємно поставити на видне місце": [
"A gift that is nice to put on display",
"Un regalo que da gusto poner a la vista",
"Ein Geschenk, das man gern gut sichtbar aufstellt",
"Un cadeau qu’on aime mettre en évidence",
"Uma prenda que dá gosto pôr em lugar de destaque"
],
"Для друзів": [
"For friends",
"Para los amigos",
"Für Freunde",
"Pour les amis",
"Para os amigos"
],
"Подарунок на день народження, який точно запамʼятають": [
"A birthday gift they will definitely remember",
"Un regalo de cumpleaños que sin duda recordarán",
"Ein Geburtstagsgeschenk, das bestimmt in Erinnerung bleibt",
"Un cadeau d’anniversaire dont ils se souviendront sûrement",
"Uma prenda de aniversário que de certeza vão recordar"
],
"Для улюбленців": [
"For pets",
"Para mascotas",
"Für Haustiere",
"Pour les animaux",
"Para animais de estimação"
],
"Фігурка вашого песика чи котика": [
"A figurine of your dog or cat",
"Una figura de tu perro o gato",
"Eine Figur Ihres Hundes oder Ihrer Katze",
"Une figurine de votre chien ou de votre chat",
"Uma figura do seu cão ou gato"
],
"Надішліть фото і оберіть розмір": [
"Send a photo and choose the size",
"Envía una foto y elige el tamaño",
"Foto senden und Größe wählen",
"Envoyez une photo et choisissez la taille",
"Envie uma foto e escolha o tamanho"
],
"Напишіть нам в Instagram чи Telegram, надішліть фото, з якого зробимо фігурку, і скажіть, який розмір хочете. Решту підкажемо в переписці.": [
"Message us on Instagram or Telegram, send the photo we will make the figurine from and tell us the size you want. We will guide you through the rest in chat.",
"Escríbenos por Instagram o Telegram, envía la foto con la que haremos la figura y dinos el tamaño que quieres. El resto te lo explicamos por chat.",
"Schreiben Sie uns auf Instagram oder Telegram, senden Sie das Foto, nach dem wir die Figur anfertigen, und nennen Sie die gewünschte Größe. Den Rest klären wir im Chat.",
"Écrivez-nous sur Instagram ou Telegram, envoyez la photo dont nous ferons la figurine et dites-nous la taille souhaitée. Nous vous guiderons pour le reste par chat.",
"Escreva-nos no Instagram ou Telegram, envie a foto a partir da qual faremos a figura e diga-nos o tamanho que quer. O resto explicamos no chat."
],
"Погоджуємо модель": [
"We agree the model",
"Acordamos el modelo",
"Wir stimmen das Modell ab",
"Nous validons le modèle",
"Combinamos o modelo"
],
"Показуємо 3D-модель, ви кажете, що поправити, і ми доводимо її до ідеалу.": [
"We show you the 3D model, you tell us what to adjust, and we bring it to perfection.",
"Te mostramos el modelo 3D, nos dices qué ajustar y lo dejamos perfecto.",
"Wir zeigen Ihnen das 3D-Modell, Sie sagen, was zu ändern ist, und wir bringen es zur Perfektion.",
"Nous vous montrons le modèle 3D, vous nous dites quoi ajuster, et nous le menons à la perfection.",
"Mostramos-lhe o modelo 3D, diz-nos o que ajustar e levamo-lo à perfeição."
],
"Друкуємо, фарбуємо, відправляємо": [
"We print, paint and ship",
"Imprimimos, pintamos y enviamos",
"Wir drucken, bemalen und versenden",
"Nous imprimons, peignons et expédions",
"Imprimimos, pintamos e enviamos"
],
"Друкуємо фігурку, вручну фарбуємо й відправляємо вам.": [
"We print the figurine, paint it by hand and ship it to you.",
"Imprimimos la figura, la pintamos a mano y te la enviamos.",
"Wir drucken die Figur, bemalen sie von Hand und senden sie Ihnen zu.",
"Nous imprimons la figurine, la peignons à la main et vous l’expédions.",
"Imprimimos a figura, pintamo-la à mão e enviamo-la para si."
],
"Набори": [
"Sets",
"Sets",
"Sets",
"Sets",
"Conjuntos"
],
"Пара (2 людини)": [
"Couple (2 people)",
"Pareja (2 personas)",
"Paar (2 Personen)",
"Couple (2 personnes)",
"Casal (2 pessoas)"
],
"реалістична, 10 см": [
"realistic, 10 cm",
"realista, 10 cm",
"realistisch, 10 cm",
"réaliste, 10 cm",
"realista, 10 cm"
],
"Сімʼя з 3 осіб": [
"Family of 3",
"Familia de 3",
"Familie mit 3 Personen",
"Famille de 3",
"Família de 3"
],
"Сімʼя з 4 осіб": [
"Family of 4",
"Familia de 4",
"Familie mit 4 Personen",
"Famille de 4",
"Família de 4"
],
"Ціни за 10 см, пластик; інші розміри та фотополімер ‒ у директі.": [
"Prices for 10 cm, plastic; other sizes and photopolymer: in chat.",
"Precios para 10 cm, plástico; otros tamaños y fotopolímero: por chat.",
"Preise für 10 cm, Kunststoff; andere Größen und Photopolymer: im Chat.",
"Prix pour 10 cm, plastique ; autres tailles et photopolymère : par chat.",
"Preços para 10 cm, plástico; outros tamanhos e fotopolímero: no chat."
],
"Ціни за стилями": [
"Prices by style",
"Precios por estilo",
"Preise nach Stil",
"Prix par style",
"Preços por estilo"
],
"Реалістична фігурка": [
"Realistic figurine",
"Figura realista",
"Realistische Figur",
"Figurine réaliste",
"Figura realista"
],
"Мультяшна фігурка": [
"Cartoon figurine",
"Figura de dibujo animado",
"Cartoon-Figur",
"Figurine cartoon",
"Figura cartoon"
],
"Домашній улюбленець": [
"Pet",
"Mascota",
"Haustier",
"Animal",
"Animal de estimação"
],
"Ціна «від» залежить від розміру, кількості людей і матеріалу. Точну вартість скажемо в переписці після фото.": [
"The “from” price depends on size, number of people and material. We will name the exact price in chat after seeing the photo.",
"El precio «desde» depende del tamaño, el número de personas y el material. Indicaremos el precio exacto por chat tras ver la foto.",
"Der „ab“-Preis hängt von Größe, Personenzahl und Material ab. Den genauen Preis nennen wir im Chat, nachdem wir das Foto gesehen haben.",
"Le prix « à partir de » dépend de la taille, du nombre de personnes et du matériau. Nous indiquerons le prix exact par chat après avoir vu la photo.",
"O preço «desde» depende do tamanho, do número de pessoas e do material. Indicaremos o preço exato no chat depois de vermos a foto."
],
"Дізнатися вартість за фото": [
"Get a price from your photo",
"Consulta el precio con tu foto",
"Preis nach Foto erfahren",
"Connaître le prix d’après votre photo",
"Saiba o preço pela sua foto"
],
"Відгуки клієнтів": [
"Customer reviews",
"Opiniones de clientes",
"Kundenbewertungen",
"Avis des clients",
"Avaliações de clientes"
],
"Так пишуть клієнти після отримання фігурки.": [
"This is what customers write after receiving a figurine.",
"Esto escriben los clientes tras recibir su figura.",
"So schreiben Kunden, nachdem sie ihre Figur erhalten haben.",
"Voici ce qu’écrivent les clients après avoir reçu leur figurine.",
"Isto é o que os clientes escrevem depois de receberem a figura."
],
"Понад 1000 фігурок": [
"Over 1,000 figurines",
"Más de 1000 figuras",
"Über 1000 Figuren",
"Plus de 1000 figurines",
"Mais de 1000 figuras"
],
"вже у руках наших клієнтів": [
"already in the hands of our customers",
"ya en manos de nuestros clientes",
"schon in den Händen unserer Kunden",
"déjà entre les mains de nos clients",
"já nas mãos dos nossos clientes"
],
"Не готові замовити?": [
"Not ready to order?",
"¿No estás listo para pedir?",
"Noch nicht bereit zu bestellen?",
"Pas prêt à commander ?",
"Ainda não está pronto para encomendar?"
],
"Залиште контакт, і ми самі напишемо вам. А якщо вже все знаєте,": [
"Leave your contact and we will write to you. And if you already know what you want,",
"Déjanos tu contacto y te escribiremos. Y si ya sabes lo que quieres,",
"Hinterlassen Sie Ihren Kontakt, und wir schreiben Ihnen. Und wenn Sie schon wissen, was Sie möchten,",
"Laissez-nous votre contact et nous vous écrirons. Et si vous savez déjà ce que vous voulez,",
"Deixe o seu contacto e escrevemos-lhe. E se já sabe o que quer,"
],
"оформіть замовлення тут": [
"place the order here",
"haz el pedido aquí",
"bestellen Sie hier",
"passez commande ici",
"faça a encomenda aqui"
],
"Ваше імʼя": [
"Your name",
"Tu nombre",
"Ihr Name",
"Votre prénom",
"O seu nome"
],
"Як з вами звʼязатися": [
"How to reach you",
"Cómo contactarte",
"Wie wir Sie erreichen",
"Comment vous joindre",
"Como o contactar"
],
"Що хочете": [
"What you want",
"Qué quieres",
"Was Sie möchten",
"Ce que vous souhaitez",
"O que pretende"
],
"Оберіть": [
"Choose",
"Elige",
"Auswählen",
"Choisir",
"Escolha"
],
"Фігурка пари": [
"Couple figurine",
"Figura de pareja",
"Paarfigur",
"Figurine de couple",
"Figura de casal"
],
"Фігурка родини": [
"Family figurine",
"Figura de familia",
"Familienfigur",
"Figurine de famille",
"Figura de família"
],
"Фігурка улюбленця": [
"Pet figurine",
"Figura de mascota",
"Haustierfigur",
"Figurine d’animal",
"Figura de animal de estimação"
],
"Фігурка друзів": [
"Friends figurine",
"Figura de amigos",
"Freundefigur",
"Figurine d’amis",
"Figura de amigos"
],
"Інше": [
"Other",
"Otro",
"Sonstiges",
"Autre",
"Outro"
],
"Коментар (необовʼязково)": [
"Comment (optional)",
"Comentario (opcional)",
"Kommentar (optional)",
"Commentaire (facultatif)",
"Comentário (opcional)"
],
"Погоджуюсь з": [
"I agree to the",
"Acepto la",
"Ich stimme der",
"J’accepte la",
"Aceito a"
],
"політикою конфіденційності": [
"privacy policy",
"política de privacidad",
"Datenschutzerklärung",
"politique de confidentialité",
"política de privacidade"
],
"Надіслати заявку": [
"Send request",
"Enviar solicitud",
"Anfrage senden",
"Envoyer la demande",
"Enviar pedido"
],
"або напишіть самі": [
"or message us yourself",
"o escríbenos tú mismo",
"oder schreiben Sie selbst",
"ou écrivez-nous vous-même",
"ou escreva-nos você mesmo"
],
"Публічна оферта": [
"Public offer",
"Oferta pública",
"Öffentliches Angebot",
"Offre publique",
"Oferta pública"
],
"Політика конфіденційності": [
"Privacy policy",
"Política de privacidad",
"Datenschutzerklärung",
"Politique de confidentialité",
"Política de privacidade"
],
"Налаштування cookies": [
"Cookie settings",
"Ajustes de cookies",
"Cookie-Einstellungen",
"Paramètres des cookies",
"Definições de cookies"
],
"Оформлення замовлення": [
"Place your order",
"Hacer tu pedido",
"Bestellung aufgeben",
"Passer votre commande",
"Fazer a sua encomenda"
],
"1. Фігурка": [
"1. Figurine",
"1. Figura",
"1. Figur",
"1. Figurine",
"1. Figura"
],
"2. Контакти й доставка": [
"2. Contacts & delivery",
"2. Contacto y envío",
"2. Kontakt & Lieferung",
"2. Contact et livraison",
"2. Contacto e entrega"
],
"3. Підтвердження": [
"3. Confirmation",
"3. Confirmación",
"3. Bestätigung",
"3. Confirmation",
"3. Confirmação"
],
"Фото для фігурки": [
"Photos for the figurine",
"Fotos para la figura",
"Fotos für die Figur",
"Photos pour la figurine",
"Fotos para a figura"
],
"Додайте до 5 фото. Краще, щоб люди були видні в повний зріст і обличчя було чітко видно.": [
"Add up to 5 photos. It is best if people are visible full-length and faces are clear.",
"Añade hasta 5 fotos. Lo mejor es que se vea a las personas de cuerpo entero y con las caras nítidas.",
"Fügen Sie bis zu 5 Fotos hinzu. Am besten sind die Personen in voller Größe und die Gesichter deutlich zu sehen.",
"Ajoutez jusqu’à 5 photos. Idéalement, les personnes sont visibles en pied et les visages bien nets.",
"Adicione até 5 fotos. O ideal é que as pessoas se vejam de corpo inteiro e os rostos estejam nítidos."
],
"Додати фото": [
"Add photos",
"Añadir fotos",
"Fotos hinzufügen",
"Ajouter des photos",
"Adicionar fotos"
],
"Точну вартість підтвердимо після перегляду фото.": [
"We will confirm the exact price after viewing the photo.",
"Confirmaremos el precio exacto tras ver la foto.",
"Den genauen Preis bestätigen wir nach Ansicht des Fotos.",
"Nous confirmerons le prix exact après avoir vu la photo.",
"Confirmaremos o preço exato depois de vermos a foto."
],
"Номер телефону": [
"Phone number",
"Número de teléfono",
"Telefonnummer",
"Numéro de téléphone",
"Número de telefone"
],
"Де вам зручно спілкуватись": [
"Where you prefer to chat",
"Dónde prefieres chatear",
"Wo Sie am liebsten chatten",
"Où vous préférez discuter",
"Onde prefere conversar"
],
"Нік або посилання (для Telegram чи Instagram)": [
"Username or link (for Telegram or Instagram)",
"Usuario o enlace (de Telegram o Instagram)",
"Benutzername oder Link (für Telegram oder Instagram)",
"Identifiant ou lien (Telegram ou Instagram)",
"Utilizador ou ligação (do Telegram ou Instagram)"
],
"Доставка Новою поштою": [
"Delivery by Nova Poshta",
"Envío por Nova Poshta",
"Lieferung mit Nova Poshta",
"Livraison par Nova Poshta",
"Entrega por Nova Poshta"
],
"Місто": [
"City",
"Ciudad",
"Stadt",
"Ville",
"Cidade"
],
"Відділення або поштомат (номер)": [
"Branch or parcel locker (number)",
"Sucursal o taquilla (número)",
"Filiale oder Paketautomat (Nummer)",
"Agence ou consigne (numéro)",
"Agência ou cacifo (número)"
],
"Отримувач інша людина": [
"The recipient is someone else",
"El destinatario es otra persona",
"Der Empfänger ist eine andere Person",
"Le destinataire est une autre personne",
"O destinatário é outra pessoa"
],
"Імʼя та телефон отримувача": [
"Recipient name and phone",
"Nombre y teléfono del destinatario",
"Name und Telefon des Empfängers",
"Nom et téléphone du destinataire",
"Nome e telefone do destinatário"
],
"Оплату на сайті не беремо. Після підтвердження ми перевіримо фото, назвемо точну вартість і надішлемо реквізити для оплати у вибраному месенджері.": [
"We do not take payment on the site. After you confirm, we will check the photo, name the exact price and send payment details in your chosen messenger.",
"No cobramos el pago en la web. Tras tu confirmación revisaremos la foto, indicaremos el precio exacto y enviaremos los datos de pago por el mensajero que elijas.",
"Eine Zahlung auf der Website nehmen wir nicht an. Nach Ihrer Bestätigung prüfen wir das Foto, nennen den genauen Preis und senden die Zahlungsdaten im gewählten Messenger.",
"Nous ne prenons pas de paiement sur le site. Après votre confirmation, nous vérifierons la photo, indiquerons le prix exact et enverrons les coordonnées de paiement dans la messagerie choisie.",
"Não cobramos pagamento no site. Após a sua confirmação, verificaremos a foto, indicaremos o preço exato e enviaremos os dados de pagamento no mensageiro escolhido."
],
"умовами замовлення (оферта)": [
"order terms (offer)",
"condiciones del pedido (oferta)",
"Bestellbedingungen (Angebot)",
"conditions de commande (offre)",
"condições da encomenda (oferta)"
],
"та": [
"and",
"y",
"und",
"et",
"e"
],
"від": [
"from",
"desde",
"ab",
"à partir de",
"desde"
],
"Назад": [
"Back",
"Atrás",
"Zurück",
"Retour",
"Voltar"
],
"Далі": [
"Next",
"Siguiente",
"Weiter",
"Suivant",
"Seguinte"
],
"Підтвердити замовлення": [
"Confirm order",
"Confirmar pedido",
"Bestellung bestätigen",
"Confirmer la commande",
"Confirmar encomenda"
],
"Надсилаємо…": [
"Sending…",
"Enviando…",
"Wird gesendet…",
"Envoi…",
"A enviar…"
],
"Дякуємо, замовлення прийнято!": [
"Thank you, your order is received!",
"¡Gracias, hemos recibido tu pedido!",
"Danke, Ihre Bestellung ist eingegangen!",
"Merci, votre commande est enregistrée !",
"Obrigado, a sua encomenda foi recebida!"
],
"Номер вашого замовлення:": [
"Your order number:",
"Número de tu pedido:",
"Ihre Bestellnummer:",
"Numéro de votre commande :",
"Número da sua encomenda:"
],
"Ми перевіримо фото, підтвердимо вартість і надішлемо реквізити для оплати. Щоб не чекати, напишіть нам просто зараз і назвіть номер замовлення.": [
"We will check the photo, confirm the price and send payment details. To avoid waiting, message us right now and give the order number.",
"Revisaremos la foto, confirmaremos el precio y enviaremos los datos de pago. Para no esperar, escríbenos ahora mismo indicando el número de pedido.",
"Wir prüfen das Foto, bestätigen den Preis und senden die Zahlungsdaten. Um nicht zu warten, schreiben Sie uns gleich jetzt und nennen Sie die Bestellnummer.",
"Nous vérifierons la photo, confirmerons le prix et enverrons les coordonnées de paiement. Pour ne pas attendre, écrivez-nous dès maintenant en indiquant le numéro de commande.",
"Verificaremos a foto, confirmaremos o preço e enviaremos os dados de pagamento. Para não esperar, escreva-nos já agora indicando o número da encomenda."
],
"Ми використовуємо cookies Google Analytics, щоб розуміти, звідки приходять відвідувачі. Без вашої згоди вони вимкнені. Докладніше в": [
"We use Google Analytics cookies to understand where visitors come from. They are off without your consent. More in the",
"Usamos cookies de Google Analytics para saber de dónde vienen los visitantes. Sin tu consentimiento están desactivadas. Más información en la",
"Wir verwenden Google-Analytics-Cookies, um zu verstehen, woher Besucher kommen. Ohne Ihre Zustimmung sind sie deaktiviert. Mehr in der",
"Nous utilisons les cookies Google Analytics pour comprendre d’où viennent les visiteurs. Sans votre accord, ils sont désactivés. Plus d’informations dans la",
"Utilizamos cookies do Google Analytics para perceber de onde vêm os visitantes. Sem o seu consentimento estão desativados. Mais informação na"
],
"політиці конфіденційності": [
"privacy policy",
"política de privacidad",
"Datenschutzerklärung",
"politique de confidentialité",
"política de privacidade"
],
"Погоджуюсь": [
"Accept",
"Aceptar",
"Akzeptieren",
"Accepter",
"Aceitar"
],
"Тільки необхідні": [
"Necessary only",
"Solo las necesarias",
"Nur notwendige",
"Uniquement nécessaires",
"Só os necessários"
],
"Telegram-нік, телефон або Instagram": [
"Telegram username, phone or Instagram",
"Usuario de Telegram, teléfono o Instagram",
"Telegram-Name, Telefon oder Instagram",
"Identifiant Telegram, téléphone ou Instagram",
"Utilizador do Telegram, telefone ou Instagram"
],
"Для кого подарунок і коли він потрібен": [
"Who the gift is for and when it is needed",
"Para quién es el regalo y cuándo se necesita",
"Für wen das Geschenk ist und wann es gebraucht wird",
"Pour qui est le cadeau et pour quand",
"Para quem é a prenda e quando é necessária"
],
"@нік": [
"@username",
"@usuario",
"@benutzername",
"@identifiant",
"@utilizador"
],
"Наприклад: відділення №12": [
"For example: branch No. 12",
"Por ejemplo: sucursal n.º 12",
"Zum Beispiel: Filiale Nr. 12",
"Par exemple : agence n° 12",
"Por exemplo: agência n.º 12"
],
"Для кого подарунок, до якої дати, побажання": [
"Who the gift is for, by what date, your wishes",
"Para quién es el regalo, para qué fecha, tus deseos",
"Für wen das Geschenk ist, bis wann, Ihre Wünsche",
"Pour qui est le cadeau, pour quelle date, vos souhaits",
"Para quem é a prenda, para que data, os seus desejos"
],
"Закрити": [
"Close",
"Cerrar",
"Schließen",
"Fermer",
"Fechar"
],
"Розділи сторінки": [
"Page sections",
"Secciones de la página",
"Seitenabschnitte",
"Sections de la page",
"Secções da página"
],
"Кількість людей": [
"Number of people",
"Número de personas",
"Anzahl der Personen",
"Nombre de personnes",
"Número de pessoas"
],
"Термін": [
"Term",
"Plazo",
"Frist",
"Délai",
"Prazo"
],
"Бажана дата": [
"Desired date",
"Fecha deseada",
"Gewünschtes Datum",
"Date souhaitée",
"Data pretendida"
],
"Приклад фігурки обраного стилю": [
"Example figurine in the chosen style",
"Figura de ejemplo en el estilo elegido",
"Beispielfigur im gewählten Stil",
"Figurine d’exemple dans le style choisi",
"Figura de exemplo no estilo escolhido"
],
"3d.gifts.prints, на початок": [
"3d.gifts.prints, back to top",
"3d.gifts.prints, volver arriba",
"3d.gifts.prints, zurück nach oben",
"3d.gifts.prints, retour en haut",
"3d.gifts.prints, voltar ao topo"
],
"Прибрати фото": [
"Remove photo",
"Quitar foto",
"Foto entfernen",
"Supprimer la photo",
"Remover foto"
],
"Додайте хоча б одне фото, з якого зробимо фігурку.": [
"Add at least one photo to make the figurine from.",
"Añade al menos una foto con la que hacer la figura.",
"Fügen Sie mindestens ein Foto hinzu, nach dem die Figur gefertigt wird.",
"Ajoutez au moins une photo à partir de laquelle faire la figurine.",
"Adicione pelo menos uma foto a partir da qual fazer a figura."
],
"Оберіть дату, до якої потрібна фігурка.": [
"Choose the date by which you need the figurine.",
"Elige la fecha para la que necesitas la figura.",
"Wählen Sie das Datum, bis zu dem Sie die Figur brauchen.",
"Choisissez la date à laquelle vous avez besoin de la figurine.",
"Escolha a data até à qual precisa da figura."
],
"Вкажіть імʼя.": [
"Enter your name.",
"Escribe tu nombre.",
"Geben Sie Ihren Namen ein.",
"Indiquez votre prénom.",
"Indique o seu nome."
],
"Вкажіть номер телефону.": [
"Enter your phone number.",
"Escribe tu número de teléfono.",
"Geben Sie Ihre Telefonnummer ein.",
"Indiquez votre numéro de téléphone.",
"Indique o seu número de telefone."
],
"Вкажіть місто та відділення Нової пошти.": [
"Enter the city and Nova Poshta branch.",
"Indica la ciudad y la sucursal de Nova Poshta.",
"Geben Sie die Stadt und die Nova-Poshta-Filiale an.",
"Indiquez la ville et l’agence Nova Poshta.",
"Indique a cidade e a agência Nova Poshta."
],
"Потрібна згода з умовами та політикою конфіденційності.": [
"Agreement to the terms and privacy policy is required.",
"Es necesario aceptar las condiciones y la política de privacidad.",
"Die Zustimmung zu den Bedingungen und zur Datenschutzerklärung ist erforderlich.",
"L’accord avec les conditions et la politique de confidentialité est obligatoire.",
"É necessário aceitar as condições e a política de privacidade."
],
"Секунду, оформлюємо замовлення…": [
"One moment, placing your order…",
"Un momento, estamos tramitando tu pedido…",
"Einen Moment, Ihre Bestellung wird aufgegeben…",
"Un instant, nous enregistrons votre commande…",
"Um momento, estamos a registar a sua encomenda…"
],
"Обробляємо фото…": [
"Processing photos…",
"Procesando fotos…",
"Fotos werden verarbeitet…",
"Traitement des photos…",
"A processar fotos…"
],
"Не вдалося надіслати замовлення. Спробуйте ще раз або напишіть нам: Telegram t.me/order_gifts3d чи Instagram 3d.gifts.prints.": [
"Could not send the order. Try again or message us: Telegram t.me/order_gifts3d or Instagram 3d.gifts.prints.",
"No se pudo enviar el pedido. Inténtalo de nuevo o escríbenos: Telegram t.me/order_gifts3d o Instagram 3d.gifts.prints.",
"Die Bestellung konnte nicht gesendet werden. Versuchen Sie es erneut oder schreiben Sie uns: Telegram t.me/order_gifts3d oder Instagram 3d.gifts.prints.",
"Impossible d’envoyer la commande. Réessayez ou écrivez-nous : Telegram t.me/order_gifts3d ou Instagram 3d.gifts.prints.",
"Não foi possível enviar a encomenda. Tente novamente ou escreva-nos: Telegram t.me/order_gifts3d ou Instagram 3d.gifts.prints."
],
"✅ Усі фото завантажено.": [
"✅ All photos uploaded.",
"✅ Todas las fotos se han subido.",
"✅ Alle Fotos hochgeladen.",
"✅ Toutes les photos sont envoyées.",
"✅ Todas as fotos foram carregadas."
],
"Ціну підтвердимо після фото": [
"We will confirm the price after the photo",
"Confirmaremos el precio tras ver la foto",
"Den Preis bestätigen wir nach dem Foto",
"Nous confirmerons le prix après la photo",
"Confirmaremos o preço depois da foto"
],
"Індивідуальний прорахунок": [
"Individual calculation",
"Cálculo individual",
"Individuelle Kalkulation",
"Calcul individuel",
"Cálculo individual"
],
"Сидячі пози та додатковий декор рахуємо окремо: напишемо вартість після перегляду фото.": [
"Seated poses and extra décor are priced separately: we will write the price after viewing the photo.",
"Las poses sentadas y la decoración adicional se calculan aparte: te escribiremos el precio tras ver la foto.",
"Sitzende Posen und zusätzliche Deko werden separat berechnet: Wir schreiben Ihnen den Preis nach Ansicht des Fotos.",
"Les poses assises et le décor supplémentaire sont calculés à part : nous vous écrirons le prix après avoir vu la photo.",
"As poses sentadas e a decoração adicional são calculadas à parte: escrevemos-lhe o preço depois de vermos a foto."
],
"Для цього варіанта ціну назвемо після перегляду фото.": [
"For this option we will name the price after viewing the photo.",
"Para esta opción indicaremos el precio tras ver la foto.",
"Für diese Variante nennen wir den Preis nach Ansicht des Fotos.",
"Pour cette option, nous indiquerons le prix après avoir vu la photo.",
"Para esta opção indicaremos o preço depois de vermos a foto."
],
"Оберіть дату: від неї залежить, чи потрібна доплата за терміновість.": [
"Choose a date: it determines whether an urgency surcharge applies.",
"Elige una fecha: de ella depende si se aplica un recargo por urgencia.",
"Wählen Sie ein Datum: Davon hängt ab, ob ein Eilzuschlag anfällt.",
"Choisissez une date : elle détermine si un supplément d’urgence s’applique.",
"Escolha uma data: dela depende se há acréscimo por urgência."
],
"Це ціна за стандартний термін. На обрану дату виготовлення термінове: доплату назвемо після перегляду фото.": [
"This is the price for the standard term. Production for the chosen date is urgent: we will name the surcharge after viewing the photo.",
"Este es el precio para el plazo estándar. La fabricación para la fecha elegida es urgente: indicaremos el recargo tras ver la foto.",
"Das ist der Preis für die Standardfrist. Die Fertigung zum gewählten Datum ist eilig: Den Zuschlag nennen wir nach Ansicht des Fotos.",
"C’est le prix pour le délai standard. La fabrication à la date choisie est urgente : nous indiquerons le supplément après avoir vu la photo.",
"Este é o preço para o prazo padrão. O fabrico para a data escolhida é urgente: indicaremos o acréscimo depois de vermos a foto."
],
"Снігова куля: до 2 людей у кулі. Фігурки пластикові.": [
"Snow globe: up to 2 people per globe. Figurines are plastic.",
"Bola de nieve: hasta 2 personas por bola. Las figuras son de plástico.",
"Schneekugel: bis zu 2 Personen pro Kugel. Die Figuren sind aus Kunststoff.",
"Boule à neige : jusqu’à 2 personnes par boule. Les figurines sont en plastique.",
"Bola de neve: até 2 pessoas por bola. As figuras são de plástico."
],
"Для кількох улюбленців вказано ціну за кількість фігурок.": [
"For several pets, the price is for that number of figurines.",
"Para varias mascotas, el precio es por ese número de figuras.",
"Bei mehreren Haustieren gilt der Preis für diese Anzahl von Figuren.",
"Pour plusieurs animaux, le prix est pour ce nombre de figurines.",
"Para vários animais, o preço é para esse número de figuras."
],
"Фігурка:": [
"Figurine:",
"Figura:",
"Figur:",
"Figurine :",
"Figura:"
],
"Фото:": [
"Photos:",
"Fotos:",
"Fotos:",
"Photos :",
"Fotos:"
],
"Орієнтовна вартість:": [
"Estimated price:",
"Precio orientativo:",
"Richtpreis:",
"Prix indicatif :",
"Preço indicativo:"
],
"Контакт:": [
"Contact:",
"Contacto:",
"Kontakt:",
"Contact :",
"Contacto:"
],
"Доставка:": [
"Delivery:",
"Envío:",
"Lieferung:",
"Livraison :",
"Entrega:"
],
"Отримувач:": [
"Recipient:",
"Destinatario:",
"Empfänger:",
"Destinataire :",
"Destinatário:"
],
"Дякуємо! Ми напишемо вам найближчим часом.": [
"Thank you! We will write to you shortly.",
"¡Gracias! Te escribiremos en breve.",
"Danke! Wir schreiben Ihnen in Kürze.",
"Merci ! Nous vous écrirons très bientôt.",
"Obrigado! Escreveremos em breve."
],
"Вкажіть імʼя та як з вами звʼязатися.": [
"Enter your name and how to reach you.",
"Escribe tu nombre y cómo contactarte.",
"Geben Sie Ihren Namen und Ihren Kontakt ein.",
"Indiquez votre prénom et comment vous joindre.",
"Indique o seu nome e como o contactar."
],
"Потрібна згода з політикою конфіденційності.": [
"Agreement to the privacy policy is required.",
"Es necesario aceptar la política de privacidad.",
"Die Zustimmung zur Datenschutzerklärung ist erforderlich.",
"L’accord avec la politique de confidentialité est obligatoire.",
"É necessário aceitar a política de privacidade."
]
};
  var TOK = {"Реалістична": ["Realistic", "Realista", "Realistisch", "Réaliste", "Realista"], "Мультяшна": ["Cartoon", "Dibujo animado", "Cartoon", "Cartoon", "Cartoon"], "Улюбленець": ["Pet", "Mascota", "Haustier", "Animal", "Animal de estimação"], "Авто": ["Car", "Coche", "Auto", "Voiture", "Carro"], "Снігова куля": ["Snow globe", "Bola de nieve", "Schneekugel", "Boule à neige", "Bola de neve"], "людина": ["person", "persona", "Person", "personne", "pessoa"], "людини": ["people", "personas", "Personen", "personnes", "pessoas"], "людей": ["people", "personas", "Personen", "personnes", "pessoas"], " см": [" cm", " cm", " cm", " cm", " cm"], "пластик": ["plastic", "plástico", "Kunststoff", "plastique", "plástico"], "фотополімер": ["photopolymer", "fotopolímero", "Photopolymer", "photopolymère", "fotopolímero"], "стандартний термін": ["standard term", "plazo estándar", "Standardfrist", "délai standard", "prazo padrão"], "на дату": ["for date", "para la fecha", "zum Datum", "pour la date", "para a data"], " грн": [" UAH", " UAH", " UAH", " UAH", " UAH"], "від ": ["from ", "desde ", "ab ", "à partir de ", "desde "], "підтвердимо після фото": ["to be confirmed after the photo", "se confirmará tras la foto", "wird nach dem Foto bestätigt", "à confirmer après la photo", "a confirmar depois da foto"], "унікальна підставка": ["unique stand", "peana única", "einzigartiger Sockel", "socle unique", "base exclusiva"], "підсвітка": ["backlight", "retroiluminación", "Hintergrundbeleuchtung", "rétroéclairage", "retroiluminação"], "ІНДИВІДУАЛЬНА ПОЗА/ДЕКОР": ["INDIVIDUAL POSE/DÉCOR", "POSE INDIVIDUAL/DECORACIÓN", "INDIVIDUELLE POSE/DEKO", "POSE PERSONNALISÉE/DÉCOR", "POSE INDIVIDUAL/DECORAÇÃO"], "не описано": ["not described", "sin describir", "nicht beschrieben", "non décrit", "não descrito"], "без опису, дивіться фото": ["no description, see photo", "sin descripción, ver foto", "keine Beschreibung, siehe Foto", "sans description, voir photo", "sem descrição, ver foto"], "(індивідуальний прорахунок)": ["(individual calculation)", "(cálculo individual)", "(individuelle Kalkulation)", "(calcul individuel)", "(cálculo individual)"], "ІНДИВІДУАЛЬНО": ["INDIVIDUAL", "INDIVIDUAL", "INDIVIDUELL", "PERSONNALISÉ", "INDIVIDUAL"], "Нестандартна поза": ["Non-standard pose", "Pose no estándar", "Nicht standardmäßige Pose", "Pose non standard", "Pose fora do padrão"], "Унікальна підставка": ["Unique stand", "Peana única", "Einzigartiger Sockel", "Socle unique", "Base única"], "Додаткові предмети на фігурці": ["Extra items", "Objetos adicionales", "Zusätzliche Gegenstände", "Objets supplémentaires", "Objetos adicionais"], "Домашній улюбленець": ["Pet", "Mascota", "Haustier", "Animal", "Animal de estimação"], "Авто разом із людиною": ["Car with a person", "Coche con una persona", "Auto mit Person", "Voiture avec une personne", "Carro com uma pessoa"], "понад 25 см": ["over 25 cm", "más de 25 cm", "über 25 cm", "plus de 25 cm", "mais de 25 cm"], "5 і більше": ["5 or more", "5 o más", "5 oder mehr", "5 ou plus", "5 ou mais"], "Нова пошта": ["Nova Poshta", "Nova Poshta", "Nova Poshta", "Nova Poshta", "Nova Poshta"], "СИДЯЧІ/ДОДАТКОВИЙ ДЕКОР: індивідуальний прорахунок": ["SEATED/EXTRA DÉCOR: individual calculation", "SENTADAS/DECORACIÓN EXTRA: cálculo individual", "SITZEND/ZUSÄTZLICHE DEKO: individuelle Kalkulation", "ASSISES/DÉCOR SUPPLÉMENTAIRE : calcul individuel", "SENTADAS/DECORAÇÃO EXTRA: cálculo individual"]};
  var RX = [["^У ціну включено орієнтовну доплату за терміновість: \\+(\\d+)% \\((\\d+)% за кожен день, що коротший за 3 тижні\\)\\. Остаточну суму підтвердимо після перегляду фото\\.$", ["An estimated rush surcharge is included: +$1% ($2% for each day shorter than 3 weeks). We will confirm the final amount after viewing the photo.", "Se incluye un recargo estimado por urgencia: +$1% ($2% por cada día menos de 3 semanas). Confirmaremos el importe final tras ver la foto.", "Ein geschätzter Eilzuschlag ist enthalten: +$1% ($2% pro Tag unter 3 Wochen). Den endgültigen Betrag bestätigen wir nach Ansicht des Fotos.", "Un supplément d’urgence estimé est inclus : +$1% ($2% par jour en moins de 3 semaines). Nous confirmerons le montant final après avoir vu la photo.", "Está incluído um suplemento de urgência estimado: +$1% ($2% por cada dia abaixo de 3 semanas). Confirmaremos o valor final depois de vermos a foto."]], ["^Завантажуємо фото: (\\d+) з (\\d+)\\. Не закривайте сторінку\\.$", ["Uploading photos: $1 of $2. Please keep this page open.", "Subiendo fotos: $1 de $2. No cierres esta página.", "Fotos werden hochgeladen: $1 von $2. Bitte lassen Sie die Seite geöffnet.", "Envoi des photos : $1 sur $2. Gardez cette page ouverte.", "A carregar fotos: $1 de $2. Mantenha esta página aberta."]], ["^Не всі фото завантажились \\((\\d+) з (\\d+)\\)\\. Надішліть решту у чаті, вказавши номер замовлення\\.$", ["Not all photos uploaded ($1 of $2). Send the rest in chat, quoting your order number.", "No se subieron todas las fotos ($1 de $2). Envía el resto por chat indicando tu número de pedido.", "Nicht alle Fotos wurden hochgeladen ($1 von $2). Senden Sie den Rest im Chat und nennen Sie Ihre Bestellnummer.", "Toutes les photos n’ont pas été envoyées ($1 sur $2). Envoyez le reste par chat en indiquant votre numéro de commande.", "Nem todas as fotos foram carregadas ($1 de $2). Envie as restantes no chat, indicando o número da encomenda."]], ["^У ціну включено доплату за термінове виготовлення \\(\\+(\\d+)%\\)\\.$", ["The price includes a surcharge for urgent production (+$1%).", "El precio incluye un recargo por fabricación urgente (+$1 %).", "Im Preis ist ein Zuschlag für eilige Fertigung enthalten (+$1 %).", "Le prix inclut un supplément pour fabrication urgente (+$1 %).", "O preço inclui um acréscimo por fabrico urgente (+$1%)."]], ["^Ціни в (\\S+) орієнтовні, за розрахунковим курсом \\(1 \\S+ = (\\S+) грн\\)\\. Рахунок виставляємо в гривнях\\.$", ["Prices in $1 are approximate, at the reference rate (1 $1 = $2 UAH). The invoice is issued in UAH.", "Los precios en $1 son orientativos, según el tipo de cambio de referencia (1 $1 = $2 UAH). La factura se emite en UAH.", "Preise in $1 sind Richtwerte nach Referenzkurs (1 $1 = $2 UAH). Die Rechnung wird in UAH ausgestellt.", "Les prix en $1 sont indicatifs, au taux de référence (1 $1 = $2 UAH). La facture est émise en UAH.", "Os preços em $1 são indicativos, à taxa de referência (1 $1 = $2 UAH). A fatura é emitida em UAH."]], ["^🔥 Акція (.*)$", ["🔥 Sale $1", "🔥 Oferta $1", "🔥 Aktion $1", "🔥 Promo $1", "🔥 Promoção $1"]]].map(function (r) { return [new RegExp(r[0]), r[1]]; });
  var META = {"en": ["3D figurine from your photo | 3d.gifts.prints", "Personalised 3D figurine from your photo: a gift for a couple, family, parents or friends. Over 1,000 figurines made."], "es": ["Figura 3D a partir de tu foto | 3d.gifts.prints", "Figura 3D personalizada a partir de tu foto: un regalo para pareja, familia, padres o amigos. Más de 1000 figuras hechas."], "de": ["3D-Figur nach Ihrem Foto | 3d.gifts.prints", "Personalisierte 3D-Figur nach Ihrem Foto: ein Geschenk für Paare, Familie, Eltern oder Freunde. Über 1000 gefertigte Figuren."], "fr": ["Figurine 3D à partir de votre photo | 3d.gifts.prints", "Figurine 3D personnalisée à partir de votre photo : un cadeau pour un couple, une famille, des parents ou des amis. Plus de 1000 figurines réalisées."], "pt": ["Figura 3D a partir da sua foto | 3d.gifts.prints", "Figura 3D personalizada a partir da sua foto: uma prenda para casal, família, pais ou amigos. Mais de 1000 figuras feitas."]};
  function detect() {
    var saved = ''; try { saved = localStorage.getItem('lang') || ''; } catch (e) {}
    if (LANGS.indexOf(saved) >= 0) return saved;
    var ls = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'uk'];
    for (var i = 0; i < ls.length; i++) {
      var c = String(ls[i]).toLowerCase().slice(0, 2);
      if (c === 'uk' || c === 'ru') return 'uk';
      if (IDX[c] !== undefined) return c;
    }
    return 'en'; // невідома мова → англійська
  }
  var lang = detect();
  var toks = Object.keys(TOK).sort(function (a, b) { return b.length - a.length; });
  function T(s, l) {
    l = l || lang; if (l === 'uk' || s == null) return s;
    var raw = String(s), core = raw.trim(), k = raw.replace(/\s+/g, ' ').trim(); if (!k) return raw;
    var i = IDX[l], e = D[k] || D[k.replace(/\u00a0/g, ' ')];
    if (e) return raw.replace(core, e[i]);
    for (var r = 0; r < RX.length; r++) { var m = k.match(RX[r][0]); if (m) return raw.replace(core, k.replace(RX[r][0], RX[r][1][i])); }
    if (!/[А-Яа-яІіЇїЄєҐґ]/.test(k)) return raw;
    var out = k; toks.forEach(function (t) { if (out.indexOf(t) >= 0) out = out.split(t).join(TOK[t][i]); });
    return out === k ? raw : raw.replace(core, out);
  }
  window.T = T; window.getLang = function () { return lang; };
  window.langCurrency = function () { return lang === 'uk' ? 'UAH' : lang === 'en' ? 'USD' : 'EUR'; };
  var ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
  function node(n) {
    if (n.nodeType === 3) {
      if (n.parentNode && /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) return;
      if (n.__uk === undefined || (n.__tr !== n.nodeValue)) { n.__uk = n.nodeValue; }
      var v = lang === 'uk' ? n.__uk : T(n.__uk); n.__tr = v; if (n.nodeValue !== v) n.nodeValue = v;
    } else if (n.nodeType === 1) {
      if (/^(SCRIPT|STYLE)$/.test(n.nodeName) || (n.hasAttribute && n.hasAttribute('data-noi18n'))) return;
      ATTRS.forEach(function (a) { if (n.hasAttribute && n.hasAttribute(a)) {
        var key = '__uk_' + a; var cur = n.getAttribute(a);
        if (n[key] === undefined || n['__tr_' + a] !== cur) n[key] = cur;
        var v = lang === 'uk' ? n[key] : T(n[key]); n['__tr_' + a] = v; if (cur !== v) n.setAttribute(a, v);
      } });
      for (var c = n.firstChild; c; c = c.nextSibling) node(c);
    }
  }
  var busy = false;
  function run(root) { busy = true; try { node(root || document.body); } finally { busy = false; } }
  function meta() {
    document.documentElement.lang = lang;
    if (!document.__ukTitle) document.__ukTitle = [document.title, (document.querySelector('meta[name=description]') || {}).content];
    var t = lang === 'uk' ? document.__ukTitle : META[lang]; document.title = t[0];
    var d = document.querySelector('meta[name=description]'); if (d && t[1]) d.content = t[1];
  }
  // Вибір мови: зміна мови = нова валюта, тому сторінку перезавантажуємо (ціни перемальовуються)
  function choose(l) { try { localStorage.setItem('lang', l); localStorage.removeItem('cur'); } catch (e) {} if (l !== lang) location.reload(); }
  function ui() {
    var box = document.getElementById('lang'); if (!box) return;
    box.innerHTML = '';
    var cur = document.createElement('button'); cur.type = 'button'; cur.className = 'lcur'; cur.setAttribute('data-noi18n', '1'); cur.setAttribute('aria-haspopup', 'listbox'); cur.setAttribute('aria-expanded', 'false');
    cur.title = NAMES[lang]; cur.innerHTML = '<img src="img/flags/' + FLAG[lang] + '.svg" width="26" height="17" alt=""><span class="car" aria-hidden="true">▾</span><span class="sr">' + NAMES[lang] + '</span>';
    var ul = document.createElement('ul'); ul.className = 'lmenu'; ul.setAttribute('role', 'listbox'); ul.hidden = true; ul.setAttribute('data-noi18n', '1');
    LANGS.forEach(function (l) {
      var li = document.createElement('li'); li.setAttribute('role', 'option'); li.setAttribute('aria-selected', l === lang);
      li.innerHTML = '<button type="button" data-l="' + l + '"><img src="img/flags/' + FLAG[l] + '.svg" width="26" height="17" alt=""><span>' + NAMES[l] + '</span></button>';
      li.firstChild.addEventListener('click', function () { choose(l); ul.hidden = true; });
      ul.appendChild(li);
    });
    cur.addEventListener('click', function (e) { e.stopPropagation(); ul.hidden = !ul.hidden; cur.setAttribute('aria-expanded', String(!ul.hidden)); });
    document.addEventListener('click', function () { ul.hidden = true; cur.setAttribute('aria-expanded', 'false'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') ul.hidden = true; });
    box.appendChild(cur); box.appendChild(ul);
  }
  function start() {
    ui(); meta();
    var mo = new MutationObserver(function (ms) {
      if (busy || lang === 'uk') return;
      busy = true;
      try { ms.forEach(function (m) { if (m.type === 'characterData') node(m.target); else m.addedNodes.forEach(function (a) { node(a); }); }); } finally { busy = false; }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    run();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
