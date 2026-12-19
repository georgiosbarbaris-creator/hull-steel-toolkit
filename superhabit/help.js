/* Superintendent's Habit — very simple user guide in 5 languages. © 2026 Barbaris Maritime */
const HELP={
en:{t:"How to use",btn:"❓ How to use",s:[
["1. Add your ship","Tap ➕ on the Vessel page. Write the ship's name (IMO, type and flag if you want). You can have many ships – choose one from the list at the top."],
["2. Do an inspection","Tap 🔍 Inspect → New. Choose: Third-party pre-inspection, Port State Control, or Own walk-round. Open an area and for each item tap ✓ OK, ✕ Finding or N/A. For a finding, write a short note and take a photo."],
["3. Make job orders","Under each finding tap ➕ Job order – or “Create job orders for all findings”. You can also tap 🛠️ New job order any time."],
["4. Fill a job order fast","Use the ready labels (action · item · location) to write the job in 2 taps. Choose priority, who does it, and the due date (+3, +7, +30 days). Add photos BEFORE and AFTER, or a 🎤 voice note. Tap 📅 for a phone reminder."],
["5. Follow the jobs","🛠️ Jobs shows Open, Overdue, Next 7 days, High priority, Done. Change the status when the work is done and add the AFTER photo."],
["6. Send reports","Tap 📄 PDF for a clean report with your company name, photos, position and weather. Also CSV, text, photos ZIP, or “Send job list” to another phone with this app."],
["7. Position & weather","On the Vessel page tap 🎯 Take precision fix outside with open sky. Tap 🧭 Start compass. Write what you see: wind, sea, air and wet bulb. With internet tap 🌦 Forecast. All this is stamped on new inspections and job orders."],
["8. Hull steel","📏 Steel: write the original thickness and the readings. The app says OK, Substantial or Renew and makes a job with the steel weight."],
["9. Certificates","📜 Certs: add the certificates and expiry dates. Red = expired or close to expiry."],
["10. Keep your work safe","Everything stays only on this phone. Make 💾 Backup often and save the file (Files, e-mail). Use 📂 Restore on a new phone."]]},
el:{t:"Οδηγίες χρήσης",btn:"❓ Οδηγίες",s:[
["1. Βάλε το πλοίο σου","Πάτα ➕ στη σελίδα «Πλοίο». Γράψε το όνομα (και IMO, τύπο, σημαία αν θέλεις). Μπορείς να έχεις πολλά πλοία – διάλεξε από τη λίστα πάνω."],
["2. Κάνε επιθεώρηση","Πάτα 🔍 Επιθεώρηση → Νέα. Διάλεξε: Third-party, Port State Control ή Δική μου επιθεώρηση. Άνοιξε μια περιοχή και σε κάθε σημείο πάτα ✓ OK, ✕ Εύρημα ή N/A. Στο εύρημα γράψε μια σύντομη σημείωση και βγάλε φωτογραφία."],
["3. Φτιάξε job orders","Κάτω από κάθε εύρημα πάτα ➕ Job order – ή «Job orders για όλα τα ευρήματα». Μπορείς και οποιαδήποτε στιγμή 🛠️ Νέο job order."],
["4. Γέμισε γρήγορα το job order","Με τις έτοιμες ετικέτες (ενέργεια · αντικείμενο · θέση) γράφεις τη δουλειά με 2 πατήματα. Διάλεξε προτεραιότητα, ποιος την κάνει και προθεσμία (+3, +7, +30 μέρες). Βάλε φωτογραφίες ΠΡΙΝ και ΜΕΤΑ ή 🎤 φωνητική σημείωση. Πάτα 📅 για υπενθύμιση στο κινητό."],
["5. Παρακολούθησε τις δουλειές","Στις 🛠️ Εργασίες βλέπεις Ανοιχτές, Εκπρόθεσμες, Επόμενες 7 μέρες, Υψηλή προτεραιότητα, Έγιναν. Άλλαξε την κατάσταση όταν τελειώσει η δουλειά και βάλε τη φωτογραφία ΜΕΤΑ."],
["6. Στείλε αναφορές","Πάτα 📄 PDF για καθαρή αναφορά με το όνομα της εταιρείας σου, φωτογραφίες, στίγμα και καιρό. Υπάρχει και CSV, κείμενο, ZIP φωτογραφιών ή «Αποστολή λίστας» σε άλλο κινητό με την εφαρμογή."],
["7. Στίγμα & καιρός","Στη σελίδα «Πλοίο» πάτα 🎯 Λήψη στίγματος έξω, με ανοιχτό ουρανό. Πάτα 🧭 Πυξίδα. Γράψε ό,τι βλέπεις: άνεμο, θάλασσα, ξηρό και υγρό θερμόμετρο. Με internet πάτα 🌦 Πρόγνωση. Όλα μπαίνουν αυτόματα σε νέες επιθεωρήσεις και job orders."],
["8. Χάλυβας γάστρας","📏 Λαμαρίνες: γράψε το αρχικό πάχος και τις μετρήσεις. Η εφαρμογή λέει OK, Substantial ή Renew και φτιάχνει δουλειά με το βάρος της λαμαρίνας."],
["9. Πιστοποιητικά","📜 Πιστοπ.: βάλε τα πιστοποιητικά και τις λήξεις. Κόκκινο = έληξε ή λήγει σύντομα."],
["10. Φύλαξε τη δουλειά σου","Όλα μένουν μόνο σε αυτό το κινητό. Κάνε συχνά 💾 Backup και φύλαξε το αρχείο (Αρχεία, email). Σε νέο κινητό πάτα 📂 Επαναφορά."]]},
fil:{t:"Paano gamitin",btn:"❓ Paano gamitin",s:[
["1. Idagdag ang barko","Pindutin ang ➕ sa pahina ng Vessel. Isulat ang pangalan ng barko (IMO, uri at flag kung gusto). Maaaring marami ang barko – pumili sa listahan sa itaas."],
["2. Mag-inspeksyon","Pindutin ang 🔍 Inspect → New. Pumili: Third-party, Port State Control o Sariling ikot. Buksan ang isang area at sa bawat item pindutin ang ✓ OK, ✕ Finding o N/A. Sa finding, sumulat ng maikling tala at kumuha ng larawan."],
["3. Gumawa ng job order","Sa ilalim ng bawat finding pindutin ang ➕ Job order – o “Job order para sa lahat”. Maaari ring 🛠️ Bagong job order anumang oras."],
["4. Punan nang mabilis","Gamitin ang handang label (gawain · bagay · lugar) para isulat ang trabaho sa 2 pindot. Piliin ang priority, sino ang gagawa at due date (+3, +7, +30 araw). Magdagdag ng larawan BAGO at PAGKATAPOS o 🎤 voice note. Pindutin ang 📅 para sa paalala."],
["5. Subaybayan","Sa 🛠️ Jobs makikita ang Open, Overdue, 7 araw, High, Done. Palitan ang status kapag tapos na at idagdag ang larawang PAGKATAPOS."],
["6. Magpadala ng report","Pindutin ang 📄 PDF para sa malinis na report na may pangalan ng kumpanya, larawan, posisyon at panahon. Mayroon ding CSV, text, ZIP ng larawan o “Send job list” sa ibang telepono."],
["7. Posisyon at panahon","Sa pahina ng Vessel pindutin ang 🎯 sa labas na bukas ang langit. Pindutin ang 🧭 Compass. Isulat ang nakikita mo: hangin, dagat, dry at wet bulb. May internet? Pindutin ang 🌦 Forecast. Awtomatiko itong nakatala sa bagong inspeksyon at job order."],
["8. Bakal ng katawan","📏 Steel: isulat ang orihinal na kapal at mga reading. Sasabihin ng app ang OK, Substantial o Renew at gagawa ng trabaho na may bigat ng bakal."],
["9. Mga sertipiko","📜 Certs: idagdag ang mga sertipiko at expiry. Pula = expired o malapit nang mag-expire."],
["10. Ingatan ang trabaho","Nasa teleponong ito lamang ang lahat. Gumawa ng 💾 Backup madalas at i-save ang file. Sa bagong telepono gamitin ang 📂 Restore."]]},
ru:{t:"Как пользоваться",btn:"❓ Инструкция",s:[
["1. Добавьте судно","Нажмите ➕ на странице «Судно». Введите название (IMO, тип и флаг по желанию). Судов может быть несколько – выбирайте из списка вверху."],
["2. Проведите инспекцию","Нажмите 🔍 Инспекция → Новая. Выберите: Third-party, Port State Control или собственный обход. Откройте зону и по каждому пункту нажмите ✓ OK, ✕ Замечание или N/A. Для замечания напишите короткую заметку и сделайте фото."],
["3. Создайте заказы на работы","Под замечанием нажмите ➕ Заказ – или «Заказы для всех замечаний». Также можно в любой момент нажать 🛠️ Новый заказ."],
["4. Быстрое заполнение","Готовые метки (действие · предмет · место) – работа записана за 2 нажатия. Выберите приоритет, исполнителя и срок (+3, +7, +30 дней). Добавьте фото ДО и ПОСЛЕ или 🎤 голосовую заметку. 📅 – напоминание в телефоне."],
["5. Контроль работ","🛠️ Работы: Открытые, Просроченные, 7 дней, Высокий приоритет, Выполнено. Меняйте статус по окончании и добавляйте фото ПОСЛЕ."],
["6. Отправка отчётов","📄 PDF – аккуратный отчёт с названием компании, фото, координатами и погодой. Также CSV, текст, ZIP фото или «Отправить список» на другой телефон."],
["7. Координаты и погода","На странице «Судно» нажмите 🎯 снаружи под открытым небом. Нажмите 🧭 Компас. Запишите наблюдение: ветер, волнение, сухой и смоченный термометр. С интернетом – 🌦 Прогноз. Всё автоматически попадает в новые инспекции и заказы."],
["8. Корпус","📏 Сталь: введите исходную толщину и замеры. Приложение покажет OK, Substantial или Renew и создаст работу с весом стали."],
["9. Сертификаты","📜 Сертиф.: добавьте сертификаты и сроки. Красный = истёк или скоро истекает."],
["10. Сохраняйте работу","Всё хранится только в этом телефоне. Чаще делайте 💾 Резервную копию и сохраняйте файл. На новом телефоне – 📂 Восстановить."]]},
uk:{t:"Як користуватися",btn:"❓ Інструкція",s:[
["1. Додайте судно","Натисніть ➕ на сторінці «Судно». Введіть назву (IMO, тип і прапор за бажанням). Суден може бути кілька – обирайте зі списку вгорі."],
["2. Проведіть інспекцію","Натисніть 🔍 Інспекція → Нова. Оберіть: Third-party, Port State Control або власний обхід. Відкрийте зону й для кожного пункту натисніть ✓ OK, ✕ Зауваження або N/A. Для зауваження напишіть коротку нотатку й зробіть фото."],
["3. Створіть замовлення на роботи","Під зауваженням натисніть ➕ Замовлення – або «Замовлення для всіх зауважень». Також будь-коли 🛠️ Нове замовлення."],
["4. Швидке заповнення","Готові мітки (дія · предмет · місце) – робота записана за 2 натискання. Оберіть пріоритет, виконавця і строк (+3, +7, +30 днів). Додайте фото ДО і ПІСЛЯ або 🎤 голосову нотатку. 📅 – нагадування в телефоні."],
["5. Контроль робіт","🛠️ Роботи: Відкриті, Прострочені, 7 днів, Високий пріоритет, Виконано. Змінюйте статус після завершення й додавайте фото ПІСЛЯ."],
["6. Надсилання звітів","📄 PDF – охайний звіт з назвою компанії, фото, координатами й погодою. Також CSV, текст, ZIP фото або «Надіслати список» на інший телефон."],
["7. Координати та погода","На сторінці «Судно» натисніть 🎯 надворі під відкритим небом. Натисніть 🧭 Компас. Запишіть спостереження: вітер, хвилювання, сухий і змочений термометр. З інтернетом – 🌦 Прогноз. Усе автоматично додається до нових інспекцій і замовлень."],
["8. Корпус","📏 Сталь: введіть початкову товщину й заміри. Застосунок покаже OK, Substantial або Renew і створить роботу з вагою сталі."],
["9. Сертифікати","📜 Сертиф.: додайте сертифікати й строки. Червоний = прострочено або скоро спливає."],
["10. Бережіть роботу","Усе зберігається лише в цьому телефоні. Частіше робіть 💾 Резервну копію й зберігайте файл. На новому телефоні – 📂 Відновити."]]}
};
function HLP(){return HELP[S.set.lang]||HELP.en}
function helpShow(){const H=HLP();modal(H.t,`<p class="motto">«${esc(MOTTO[S.set.lang]||MOTTO.en)}»</p>`+H.s.map(x=>`<div class="help"><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></div>`).join("")+`<button class="btn" style="width:100%;margin-top:10px" data-act="legal">${LGL().btn}</button>`)}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-act=help]");if(b)helpShow()});
