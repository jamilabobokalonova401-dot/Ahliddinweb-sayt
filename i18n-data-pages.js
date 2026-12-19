(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.AtelierPagesData = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DATA = {
    home: {
      uz: {
        heroAria: "Biz haqimizda",
        heroHeadline: "Men Marienna Alden — Janubiy Kaliforniyada faoliyat yurituvchi <br class=\"d\">interyer me’moriman. Turar joylar, mehmonxona va madaniy <br class=\"d\">makonlarni tabiiy tosh, yog‘och va kun yorug‘ligi bilan <br class=\"d\">uyg‘unlashtirib, vaqt sinoviga chidamli sokin me’morchilik yarataman.",
        valuesEyebrow: "QADRIYATLARIM",
        values: [
          {
            lead: "Bezakdan avval yorug‘lik.",
            body: "Bitta devor chizishdan oldin ham quyosh va soya makon bo‘ylab qanday harakatlanishini kuzataman — deraza chuqurligi, o‘tishlar va sokin dam olish burchaklarini yorug‘lik belgilaydi."
          },
          {
            lead: "Halol materiallar.",
            body: "Silliqlangan travertin, qo‘lda surtilgan ohakli suvoq, dudlangan eman va laksiz latun vaqt o‘tishi bilan eskirishini yashirmay, yanada iliq va olijanob patina kasb etadi."
          },
          {
            lead: "Mualliflik duradgorligi va miqyos.",
            body: "Har bir shkaf chok chizig‘i, tosh poydevor va yog‘och to‘sin 1:1 miqyosda maxsus chiziladi — shunda me’morchilik va mebel bitta tilda so‘zlashadi."
          },
          {
            lead: "Qurilish maydonidagi yaqin nazorat.",
            body: "Yaxshi xonalar qurilishdan so‘ng ham o‘z ruhini yo‘qotmaydi. Buzish ishlaridan tortib san’at asarlarini joylashtirishgacha me’morlar, toshyo‘narlar va duradgorlar bilan har kuni hamkorlik qilaman."
          }
        ],
        galleryAria: "Studiya amaliyoti",
        galleryHeadline: "Fazo hikoyachisi. <br>Sokin xonalar qo‘riqchisi.",
        galleryAlts: [
          "Ravoqli suvoqli ayvonlar va terrakota toshli Montechito O‘rta yer dengizi ohaktosh villasi",
          "Kioto zarang bog‘iga ochiladigan shoji pardali yapon tatami choyxonasi",
          "Ohaklangan taxta fasad va qora rux tomga ega Oxay vodiysidagi zamonaviy fermer uyi",
          "Ravoqli po‘lat derazalar va chirmoviq bilan bezatilgan 1920-yillar g‘isht-ohaktosh uyi",
          "Big Sur okean tumani ustida muallaq turgan beton qoyali qarorgoh",
          "Silver Lake darasi tepasidagi o‘rta asr modernizm uslubidagi shishali uy",
          "Qo‘rg‘oshinli derazalar, o‘yilgan ohaktosh kamin va eman parketli 1926-yil mehmonxonasi"
        ],
        stripAria: "Material va hunarmandchilik lavhalari",
        newsStrip: [
          {
            title: "Me’moriy chizma: reja, kesimlar va konstruktiv qobiq detallari",
            alt: "Qo‘lda chizilgan rejalar, bino kesimlari va tosh namunalari qo‘yilgan me’morchilik stoli"
          },
          {
            title: "Yog‘och va soya chiziqlari: o‘yilgan oq eman qoplamalarini 0,25 mm aniqlikda yig‘ish",
            alt: "Yashirin latun chok bilan travertinga tutashgan o‘yilgan oq eman mebel detali"
          },
          {
            title: "Tarixiy gumbaz restavratsiyasi: ohaklangan devorlarda 2200K yorug‘likni sozlash",
            alt: "Rosso Levanto marmar stollari ustida iliq latun chiroqlar bilan yoritilgan gumbazli restoran"
          }
        ],
        cellsTitle: "Xom bino qobig‘i qanday qilib <br class=\"d\">yashashga tayyor me’morchilikka aylanadi",
        timelineAria: "Me’moriy jarayon bosqichlari",
        timeline: [
          {
            label: "01-bosqich",
            heading: "Maydon o‘lchovi va asos",
            body: "Har bir loyiha lazer o‘lchovlari, ortiqcha qismlarni tozalash va quyosh yo‘nalishini kuzatishdan boshlanadi — yangi devor taklif qilishdan oldin binoning eng sokin tayanch tuzilmasini aniqlaymiz.",
            alt: "Yoyilgan rejalar, bino kesimlari va latun chizg‘ichli me’moriy chizma stoli"
          },
          {
            label: "02-bosqich",
            heading: "Fazo oqimi va o‘tishlar",
            body: "Kirish ayvonidan bog‘ hovlisigacha bo‘lgan ko‘rinish yo‘nalishlarini shunday tuzamizki, harakatlanish tabiiy o‘qiladi — sokin tashqi manzaralar ochilib, xizmat xonalari ko‘zdan yashiriladi.",
            alt: "Shoji pardalari orqali Kioto mox bog‘iga ochiladigan yapon hinoki ayvoni"
          },
          {
            label: "03-bosqich",
            heading: "Kun yorug‘ligi va kolonnada tadqiqi",
            body: "Chuqur tosh deraza o‘yiqlari, ravoqli ayvonlar va ko‘zni qamashtirmaydigan kechki yoritish sinovi xonalarning tushda ham, yarim tunda ham xotirjam qolishini ta’minlaydi.",
            alt: "Terrakota plitalar ustiga tushdan keyingi soyalarni tashlayotgan O‘rta yer dengizi kolonnadasi"
          },
          {
            label: "04-bosqich",
            heading: "Tosh va suvoq palitrasi",
            body: "Rim travertini, Belgiya ko‘k toshi, tabiiy zig‘ir va qo‘lda bo‘yalgan mineral qoplamalar bitta plita buyurtma qilinishidan oldin haqiqiy maydon yorug‘ligida yig‘iladi.",
            alt: "Travertin bo‘laklari, ohakli suvoq namunalari, latun dastalar va zig‘ir mato terilgan stol"
          },
          {
            label: "05-bosqich",
            heading: "Maxsus duradgorlik va hunarmandchilik",
            body: "Oshxona monolitlari, devor ichidagi kutubxona tokchalari va bronza dastalar mohir duradgorlar hamda toshyo‘narlar bilan 2 mm soya chokigacha chiziladi.",
            alt: "G‘ovakli travertin toshiga tutashgan o‘yilgan oq eman shkaflari detali"
          },
          {
            label: "06-bosqich",
            heading: "Me’morchilik va topshirish",
            body: "Yakuniy qatlam meros mebellar, to‘qilgan matolar va maxsus furniturani ochiq to‘sinlar hamda tosh ishlar bilan uyg‘unlashtiradi — birinchi kundanoq yashashga tayyor.",
            alt: "Ochiq yog‘och to‘sinlar, sovuntosh orol va po‘lat hovli eshiklariga ega tayyor fermer uyi"
          }
        ],
        bentoAria: "Tanlangan interyer me’morchiligi loyihalari",
        bento: [
          {
            eyebrow: "Zamonaviy fermer uyi me’morchiligi",
            headline: "Yog‘och fermalar va sovuntosh: <br class=\"d\">Oxay vodiysidagi klassik fermer <br class=\"d\">uyini qayta barpo etish",
            dek: "Qayta ishlangan Duglas archasi to‘sinlari ohaklangan g‘isht kamin va vodiy adirlariga ochiluvchi sovuntosh oshxona ustida yoyiladi.",
            alt: "Ochiq archa to‘sinlari, sovuntosh orol va ravoqli po‘lat eshikli zamonaviy fermer uyi"
          },
          {
            eyebrow: "Yapon yog‘och me’morchiligi",
            headline: "Hinoki ayvonlari va moxli hovli <br class=\"d\">oqimi — qayta tiklangan Kioto <br class=\"d\">machiya uyida",
            dek: "Suriluvchi shoji panjaralari va iliq kiparis yog‘ochi tinglash xonasini yomg‘irdan nam bog‘ toshlari bilan birlashtiradi.",
            alt: "Kioto mox va zarang bog‘iga qaragan an’anaviy yapon hinoki ayvoni"
          },
          {
            eyebrow: "Tarixiy uy restavratsiyasi",
            headline: "Qo‘rg‘oshinli shisha va eman parket: <br class=\"d\">Pasadenadagi 1926-yil meros <br class=\"d\">kutubxonasini asrash",
            dek: "Asl gips karnizlar va archasimon eman parket chirmoviq bilan qoplangan tosh devorlarga qaragan yangi ravoqli po‘lat derazalar bilan uchrashadi.",
            alt: "Yong‘oq javonlar, latun narvon va ravoqli derazali tiklangan 1926-yil kutubxonasi"
          },
          {
            eyebrow: "O‘rta asr modernizmi",
            headline: "Muallaq sekvoyya to‘sinlari: <br class=\"d\">1964-yil qiyalik uyini dara <br class=\"d\">shomiga ochish",
            dek: "Quyma terazzo pollar, burchaksiz shisha va daryo toshli kamin Silver Lake ustidagi 1960-yillar aniqligini qaytaradi.",
            alt: "Sekvoyya shift va dara shomi ko‘rinishiga ega o‘rta asr modernizm shishali mehmonxonasi"
          },
          {
            eyebrow: "Qoyadagi beton me’morchiligi",
            headline: "Qolipli beton va tuman: <br class=\"d\">Big Sur qirg‘og‘i uzra qoya <br class=\"d\">uyini mahkamlash",
            dek: "Iliq kiparis shiftlar va monolit beton ramka Tinch okeani to‘lqinlari ustida osilgan poldan-shiftgacha bronza oynalarni asraydi.",
            alt: "Shom paytida Big Sur qoyalarida muallaq joylashgan beton qirg‘oq qarorgohi"
          }
        ],
        cultureHeading: "Sokin xonalar uzoq yashaydi. Har bir tosh, chok va soya nafosat bilan qarishi uchun tuzilgan.",
        cultureAria: "Material va haykaltaroshlik buyumlari arxivi",
        cultureAlts: [
          "Kuygan yakisugi kedr fasadli va ho‘l slanets plitali Kioto machiya uyi",
          "Archasimon g‘isht pol va eman zinapoyaga ega zamonaviy fermer uyi dahlizi",
          "Ravoqli po‘lat eshiklar va chirmoviqli 1926-yil g‘isht-ohaktosh hovli uyi",
          "Naqshli beton bloklar va yog‘och karnizli o‘rta asr modernizm hovlisi",
          "Montechito zaytun bog‘lariga qaragan O‘rta yer dengizi ohaktosh kolonnadasi",
          "Ravoqli po‘lat derazali va eman parketli 1920-yillar yong‘oq kutubxonasi",
          "Tepadan tushuvchi diagonal yorug‘likdagi haykaltaroshlik ohakli spiral zinapoya"
        ],
        selectedLabel: "TANLANGAN ISHLAR",
        selectedStatement: "Har bir buyurtma joyning asl tuzilishidan boshlanadi — <br class=\"d\">mahalliy tosh, maxsus yog‘och ishlari va sokin yoritishni <br class=\"d\">uyg‘unlashtirib, barqaror xotirjamlikka ega makonlar yaratamiz.",
        previewPill: "Monografiya",
        portfolioAria: "Tanlangan interyer me’morchiligi loyihalari",
        portfolio: [
          {
            slug: "casa-miramar",
            name: "Casa Miramar",
            tag: "O‘rta yer dengizi villasi · Montechito",
            typology: "O‘RTA YER DENGIZI VILLASI",
            location: "MONTECHITO",
            year: "2025",
            note: "",
            sub: "Pastga tushirilgan kamin, oq eman to‘sinlari va terrakota hovli ayvonlariga tayanuvchi ravoqli ohaktosh villa pavilyoni."
          },
          {
            slug: "kissa-mori",
            name: "Kissa Mori",
            tag: "Yapon me’morchiligi · Kioto",
            typology: "YAPON YOG‘OCH USLUBI",
            location: "KIOTO",
            year: "2025",
            note: "",
            sub: "Kioto mox hovlisiga qaragan hinoki ayvoni va shoji pardalari bilan uyg‘unlashgan kuygan yakisugi kedr tinglash maskani."
          },
          {
            slug: "ojai-farmhouse",
            name: "Ojai Farmhouse",
            tag: "Zamonaviy fermer uyi · Oxay vodiysi",
            typology: "ZAMONAVIY FERMER UYI",
            location: "OXAY VODIYSI",
            year: "2025",
            note: "“Architectural <br>Digest ’25” nashrida",
            sub: "Qayta ishlangan Duglas archa fermalari, sovuntosh orol va o‘tloq eshiklariga ega zamonaviy fermer uyi majmuasi."
          },
          {
            slug: "ventura-ridge",
            name: "Ventura Ridge",
            tag: "O‘rta asr modernizm · LA",
            typology: "O‘RTA ASR MODERNIZMI",
            location: "SILVER LAKE",
            year: "2024",
            note: "",
            sub: "Sekvoyya shiftlari, naqshli beton hovli va yong‘oq shkaflar bilan tiklangan 1964-yil qiyalik uyi."
          },
          {
            slug: "bixby-bluff",
            name: "Bixby Bluff",
            tag: "Qoyadagi beton · Big Sur",
            typology: "SOHIL BETONI",
            location: "BIG SUR",
            year: "2024",
            note: "",
            sub: "Qumli tadelakt hammom, o‘yilgan bazalt vanna va okean ufqi oynalariga ega beton qoya qarorgohi."
          },
          {
            slug: "vespera-salon",
            name: "Vespera Salon",
            tag: "Tarixiy gumbazli saroy · Milan",
            typology: "MEROS TOSHKORLIGI",
            location: "MILAN",
            year: "2024",
            note: "",
            sub: "Rosso Levanto marmar stollari va zarblangan latun chiroqlarga ega XIX asr gumbazli ohaklangan ovqatlanish saloni."
          },
          {
            slug: "hancock-manor",
            name: "Hancock Manor",
            tag: "1926-yil tarixiy uy · Pasadena",
            typology: "TARIXIY RESTAVRATSIYA",
            location: "PASADENA",
            year: "2023",
            note: "",
            sub: "Yong‘oq kutubxonasi va eman parketi bilan chirmoviqli g‘isht hamda qo‘rg‘oshinli derazali 1926-yil uyining to‘liq restavratsiyasi."
          }
        ]
      },
      ru: {
        heroAria: "О студии",
        heroHeadline: "Я Мариенна Олден — архитектор интерьеров из Южной Калифорнии. <br class=\"d\">Создаю жилые резиденции, пространства гостеприимства и культурные залы, <br class=\"d\">соединяя природный камень, дерево и дневной свет так, <br class=\"d\">чтобы архитектура старела со спокойным достоинством.",
        valuesEyebrow: "МОИ ЦЕННОСТИ",
        values: [
          {
            lead: "Свет прежде декора.",
            body: "Ещё до первой линии стены я изучаю, как солнце и тени движутся по пространству — позволяя дневному свету определять откосы, пороги и тихие зоны отдыха."
          },
          {
            lead: "Честные материалы.",
            body: "Шлифованный травертин, известковая штукатурка ручной работы, копчёный дуб и нелакированная латунь благородно стареют, обретая тепло и патину."
          },
          {
            lead: "Авторская столярка и масштаб.",
            body: "Каждый теневой шов, каменный плинтус и деревянная балка вычерчиваются в масштабе 1:1, чтобы архитектура и мебель говорили на одном языке."
          },
          {
            lead: "Личное сопровождение стройки.",
            body: "Выдающиеся интерьеры сохраняют замысел в процессе реализации. Я работаю с архитекторами, каменщиками и столярами от демонтажа до финальной расстановки искусства."
          }
        ],
        galleryAria: "Студийная практика",
        galleryHeadline: "Рассказчица пространств. <br>Хранительница тишины.",
        galleryAlts: [
          "Колоннада средиземноморской известняковой виллы в Монтесито с арочными пролётами и терракотой",
          "Японская чайная комната с татами и экранами сёдзи, выходящими в сад клёнов в Киото",
          "Современный фермерский дом в долине Охай с побелённым фасадом и чёрной цинковой кровлей",
          "Отреставрированный кирпично-известняковый дом 1920-х годов с арочными окнами и плющом",
          "Бетонная резиденция на скалах Биг-Сура над вечерним океанским туманом",
          "Дом модернизма середины века с открытыми балками над каньонами Сильвер-Лейк",
          "Отреставрированная гостиная 1926 года со свинцовыми витражами, известняковым камином и дубовым паркетом"
        ],
        stripAria: "Фрагменты материалов и ремесла",
        newsStrip: [
          {
            title: "Архитектурный чертёж: планы, разрезы и проработка конструктивной оболочки",
            alt: "Чертёжный стол с планами от руки, разрезами зданий и образцами природного камня"
          },
          {
            title: "Столярка и теневые швы: подгонка рифлёного белого дуба с точностью до четверти миллиметра",
            alt: "Крупный план рифлёного белого дуба, стыкующегося с травертином через скрытый латунный шов"
          },
          {
            title: "Реставрация исторических сводов: настройка света 2200K на известковых стенах",
            alt: "Сводчатый зал в известковой штукатурке с тёплыми латунными бра над мраморными столами"
          }
        ],
        cellsTitle: "Как голая коробка превращается <br class=\"d\">в живую архитектуру",
        timelineAria: "Этапы архитектурного процесса",
        timeline: [
          {
            label: "Этап 01",
            heading: "Обмеры и основа здания",
            body: "Каждый проект начинается с лазерного сканирования, расчистки наслоений и наблюдения за солнцем — мы выделяем самую спокойную несущую структуру до новых перегородок.",
            alt: "Чертёжный стол с развёрнутыми планами этажей, разрезами и латунной масштабной линейкой"
          },
          {
            label: "Этап 02",
            heading: "Логика движения и пороги",
            body: "Мы выстраиваем оси обзора от входной веранды до сада так, чтобы маршруты читались интуитивно — открывая спокойные виды и убирая служебные зоны из поля зрения.",
            alt: "Японская веранда энгава из кипариса хиноки, открытая к саду мха в Киото"
          },
          {
            label: "Этап 03",
            heading: "Дневной свет и колоннады",
            body: "Проверка глубоких оконных откосов, арочных колоннад и мягкого вечернего света гарантирует, что комнаты одинаково собраны и в полдень, и в полночь.",
            alt: "Средиземноморская колоннада из известняка, отбрасывающая мягкие тени на терракоту"
          },
          {
            label: "Этап 04",
            heading: "Палитра камня и штукатурок",
            body: "Блоки римского травертина, бельгийского сланца, необработанный лён и минеральные выкрасы собираются при реальном свете объекта до заказа первого слэба.",
            alt: "Рабочий стол с блоками травертина, выкрасами штукатурки, латунными ручками и льном"
          },
          {
            label: "Этап 05",
            heading: "Авторская столярка и ремесло",
            body: "Кухонные монолиты, встроенные книжные ниши и бронзовая фурнитура прорабатываются до 2-миллиметрового теневого зазора вместе с мастерами-столярами и каменщиками.",
            alt: "Деталь рифлёных фасадов из белого дуба рядом с пористым шлифованным травертином"
          },
          {
            label: "Этап 06",
            heading: "Архитектура и сдача проекта",
            body: "Финальный слой соединяет винтажную мебель, тканый текстиль и авторскую фурнитуру с открытыми балками и камнем — готово к жизни с первого дня.",
            alt: "Готовая гостиная фермерского дома с открытыми фермами, островом из мыльного камня и стальными дверями"
          }
        ],
        bentoAria: "Избранные проекты архитектуры интерьеров",
        bento: [
          {
            eyebrow: "Современный фермерский дом",
            headline: "Стропильные фермы и мыльный камень: <br class=\"d\">возрождение классического дома <br class=\"d\">в долине Охай",
            dek: "Восстановленные балки из дугласовой пихты перекрывают кирпичный очаг в известковой побелке и кухню, открытую к холмам долины.",
            alt: "Сводчатая гостиная фермерского дома с открытыми балками, островом и арочными стальными дверями"
          },
          {
            eyebrow: "Японская деревянная архитектура",
            headline: "Веранды энгава из хиноки <br class=\"d\">и сад мха в отреставрированной <br class=\"d\">киотской матия",
            dek: "Раздвижные экраны сёдзи и тёплая кипарисовая столярка объединяют зал прослушивания с омытыми дождём садовыми камнями.",
            alt: "Традиционная японская веранда из хиноки с видом на сад мха и клёнов в Киото"
          },
          {
            eyebrow: "Реставрация исторического дома",
            headline: "Свинцовые витражи и дубовый паркет: <br class=\"d\">сохранение библиотеки 1926 года <br class=\"d\">в Пасадене",
            dek: "Подлинные гипсовые карнизы и паркет «ёлочка» встречаются с новыми арочными стальными окнами с видом на увитые плющом стены.",
            alt: "Отреставрированная библиотека 1926 года с ореховыми шкафами, латунной лестницей и арочными окнами"
          },
          {
            eyebrow: "Модернизм середины века",
            headline: "Консольные балки из секвойи: <br class=\"d\">дом 1964 года на склоне, <br class=\"d\">открытый закатному каньону",
            dek: "Наливные полы терраццо, угловое остекление и камин из речного камня возвращают чистоту стоечно-балочной системы над Сильвер-Лейк.",
            alt: "Стеклянная гостиная модернизма с потолком из секвойи и закатным видом на каньон"
          },
          {
            eyebrow: "Прибрежный бетон",
            headline: "Дощатый бетон и туман: <br class=\"d\">дом на утёсе над побережьем <br class=\"d\">Биг-Сура",
            dek: "Тёплые кипарисовые свесы и монолитный бетон защищают бронзовые витражи, парящие прямо над прибоем Тихого океана.",
            alt: "Консольная бетонная резиденция на скалистых утёсах Биг-Сура в сумерках"
          }
        ],
        cultureHeading: "Тихие пространства долговечны. Каждый камень, стык и тень сложены так, чтобы красиво стареть.",
        cultureAria: "Архив материалов и скульптурных объектов",
        cultureAlts: [
          "Фасад киотской матия из обожжённого кедра якисуги с деревянными решётками",
          "Прихожая фермерского дома с кирпичной «ёлочкой» и дубовой лестницей",
          "Исторический кирпичный дом 1926 года с арочными стальными дверями и плющом",
          "Входной двор модернизма с узорчатыми бетонными блоками и деревянными свесами",
          "Арочная известняковая колоннада средиземноморской виллы над оливковыми рощами",
          "Ореховая библиотека 1920-х годов с арочными стальными окнами и дубовым паркетом",
          "Скульптурная винтовая лестница в известковой штукатурке под диагональным светом"
        ],
        selectedLabel: "ИЗБРАННЫЕ РАБОТЫ",
        selectedStatement: "Каждый заказ начинается с характера самого места — <br class=\"d\">мы соединяем местный камень, авторскую столярку и мягкий свет, <br class=\"d\">чтобы создать пространства неизменного спокойствия.",
        previewPill: "Смотреть",
        portfolioAria: "Избранные проекты архитектуры интерьеров",
        portfolio: [
          {
            slug: "casa-miramar",
            name: "Casa Miramar",
            tag: "Средиземноморская вилла · Монтесито",
            typology: "СРЕДИЗЕМНОМОРСКАЯ ВИЛЛА",
            location: "МОНТЕСИТО",
            year: "2025",
            note: "",
            sub: "Арочный известняковый павильон с утопленным очагом, дубовыми балками и терракотовыми лоджиями."
          },
          {
            slug: "kissa-mori",
            name: "Kissa Mori",
            tag: "Японская архитектура · Киото",
            typology: "ЯПОНСКОЕ ДЕРЕВО",
            location: "КИОТО",
            year: "2025",
            note: "",
            sub: "Зал прослушивания из обожжённого кедра якисуги с верандой хиноки и экранами сёдзи к саду мха."
          },
          {
            slug: "ojai-farmhouse",
            name: "Ojai Farmhouse",
            tag: "Фермерский дом · Долина Охай",
            typology: "ФЕРМЕРСКИЙ ДОМ",
            location: "ДОЛИНА ОХАЙ",
            year: "2025",
            note: "Публикация в «Architectural <br>Digest ’25»",
            sub: "Усадьба из побелённой доски с восстановленными фермами пихты, островом из мыльного камня и дверями к лугу."
          },
          {
            slug: "ventura-ridge",
            name: "Ventura Ridge",
            tag: "Модернизм · Лос-Анджелес",
            typology: "МОДЕРНИЗМ 1960-Х",
            location: "СИЛЬВЕР-ЛЕЙК",
            year: "2024",
            note: "",
            sub: "Отреставрированный дом 1964 года на склоне со свесами из секвойи, двором с блоками и ореховой столяркой."
          },
          {
            slug: "bixby-bluff",
            name: "Bixby Bluff",
            tag: "Бетон на скалах · Биг-Сур",
            typology: "ПРИБРЕЖНЫЙ БЕТОН",
            location: "БИГ-СУР",
            year: "2024",
            note: "",
            sub: "Прибрежная резиденция из дощатого бетона с ванной из песочного таделакта и чашей из базальта."
          },
          {
            slug: "vespera-salon",
            name: "Vespera Salon",
            tag: "Историческое палаццо · Милан",
            typology: "ИСТОРИЧЕСКАЯ КЛАДКА",
            location: "МИЛАН",
            year: "2024",
            note: "",
            sub: "Сводчатый обеденный салон XIX века в известковой побелке со столами из мрамора Rosso Levanto и латунными бра."
          },
          {
            slug: "hancock-manor",
            name: "Hancock Manor",
            tag: "Особняк 1926 года · Пасадена",
            typology: "РЕСТАВРАЦИЯ",
            location: "ПАСАДЕНА",
            year: "2023",
            note: "",
            sub: "Полная реставрация кирпичного дома 1926 года со свинцовыми витражами, ореховой библиотекой и паркетом."
          }
        ]
      }
    },

    work: {
      uz: {
        title: "Amalga oshirilgan ishlar <br>va monografiyalar",
        intro: "Yettita to‘liq me’moriy monografiya va studiyamizning joriy loyihalar jurnali — sohil villalari, yapon yog‘och maskanlari, tarixiy restavratsiyalar va gumbazli restoranlargacha.",
        filterAria: "Loyihalarni yo‘nalish bo‘yicha saralash",
        viewAria: "Ko‘rinish rejimini almashtirish",
        views: { grid: "To‘r", editorial: "Nashr", index: "Ro‘yxat" },
        categories: {
          All: "Barchasi",
          Residential: "Turar joy",
          Hospitality: "Mehmonxona",
          Heritage: "Tarixiy meros"
        },
        readMonograph: "Monografiyani o‘qish",
        previewAria: "Loyiha ko‘rinishi",
        stageAria: "Tanlangan monografiyalar",
        archiveHeading: "Jarayondagi ishlar va arxiv",
        archiveNote: "Hozirda me’moriy hujjatlashtirish, karerdan tosh tanlash yoki maydon nazorati bosqichida bo‘lgan xususiy qarorgohlar va jamoat makonlari.",
        archive: [
          ["Malibu Cove Pavilion", "Sohil bo‘yi ohaktosh qarorgohi", "Malibu, AQSh"],
          ["Casa Solis Tea House", "Paxsali devor va kedr hovlisi", "Santa-Ynes, AQSh"],
          ["Atelier Brera Listening Room", "Akustik suvoq va yong‘oq yog‘ochi", "Milan, Italiya"],
          ["Carmel Cypress Compound", "Qolipli beton mehmonlar qanoti", "Karmel, AQSh"],
          ["Silver Lake Ceramic Gallery", "Monolit ohaklangan ko‘rgazma zali", "Los-Anjeles, AQSh"]
        ],
        nextLabel: "Har bir xona ortidagi tosh, ohakli suvoq va yog‘och palitrasini ko‘ring.",
        nextMaterials: "Materiallar kutubxonasi",
        nextStart: "Loyiha boshlash",
        commissions: [
          {
            num: "01", slug: "casa-miramar", name: "Casa Miramar", category: "Residential",
            typology: "O‘rta yer dengizi villasi", location: "Montechito, AQSh", year: "2025", area: "595 m²", badge: "",
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_mediterranean_colonnade_villa_1794886923229.jpg",
            materials: ["Rim travertini", "Ohakli suvoq", "Oq eman"],
            dek: "Pastga tushirilgan kamin, oq eman to‘sinlari va terrakota hovli ayvonlariga tayanuvchi ravoqli ohaktosh villa pavilyoni."
          },
          {
            num: "02", slug: "kissa-mori", name: "Kissa Mori", category: "Hospitality",
            typology: "Yapon yog‘och maskani", location: "Kioto, Yaponiya", year: "2025", area: "200 m²", badge: "",
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_japan_engawa_veranda_1794886915993.jpg",
            materials: ["Hinoki kiparisi", "Yakisugi kedri", "Vashi shoji"],
            dek: "Kioto mox hovlisiga qaragan hinoki ayvoni va shoji pardalari bilan uyg‘unlashgan kuygan yakisugi kedr tinglash maskani."
          },
          {
            num: "03", slug: "ojai-farmhouse", name: "Ojai Farmhouse", category: "Residential",
            typology: "Zamonaviy fermer uyi", location: "Oxay vodiysi, AQSh", year: "2025", area: "450 m²", badge: "AD ’25 nashrida",
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_farmhouse_greatroom_kitchen_1794886919197.jpg",
            materials: ["Duglas archasi", "Silliqlangan sovuntosh", "Ohaklangan g‘isht"],
            dek: "Qayta ishlangan Duglas archa fermalari, sovuntosh orol va o‘tloq eshiklariga ega zamonaviy fermer uyi majmuasi."
          },
          {
            num: "04", slug: "ventura-ridge", name: "Ventura Ridge", category: "Heritage",
            typology: "O‘rta asr modernizmi", location: "Silver Lake, AQSh", year: "2024", area: "297 m²", badge: "",
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_midcentury_postbeam_canyon_1794886922350.jpg",
            materials: ["Sekvoyya shiftlari", "Quyma terazzo", "Amerika yong‘og‘i"],
            dek: "Sekvoyya shiftlari, naqshli beton hovli va yong‘oq shkaflar bilan tiklangan 1964-yil qiyalik uyi."
          },
          {
            num: "05", slug: "bixby-bluff", name: "Bixby Bluff", category: "Residential",
            typology: "Qoyadagi beton", location: "Big Sur, AQSh", year: "2024", area: "362 m²", badge: "",
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_bigsur_concrete_cantilever_1794886924389.jpg",
            materials: ["Qolipli beton", "Qumli tadelakt", "O‘yilgan bazalt"],
            dek: "Qumli tadelakt hammom, o‘yilgan bazalt vanna va okean ufqi oynalariga ega beton qoya qarorgohi."
          },
          {
            num: "06", slug: "vespera-salon", name: "Vespera Salon", category: "Hospitality",
            typology: "Tarixiy gumbazli saroy", location: "Milan, Italiya", year: "2024", area: "260 m²", badge: "",
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/interior_milanese_bistro_1794886427399.jpg",
            materials: ["Rosso Levanto marmari", "Ohakli bo‘yoq", "Zarblangan latun"],
            dek: "Rosso Levanto marmar stollari va zarblangan latun chiroqlarga ega XIX asr gumbazli ohaklangan ovqatlanish saloni."
          },
          {
            num: "07", slug: "hancock-manor", name: "Hancock Manor", category: "Heritage",
            typology: "1926-yil tarixiy restavratsiya", location: "Pasadena, AQSh", year: "2023", area: "520 m²", badge: "",
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_vintage_living_restoration_1794886919754.jpg",
            materials: ["Eman parket", "Ravoqli po‘lat deraza", "O‘yilgan ohaktosh"],
            dek: "Yong‘oq kutubxonasi va eman parketi bilan chirmoviqli g‘isht hamda qo‘rg‘oshinli derazali 1926-yil uyining to‘liq restavratsiyasi."
          }
        ]
      },
      ru: {
        title: "Реализованные работы <br>и монографии",
        intro: "Семь полных архитектурных монографий и рабочий реестр студии — от прибрежных вилл и японских деревянных павильонов до исторических реставраций и сводчатых салонов.",
        filterAria: "Фильтр проектов по направлению",
        viewAria: "Переключить вид",
        views: { grid: "Сетка", editorial: "Журнал", index: "Индекс" },
        categories: {
          All: "Все",
          Residential: "Жилые",
          Hospitality: "Гостеприимство",
          Heritage: "Наследие"
        },
        readMonograph: "Читать монографию",
        previewAria: "Предпросмотр проекта",
        stageAria: "Избранные монографии",
        archiveHeading: "В работе и архив",
        archiveNote: "Частные резиденции и пространства гостеприимства на стадии рабочей документации, отбора камня в карьерах или авторского надзора.",
        archive: [
          ["Malibu Cove Pavilion", "Прибрежная резиденция из известняка", "Малибу, США"],
          ["Casa Solis Tea House", "Утрамбованная земля и кедровый двор", "Санта-Инез, США"],
          ["Atelier Brera Listening Room", "Акустическая штукатурка и орех", "Милан, Италия"],
          ["Carmel Cypress Compound", "Гостевой корпус из дощатого бетона", "Кармел, США"],
          ["Silver Lake Ceramic Gallery", "Выставочный зал в известковой побелке", "Лос-Анджелес, США"]
        ],
        nextLabel: "Изучите палитру камня, известковой штукатурки и дерева за каждым интерьером.",
        nextMaterials: "Библиотека материалов",
        nextStart: "Начать проект",
        commissions: [
          {
            num: "01", slug: "casa-miramar", name: "Casa Miramar", category: "Residential",
            typology: "Средиземноморская вилла", location: "Монтесито, США", year: "2025", area: "595 м²", badge: "",
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_mediterranean_colonnade_villa_1794886923229.jpg",
            materials: ["Римский травертин", "Известковая штукатурка", "Белый дуб"],
            dek: "Арочный известняковый павильон с утопленным очагом, дубовыми балками и терракотовыми лоджиями."
          },
          {
            num: "02", slug: "kissa-mori", name: "Kissa Mori", category: "Hospitality",
            typology: "Японский деревянный павильон", location: "Киото, Япония", year: "2025", area: "200 м²", badge: "",
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_japan_engawa_veranda_1794886915993.jpg",
            materials: ["Кипарис хиноки", "Кедр якисуги", "Бумага васи"],
            dek: "Зал прослушивания из обожжённого кедра якисуги с верандой хиноки и экранами сёдзи к саду мха."
          },
          {
            num: "03", slug: "ojai-farmhouse", name: "Ojai Farmhouse", category: "Residential",
            typology: "Современный фермерский дом", location: "Долина Охай, США", year: "2025", area: "450 м²", badge: "AD ’25",
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_farmhouse_greatroom_kitchen_1794886919197.jpg",
            materials: ["Дугласова пихта", "Мыльный камень", "Белёный кирпич"],
            dek: "Усадьба из побелённой доски с восстановленными фермами пихты, островом из мыльного камня и дверями к лугу."
          },
          {
            num: "04", slug: "ventura-ridge", name: "Ventura Ridge", category: "Heritage",
            typology: "Модернизм середины века", location: "Сильвер-Лейк, США", year: "2024", area: "297 м²", badge: "",
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_midcentury_postbeam_canyon_1794886922350.jpg",
            materials: ["Секвойя", "Терраццо", "Американский орех"],
            dek: "Отреставрированный дом 1964 года на склоне со свесами из секвойи, двором с блоками и ореховой столяркой."
          },
          {
            num: "05", slug: "bixby-bluff", name: "Bixby Bluff", category: "Residential",
            typology: "Бетон на скалах", location: "Биг-Сур, США", year: "2024", area: "362 м²", badge: "",
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_bigsur_concrete_cantilever_1794886924389.jpg",
            materials: ["Дощатый бетон", "Песочный таделакт", "Резной базальт"],
            dek: "Прибрежная резиденция из дощатого бетона с ванной из песочного таделакта и чашей из базальта."
          },
          {
            num: "06", slug: "vespera-salon", name: "Vespera Salon", category: "Hospitality",
            typology: "Историческое палаццо", location: "Милан, Италия", year: "2024", area: "260 м²", badge: "",
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/interior_milanese_bistro_1794886427399.jpg",
            materials: ["Мрамор Rosso Levanto", "Известковая побелка", "Кованая латунь"],
            dek: "Сводчатый обеденный салон XIX века в известковой побелке со столами из мрамора Rosso Levanto и латунными бра."
          },
          {
            num: "07", slug: "hancock-manor", name: "Hancock Manor", category: "Heritage",
            typology: "Реставрация дома 1926 года", location: "Пасадена, США", year: "2023", area: "520 м²", badge: "",
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_vintage_living_restoration_1794886919754.jpg",
            materials: ["Дубовая ёлочка", "Стальные переплёты", "Резной известняк"],
            dek: "Полная реставрация кирпичного дома 1926 года со свинцовыми витражами, ореховой библиотекой и паркетом."
          }
        ]
      }
    },

    materials: {
      uz: {
        title: "Pardoz namunalari <br>va patina",
        intro: "Biz tirik sirtlarni tanlaymiz — qo‘lda surtilgan mineral ohak, g‘ovakli Rim travertini, pechda quritilgan oq eman va laksiz latun o‘nlab yillar davomida yorug‘lik va qo‘l tafti bilan yanada mayinlashadi.",
        samplesHeading: "Pardoz namunalari",
        specimenAria: "Tanlangan material namunasi",
        craftAria: "Material tadqiqotlari",
        labels: {
          origin: "Kelib chiqishi",
          finish: "Sirt ishlovi",
          lead: "Yetkazib berish muddati",
          sampleBox: "Namuna qutisi",
          sampleAvail: "So‘rov bo‘yicha mavjud",
          specifiedIn: "Qo‘llanilgan loyihalar"
        },
        craftCats: { All: "Barchasi", Stone: "Tosh", Plaster: "Suvoq", Timber: "Yog‘och", Joinery: "Duradgorlik" },
        families: [
          {
            name: "Ohakli va loy suvoqlar",
            meta: "Qo‘lda surtilgan mineral pardozlar · 4–6 hafta",
            items: [
              { id: "plaster-chalk", name: "Iliq bo‘r", code: "LP-01", swatch: "linear-gradient(150deg, #EFECE4, #DFD9CC)", origin: "Vichensa, Italiya", finish: "Mat so‘ndirilgan ohak", lead: "4 hafta", notes: "Tushdan keyingi quyoshni ko‘zni qamashtirmasdan tarqatuvchi uch qatlamli ohakli qoplama.", projects: [{ name: "Casa Miramar", slug: "casa-miramar" }, { name: "Vespera Salon", slug: "vespera-salon" }] },
              { id: "plaster-sand", name: "Qumli tadelakt", code: "LP-02", swatch: "linear-gradient(155deg, #D8C7AE, #BFA98C)", origin: "Marokash", finish: "Daryo toshi bilan silliqlangan", lead: "6 hafta", notes: "Monolit nam xonalar, chuqur vannalar va sohil hammomlari uchun suv o‘tkazmaydigan zaytun-sovunli suvoq.", projects: [{ name: "Bixby Bluff", slug: "bixby-bluff" }] },
              { id: "plaster-ochre", name: "Xom oxra loy", code: "LP-03", swatch: "linear-gradient(150deg, #C7A67B, #A88459)", origin: "Oxay, Kaliforniya", finish: "Donador tuproq qatlami", lead: "3 hafta", notes: "Mehmonxonalarda sokin akustik muhit yaratish uchun mahalliy somon va kvarts qumi qo‘shilgan loy suvoq.", projects: [{ name: "Ojai Farmhouse", slug: "ojai-farmhouse" }] },
              { id: "plaster-ash", name: "Kulrang gil", code: "LP-04", swatch: "linear-gradient(150deg, #ABA89F, #8D8A81)", origin: "Kioto, Yaponiya", finish: "Shikkui mineral qoplama", lead: "5 hafta", notes: "Kedr va hinoki bilan birga xona namligini tartibga soluvchi nafas oluvchi yapon ohak suvoqi.", projects: [{ name: "Kissa Mori", slug: "kissa-mori" }] }
            ]
          },
          {
            name: "Silliqlangan tosh va toshkorlik",
            meta: "Karerdan tanlangan plitalar · 8–12 hafta",
            items: [
              { id: "stone-travertine", name: "Rim travertini", code: "ST-01", swatch: "linear-gradient(145deg, #DFD6C7, #C4B7A3 55%, #D2C7B5)", origin: "Tivoli, Italiya", finish: "Ochiq g‘ovakli", lead: "10 hafta", notes: "Kamin va kolonnada o‘tishlarida tabiiy geologik naqshni saqlab qolish uchun to‘ldirilmagan fil suyagi travertini.", projects: [{ name: "Casa Miramar", slug: "casa-miramar" }] },
              { id: "stone-soapstone", name: "Silliqlangan sovuntosh", code: "ST-02", swatch: "linear-gradient(150deg, #4B5050, #2F3334)", origin: "Minas-Jerays, Braziliya", finish: "Mineral moy bilan ishlov", lead: "8 hafta", notes: "Oshxona orollari atrofida kulrangdan ko‘mir tusli patinagacha chuqurlashuvchi zich steatit plitalar.", projects: [{ name: "Ojai Farmhouse", slug: "ojai-farmhouse" }] },
              { id: "stone-rosso", name: "Rosso Levanto", code: "ST-03", swatch: "linear-gradient(150deg, #5C282B, #361518)", origin: "Liguriya, Italiya", finish: "Satin charmli silliqlash", lead: "12 hafta", notes: "Restoran bar ustunlari va ovqatlanish stollari uchun oq kaltsit tomirli to‘q qizil marmar.", projects: [{ name: "Vespera Salon", slug: "vespera-salon" }] },
              { id: "stone-basalt", name: "O‘yilgan bazalt", code: "ST-04", swatch: "linear-gradient(150deg, #3A3A38, #1F1F1E)", origin: "Markaziy sohil, AQSh", finish: "Zarblangan va silliqlangan", lead: "10 hafta", notes: "Muallaq zinapoyalar, vannalar va tuman-chidamli tashqi plitalar uchun yaxlit bloklardan kesilgan vulqon toshi.", projects: [{ name: "Bixby Bluff", slug: "bixby-bluff" }] }
            ]
          },
          {
            name: "Quritilgan yog‘och",
            meta: "FSC sertifikatli me’moriy yog‘och · 6–8 hafta",
            items: [
              { id: "wood-oak", name: "O‘yilgan oq eman", code: "WD-01", swatch: "linear-gradient(90deg, #C7B293 0%, #B39B7A 25%, #C7B293 50%, #A9906F 75%, #C7B293 100%)", origin: "Oregon, AQSh", finish: "Sovun va mum", lead: "6 hafta", notes: "Yashirin oshxona va garderob eshiklari uchun 2 mm soya choki bilan tayyorlangan chorak-kesimli oq eman.", projects: [{ name: "Casa Miramar", slug: "casa-miramar" }, { name: "Hancock Manor", slug: "hancock-manor" }] },
              { id: "wood-hinoki", name: "Hinoki kiparisi", code: "WD-02", swatch: "linear-gradient(150deg, #E2CFAF, #C9B28B)", origin: "Yosino, Yaponiya", finish: "Qo‘lda randalangan", lead: "8 hafta", notes: "Sintetik laksiz namlikni qaytaruvchi xushbo‘y tekis tolali yapon kiparisi.", projects: [{ name: "Kissa Mori", slug: "kissa-mori" }] },
              { id: "wood-yakisugi", name: "Yakisugi kedri", code: "WD-03", swatch: "linear-gradient(155deg, #272422, #121110)", origin: "Kioto, Yaponiya", finish: "Chuqur kuydirilgan va cho‘tkalangan", lead: "7 hafta", notes: "Olov va ob-havoga tabiiy chidamlilik beruvchi kuydirilgan yapon kedri.", projects: [{ name: "Kissa Mori", slug: "kissa-mori" }] },
              { id: "wood-walnut", name: "Dudlangan yong‘oq", code: "WD-04", swatch: "linear-gradient(150deg, #5F4534, #3D2B1F)", origin: "Shimoliy Kaliforniya", finish: "Qo‘lda surtilgan tung moyi", lead: "6 hafta", notes: "Tarixiy kutubxona javonlari va o‘rta asr komodlari uchun tanlangan boy shokolad tusli yong‘oq.", projects: [{ name: "Ventura Ridge", slug: "ventura-ridge" }, { name: "Hancock Manor", slug: "hancock-manor" }] }
            ]
          },
          {
            name: "Tirik metallar va furnitura",
            meta: "Laksiz me’moriy furnitura · 4–6 hafta",
            items: [
              { id: "metal-brass", name: "Laksiz latun", code: "MT-01", swatch: "linear-gradient(150deg, #C9B06B, #9A7F3C)", origin: "Los-Anjeles quyuvxonasi", finish: "Satin cho‘tkalangan", lead: "4 hafta", notes: "Qo‘l tegadigan har joyda tabiiy ilib boruvchi quyma latun dastalar va soya choklari.", projects: [{ name: "Hancock Manor", slug: "hancock-manor" }, { name: "Vespera Salon", slug: "vespera-salon" }] },
              { id: "metal-bronze", name: "Moylangan bronza", code: "MT-02", swatch: "linear-gradient(150deg, #53463A, #2E2620)", origin: "Santa-Barbara, AQSh", finish: "Tirik to‘q patina", lead: "5 hafta", notes: "Sohil bo‘yi deraza romlari va yashirin aylanma eshik furniturasi uchun qoraytirilgan me’moriy bronza.", projects: [{ name: "Bixby Bluff", slug: "bixby-bluff" }] },
              { id: "metal-steel", name: "Qoraytirilgan po‘lat", code: "MT-03", swatch: "linear-gradient(150deg, #2B2D2F, #141516)", origin: "Pasadena, AQSh", finish: "Asalari mumi bilan yopilgan", lead: "4 hafta", notes: "Ravoqli tarixiy derazalar, kamin hoshiyalari va zinapoya to‘sinlari uchun issiq prokat po‘lat.", projects: [{ name: "Ojai Farmhouse", slug: "ojai-farmhouse" }, { name: "Hancock Manor", slug: "hancock-manor" }] },
              { id: "metal-pewter", name: "Quyma qalay qotishmasi", code: "MT-04", swatch: "linear-gradient(150deg, #9B9D9A, #737673)", origin: "Milan, Italiya", finish: "Mat qayta ishlangan", lead: "6 hafta", notes: "Maxsus vannaxona jo‘mraklari, bra asoslari va taktil dastalar uchun yumshoq kumush-kulrang metall.", projects: [{ name: "Ventura Ridge", slug: "ventura-ridge" }] }
            ]
          }
        ],
        craftStudies: [
          { cat: "Joinery", title: "Chorak-millimetrli duradgorlik", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/interior_joinery_detail_1794886429514.jpg", desc: "Yashirin laksiz latun chiziq bilan travertinga tutashuvchi o‘yilgan oq eman eshiklari." },
          { cat: "Stone", title: "Studiya materiallar doskasi", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/interior_material_flatlay_1794886428076.jpg", desc: "Maydon yorug‘ligida sinalgan karer bloklari, qo‘lda bo‘yalgan ohakli suvoq va Belgiya zig‘iri." },
          { cat: "Plaster", title: "Monolit zinapoya yorug‘ligi", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/interior_staircase_shadow_1794886429078.jpg", desc: "Tushki soyalarni tutish uchun egri spiral zinapoya bo‘ylab surtilgan yaxlit ohakli suvoq." },
          { cat: "Timber", title: "Kioto yakisugi fasadi", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_kyoto_yakisugi_facade_1794886918250.jpg", desc: "Qo‘lda randalangan hinoki panjarasi va ho‘l slanets bilan juftlangan kuydirilgan kedr." },
          { cat: "Stone", title: "Travertin geometriyasi", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/about_material_samples_1794885045781.jpg", desc: "Nisbat, tomir va chekka ishlovini sinash uchun quruq terilgan Rim travertini bloklari." },
          { cat: "Plaster", title: "Big Sur tadelakt hammomi", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/interior_bigsur_bath_1794886426290.jpg", desc: "Tinch okeani ustidagi o‘yilgan bazalt vannani o‘rab turgan qumli tadelakt devorlar." },
          { cat: "Joinery", title: "Tarixiy yong‘oq kutubxonasi", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_vintage_library_casement_1794886920829.jpg", desc: "Latun narvon va ravoqli po‘lat derazali poldan-shiftgacha dudlangan yong‘oq javonlari." },
          { cat: "Timber", title: "Shoji choy maskani", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_japan_shoji_tearoom_1794886916924.jpg", desc: "Kioto zaranglariga qaragan kiparis romlarda tut qog‘ozidan yasalgan shoji pardalari." }
        ]
      },
      ru: {
        title: "Образцы отделок <br>и патина",
        intro: "Мы выбираем живые поверхности — минеральную известь ручной работы, пористый римский травертин, камерный белый дуб и нелакированную латунь, которые смягчаются под светом и прикосновениями.",
        samplesHeading: "Образцы отделок",
        specimenAria: "Выбранный образец материала",
        craftAria: "Исследования материалов",
        labels: {
          origin: "Происхождение",
          finish: "Обработка поверхности",
          lead: "Срок поставки",
          sampleBox: "Коробка образцов",
          sampleAvail: "По запросу",
          specifiedIn: "Применено в проектах"
        },
        craftCats: { All: "Все", Stone: "Камень", Plaster: "Штукатурка", Timber: "Дерево", Joinery: "Столярка" },
        families: [
          {
            name: "Известковые и глиняные штукатурки",
            meta: "Минеральные отделки ручного нанесения · 4–6 недель",
            items: [
              { id: "plaster-chalk", name: "Тёплый мел", code: "LP-01", swatch: "linear-gradient(150deg, #EFECE4, #DFD9CC)", origin: "Виченца, Италия", finish: "Матовая гашёная известь", lead: "4 недели", notes: "Трёхслойная известковая побелка, мягко рассеивающая дневной свет без бликов.", projects: [{ name: "Casa Miramar", slug: "casa-miramar" }, { name: "Vespera Salon", slug: "vespera-salon" }] },
              { id: "plaster-sand", name: "Песочный таделакт", code: "LP-02", swatch: "linear-gradient(155deg, #D8C7AE, #BFA98C)", origin: "Марракеш, Марокко", finish: "Затёрт речным камнем", lead: "6 недель", notes: "Влагостойкая штукатурка на оливковом мыле для монолитных ванных комнат и прибрежных бань.", projects: [{ name: "Bixby Bluff", slug: "bixby-bluff" }] },
              { id: "plaster-ochre", name: "Сырая охра", code: "LP-03", swatch: "linear-gradient(150deg, #C7A67B, #A88459)", origin: "Охай, Калифорния", finish: "Фактурная глина", lead: "3 недели", notes: "Необожжённая глиняная штукатурка с соломой и кварцевым песком для мягкого акустического комфорта.", projects: [{ name: "Ojai Farmhouse", slug: "ojai-farmhouse" }] },
              { id: "plaster-ash", name: "Илистый пепел", code: "LP-04", swatch: "linear-gradient(150deg, #ABA89F, #8D8A81)", origin: "Киото, Япония", finish: "Минеральный слой сиккуй", lead: "5 недель", notes: "Дышащая японская известковая штукатурка, регулирующая влажность рядом с кедром и хиноки.", projects: [{ name: "Kissa Mori", slug: "kissa-mori" }] }
            ]
          },
          {
            name: "Шлифованный камень и кладка",
            meta: "Слэбы с отбором в карьере · 8–12 недель",
            items: [
              { id: "stone-travertine", name: "Римский травертин", code: "ST-01", swatch: "linear-gradient(145deg, #DFD6C7, #C4B7A3 55%, #D2C7B5)", origin: "Тиволи, Италия", finish: "Открытые поры", lead: "10 недель", notes: "Светлый травертин продольного распила с открытыми природными кавернами для каминов и порогов.", projects: [{ name: "Casa Miramar", slug: "casa-miramar" }] },
              { id: "stone-soapstone", name: "Шлифованный стеатит", code: "ST-02", swatch: "linear-gradient(150deg, #4B5050, #2F3334)", origin: "Минас-Жерайс, Бразилия", finish: "Пропитка минеральным маслом", lead: "8 недель", notes: "Плотные плиты, углубляющие оттенок от сланцево-серого до графитового на кухонных островах.", projects: [{ name: "Ojai Farmhouse", slug: "ojai-farmhouse" }] },
              { id: "stone-rosso", name: "Rosso Levanto", code: "ST-03", swatch: "linear-gradient(150deg, #5C282B, #361518)", origin: "Лигурия, Италия", finish: "Сатиновая полировка", lead: "12 недель", notes: "Глубокий бордовый мрамор с белыми прожилками кальцита для баров и обеденных столов.", projects: [{ name: "Vespera Salon", slug: "vespera-salon" }] },
              { id: "stone-basalt", name: "Резной базальт", code: "ST-04", swatch: "linear-gradient(150deg, #3A3A38, #1F1F1E)", origin: "Центральное побережье, США", finish: "Бучардирование и шлифовка", lead: "10 недель", notes: "Тёмный вулканический камень из цельных блоков для ступеней, купелей и уличного мощения.", projects: [{ name: "Bixby Bluff", slug: "bixby-bluff" }] }
            ]
          },
          {
            name: "Камерное дерево",
            meta: "Сертифицированная архитектурная столярка · 6–8 недель",
            items: [
              { id: "wood-oak", name: "Рифлёный белый дуб", code: "WD-01", swatch: "linear-gradient(90deg, #C7B293 0%, #B39B7A 25%, #C7B293 50%, #A9906F 75%, #C7B293 100%)", origin: "Орегон, США", finish: "Мыло и воск", lead: "6 недель", notes: "Радиальный белый дуб с теневыми зазорами 2 мм для скрытых фасадов кухонь и гардеробных.", projects: [{ name: "Casa Miramar", slug: "casa-miramar" }, { name: "Hancock Manor", slug: "hancock-manor" }] },
              { id: "wood-hinoki", name: "Кипарис хиноки", code: "WD-02", swatch: "linear-gradient(150deg, #E2CFAF, #C9B28B)", origin: "Ёсино, Япония", finish: "Ручное строгание без лака", lead: "8 недель", notes: "Ароматный прямослойный кипарис, отталкивающий влагу без синтетических покрытий.", projects: [{ name: "Kissa Mori", slug: "kissa-mori" }] },
              { id: "wood-yakisugi", name: "Кедр якисуги", code: "WD-03", swatch: "linear-gradient(155deg, #272422, #121110)", origin: "Киото, Япония", finish: "Глубокий обжиг и брашировка", lead: "7 недель", notes: "Обожжённый японский кедр с природной стойкостью к огню и непогоде.", projects: [{ name: "Kissa Mori", slug: "kissa-mori" }] },
              { id: "wood-walnut", name: "Копчёный орех", code: "WD-04", swatch: "linear-gradient(150deg, #5F4534, #3D2B1F)", origin: "Северная Калифорния", finish: "Тунговое масло", lead: "6 недель", notes: "Насыщенный орех для высоких библиотек, направляющих лестниц и комодов середины века.", projects: [{ name: "Ventura Ridge", slug: "ventura-ridge" }, { name: "Hancock Manor", slug: "hancock-manor" }] }
            ]
          },
          {
            name: "Живые металлы и фурнитура",
            meta: "Нелакированная архитектурная фурнитура · 4–6 недель",
            items: [
              { id: "metal-brass", name: "Нелакированная латунь", code: "MT-01", swatch: "linear-gradient(150deg, #C9B06B, #9A7F3C)", origin: "Литейная Лос-Анджелеса", finish: "Матовая ручная шлифовка", lead: "4 недели", notes: "Литые ручки, теневые вставки и лестницы, которые красиво темнеют от прикосновений.", projects: [{ name: "Hancock Manor", slug: "hancock-manor" }, { name: "Vespera Salon", slug: "vespera-salon" }] },
              { id: "metal-bronze", name: "Масляная бронза", code: "MT-02", swatch: "linear-gradient(150deg, #53463A, #2E2620)", origin: "Санта-Барбара, США", finish: "Живая тёмная патина", lead: "5 недель", notes: "Тёмная архитектурная бронза для морских витражных рам и поворотных дверей.", projects: [{ name: "Bixby Bluff", slug: "bixby-bluff" }] },
              { id: "metal-steel", name: "Воронёная сталь", code: "MT-03", swatch: "linear-gradient(150deg, #2B2D2F, #141516)", origin: "Пасадена, США", finish: "Пчелиный воск", lead: "4 недели", notes: "Горячекатаные профили для арочных окон, обрамлений каминов и косоуров лестниц.", projects: [{ name: "Ojai Farmhouse", slug: "ojai-farmhouse" }, { name: "Hancock Manor", slug: "hancock-manor" }] },
              { id: "metal-pewter", name: "Литой пьютер", code: "MT-04", swatch: "linear-gradient(150deg, #9B9D9A, #737673)", origin: "Милан, Италия", finish: "Матовая галтовка", lead: "6 недель", notes: "Мягкий серебристо-серый сплав для смесителей, накладок бра и тактильных ручек.", projects: [{ name: "Ventura Ridge", slug: "ventura-ridge" }] }
            ]
          }
        ],
        craftStudies: [
          { cat: "Joinery", title: "Столярка четверть-миллиметра", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/interior_joinery_detail_1794886429514.jpg", desc: "Рифлёные дубовые дверцы рядом с травертином и скрытыми латунными швами." },
          { cat: "Stone", title: "Раскладка материалов студии", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/interior_material_flatlay_1794886428076.jpg", desc: "Образцы камня, выкрасы штукатурки и бельгийский лён при естественном свете." },
          { cat: "Plaster", title: "Свет в монолитной лестнице", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/interior_staircase_shadow_1794886429078.jpg", desc: "Непрерывная известковая штукатурка по изгибу винтовой лестницы." },
          { cat: "Timber", title: "Фасад якисуги в Киото", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_kyoto_yakisugi_facade_1794886918250.jpg", desc: "Обожжённый кедр рядом с решётками из хиноки и влажным сланцем." },
          { cat: "Stone", title: "Геометрия травертина", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/about_material_samples_1794885045781.jpg", desc: "Незаполненные блоки римского травертина для проверки пропорций и кромок." },
          { cat: "Plaster", title: "Ванная таделакт в Биг-Суре", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/interior_bigsur_bath_1794886426290.jpg", desc: "Песочный таделакт вокруг резной базальтовой ванны над океаном." },
          { cat: "Joinery", title: "Историческая ореховая библиотека", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_vintage_library_casement_1794886920829.jpg", desc: "Высокие ореховые стеллажи с латунной лестницей и арочными окнами." },
          { cat: "Timber", title: "Чайный павильон сёдзи", src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_japan_shoji_tearoom_1794886916924.jpg", desc: "Экраны из бумаги васи в кипарисовых рамах с видом на клёны Киото." }
        ]
      }
    },

    practice: {
      uz: {
        thesis: "O‘n yildan ortiq vaqt davomida Atelier Alden bezakdan avval yorug‘likka tayanuvchi sokin turar joy, mehmonxona va galereya interyerlarini yaratib kelmoqda — konstruktiv me’morchilik, halol tosh va yog‘och hamda 1:1 mualliflik duradgorligini birlashtiramiz.",
        photoAlt: "Qo‘lda chizilgan rejalar, bino kesimlari va tosh namunalari qo‘yilgan me’morchilik stoli",
        photoCap: "Santa-Barbara studiyasi chizma stoli — kesimlar, duradgorlik detallari va travertin namunalari.",
        capabilities: [
          { title: "Fazo me’morchiligi", body: "Eskiz rejadan tortib ruxsatnoma hujjatlarigacha ichki qobiqni qayta tashkil etish, o‘tishlar xoreografiyasi, zinapoya geometriyasi va deraza yorug‘ligini modellashtirish." },
          { title: "Maxsus duradgorlik", body: "Har bir oshxona monoliti, devor ichidagi kutubxona va o‘yilgan eman fasadi mohir ustalar bilan 0,25 mm soya chokigacha chiziladi." },
          { title: "Material va karer tanlovi", body: "To‘ldirilmagan Rim travertini, qo‘lda surtilgan ohakli suvoq, qayta ishlangan Duglas archasi va laksiz quyma latun furniturasini bevosita tanlash." },
          { title: "Yoritish va maydon nazorati", body: "Buzish ishlaridan tortib meros mebellar va san’at asarlarini joylashtirishgacha 2200K–2700K yoritish rejalari hamda haftalik mualliflik nazorati." }
        ],
        processTitle: "Fazo jarayoni",
        trackAria: "Loyiha muddatlarini taqqoslash",
        trackRes: "Xususiy qarorgoh (14–18 oy)",
        trackHosp: "Mehmonxona va galereya (9–12 oy)",
        deliverablesLabel: "Asosiy natijalar",
        ctaHeading: "2026–2027-yillar uchun to‘rtta yangi turar joy va mehmonxona loyihasi qabul qilinmoqda.",
        ctaBtn: "Loyiha topshirig‘ini yuborish",
        phases: [
          {
            num: "01", title: "Maydon o‘lchovi va asos", resTime: "1–4-haftalar", hospTime: "1–3-haftalar",
            desc: "Har bir loyiha lazer o‘lchovlari, ortiqcha qismlarni tozalash va quyosh yo‘nalishini kuzatishdan boshlanadi — yangi devor taklif qilishdan oldin binoning eng sokin tayanch tuzilmasini aniqlaymiz.",
            deliv: ["LiDAR nuqtalar buluti va o‘lchov chizmalari", "Quyosh va soya harakati tadqiqoti", "Me’moriy topshiriq va texnik xulosa"],
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/about_studio_sketching_1794885037831.jpg"
          },
          {
            num: "02", title: "Fazo oqimi va o‘tishlar", resTime: "5–10-haftalar", hospTime: "4–7-haftalar",
            desc: "Kirish ayvonidan bog‘ hovlisigacha bo‘lgan ko‘rinish yo‘nalishlarini shunday tuzamizki, harakatlanish tabiiy o‘qiladi — sokin tashqi manzaralar ochilib, xizmat xonalari ko‘zdan yashiriladi.",
            deliv: ["Eskiz rejalar va harakat diagrammalari", "1:50 maket va kesim modellari", "Akustik hududlashtirish va oqim matritsasi"],
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_japan_engawa_veranda_1794886915993.jpg"
          },
          {
            num: "03", title: "Kun yorug‘ligi va kolonnada tadqiqi", resTime: "11–16-haftalar", hospTime: "8–11-haftalar",
            desc: "Chuqur tosh deraza o‘yiqlari, ravoqli ayvonlar va ko‘zni qamashtirmaydigan kechki yoritish sinovi xonalarning tushda ham, yarim tunda ham xotirjam qolishini ta’minlaydi.",
            deliv: ["Shift va 2200K yoritish rejasi", "Deraza va o‘yiq kesimlari", "Ichki fasadlar to‘plami"],
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_mediterranean_colonnade_villa_1794886923229.jpg"
          },
          {
            num: "04", title: "Tosh va suvoq palitrasi", resTime: "17–22-haftalar", hospTime: "12–16-haftalar",
            desc: "Rim travertini, Belgiya ko‘k toshi, tabiiy zig‘ir va qo‘lda bo‘yalgan mineral qoplamalar bitta plita buyurtma qilinishidan oldin haqiqiy maydon yorug‘ligida yig‘iladi.",
            deliv: ["Tosh va suvoq namunalar qutisi", "Xonama-xona pardoz jadvali", "Furnitura va santexnika dossiersi"],
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/interior_material_flatlay_1794886428076.jpg"
          },
          {
            num: "05", title: "Maxsus duradgorlik va hunarmandchilik", resTime: "23–36-haftalar", hospTime: "17–26-haftalar",
            desc: "Oshxona monolitlari, devor ichidagi kutubxona tokchalari va bronza dastalar mohir duradgorlar hamda toshyo‘narlar bilan 2 mm soya chokigacha chiziladi.",
            deliv: ["1:1 duradgorlik ishchi chizmalari", "Mualliflik mebel va tosh spetsifikatsiyasi", "Usta namunalari va tasdiqlar"],
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/interior_joinery_detail_1794886429514.jpg"
          },
          {
            num: "06", title: "Maydon nazorati va topshirish", resTime: "10–18-oylar", hospTime: "7–12-oylar",
            desc: "Yakuniy qatlam meros mebellar, to‘qilgan matolar va maxsus furniturani ochiq to‘sinlar hamda tosh ishlar bilan uyg‘unlashtiradi — birinchi kundanoq yashashga tayyor.",
            deliv: ["Haftalik mualliflik nazorati", "Mebel va san’at asarlarini o‘rnatish", "Tirik patina va parvarish qo‘llanmasi"],
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_farmhouse_greatroom_kitchen_1794886919197.jpg"
          }
        ]
      },
      ru: {
        thesis: "Более десяти лет Atelier Alden создаёт спокойные интерьеры резиденций, отелей и галерей, ставя свет выше декора — объединяя архитектуру, честный камень и дерево с авторской столяркой 1:1.",
        photoAlt: "Чертёжный стол с планами этажей, разрезами и образцами камня",
        photoCap: "Чертёжный стол студии в Санта-Барбаре — разрезы, столярные узлы и образцы травертина.",
        capabilities: [
          { title: "Архитектура пространства", body: "Полная перестройка внутренней оболочки, хореография порогов, геометрия лестниц и расчёт дневного света от эскиза до рабочей документации." },
          { title: "Авторская столярка", body: "Каждый кухонный монолит, библиотека и рифлёный фасад вычерчиваются до четверть-миллиметровых теневых зазоров вместе с мастерами." },
          { title: "Отбор камня и материалов", body: "Прямой отбор римского травертина, известковой штукатурки ручной работы, восстановленной дугласовой пихты и литой латуни." },
          { title: "Свет и авторский надзор", body: "Планы мягкого освещения 2200K–2700K и еженедельное сопровождение стройки от демонтажа до расстановки мебели и искусства." }
        ],
        processTitle: "Процесс работы",
        trackAria: "Сравнить графики реализации",
        trackRes: "Частная резиденция (14–18 мес)",
        trackHosp: "Отель и галерея (9–12 мес)",
        deliverablesLabel: "Ключевые результаты",
        ctaHeading: "Принимаем четыре новых жилых и гостиничных проекта на 2026–2027 годы.",
        ctaBtn: "Отправить бриф проекта",
        phases: [
          {
            num: "01", title: "Обмеры и конструктивная основа", resTime: "Недели 1–4", hospTime: "Недели 1–3",
            desc: "Каждый проект начинается с лазерного сканирования, расчистки наслоений и наблюдения за солнцем — мы выделяем самую спокойную несущую структуру до новых перегородок.",
            deliv: ["Облако точек LiDAR и обмерные планы", "Анализ солнца и теней", "Архитектурный бриф и ТЭО"],
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/about_studio_sketching_1794885037831.jpg"
          },
          {
            num: "02", title: "Логика движения и пороги", resTime: "Недели 5–10", hospTime: "Недели 4–7",
            desc: "Мы выстраиваем оси обзора от входной веранды до сада так, чтобы маршруты читались интуитивно — открывая спокойные виды и убирая служебные зоны из поля зрения.",
            deliv: ["Эскизные планы и схемы потоков", "Физические макеты 1:50", "Акустическое зонирование"],
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_japan_engawa_veranda_1794886915993.jpg"
          },
          {
            num: "03", title: "Дневной свет и колоннады", resTime: "Недели 11–16", hospTime: "Недели 8–11",
            desc: "Проверка глубоких оконных откосов, арочных колоннад и мягкого вечернего света гарантирует, что комнаты одинаково собраны и в полдень, и в полночь.",
            deliv: ["План потолков и света 2200K", "Разрезы оконных откосов", "Развёртки всех стен"],
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_mediterranean_colonnade_villa_1794886923229.jpg"
          },
          {
            num: "04", title: "Палитра камня и штукатурок", resTime: "Недели 17–22", hospTime: "Недели 12–16",
            desc: "Блоки римского травертина, бельгийского сланца, необработанный лён и минеральные выкрасы собираются при реальном свете объекта до заказа первого слэба.",
            deliv: ["Коробка физических образцов", "Спецификация отделок по комнатам", "Досье фурнитуры и сантехники"],
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/interior_material_flatlay_1794886428076.jpg"
          },
          {
            num: "05", title: "Авторская столярка и ремесло", resTime: "Недели 23–36", hospTime: "Недели 17–26",
            desc: "Кухонные монолиты, встроенные книжные ниши и бронзовая фурнитура прорабатываются до 2-миллиметрового теневого зазора вместе с мастерами-столярами и каменщиками.",
            deliv: ["Рабочие чертежи столярки 1:1", "Спецификация мебели и камня", "Образцы мастерских"],
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/interior_joinery_detail_1794886429514.jpg"
          },
          {
            num: "06", title: "Авторский надзор и сдача", resTime: "Месяцы 10–18", hospTime: "Месяцы 7–12",
            desc: "Финальный слой соединяет винтажную мебель, тканый текстиль и авторскую фурнитуру с открытыми балками и камнем — готово к жизни с первого дня.",
            deliv: ["Еженедельные выезды на объект", "Установка мебели и искусства", "Руководство по уходу за патиной"],
            src: "https://www.gstatic.com/aistudio/starter-apps/assets/interior-architect-portfolio/arch_farmhouse_greatroom_kitchen_1794886919197.jpg"
          }
        ]
      }
    },

    about: {
      uz: {
        leftAria: "Marienna Alden va Atelier Alden haqida",
        leadEssay: "Janubiy Kaliforniya menga fazoga kun yorug‘ligi, issiqlik massasi va vazminlik orqali qarashni o‘rgatdi — xom ohaktosh, dudlangan eman va ohakli suvoqni <span class=\"italic-emphasis\">nigohni tinchlantiruvchi xonalarga</span> uyg‘unlashtiraman. So‘nggi o‘n ikki yil ichida turar joy, mehmonxona va galereya loyihalarini bino qobig‘idan tortib maxsus mebelgacha boshqardim.",
        chapterKicker: "Santa-Barbara va LA <br>Interyer me’morchiligi",
        readBio: "Tarjimai hol",
        displayWord: "BIZ",
        folioLeft: "Atelier Alden monografiyasi",
        practiceHeading: "Amaliyot va qarash",
        practiceP1: "Ta’limimni Los-Anjelesda me’moriy chizmachilik va haykaltaroshlik duradgorligidan boshlaganman, 2018-yilda esa Atelier Alden studiyasiga asos soldim. Yoshligimdan yog‘och, loy va karer toshi bilan bevosita ishlash har bir loyihaning poydevori bo‘lgan ishonchni shakllantirdi: <strong>nisbat muqarrar tuyulishi, harakatlanish tabiiy o‘qilishi va materiallar yillar o‘tishi bilan yanada go‘zallashishi kerak.</strong>",
        practiceP2: "Silver Lake qiyalik uyida to‘rt tonnali travertin orol o‘yish bo‘lsin, Kiotodagi kuydirilgan kedr tinglash xonasining akustikasini sozlash bo‘lsin yoki gumbazli ohaktosh xonalarni zaytun hovlisiga ochish bo‘lsin — oxirgi buyum joyiga qo‘yilguncha toshyo‘nar va duradgorlar yonida maydonda bo‘laman.",
        disciplinesHeading: "Asosiy yo‘nalishlar",
        disciplines: [
          ["01 · Me’morchilik", "Interyer me’morchiligi va fazo rejalashtirish", "Xonalarni qayta hududlashtirish, ko‘rinish o‘qlari tadqiqi, konstruktiv o‘tishlar va to‘liq ishchi chizmalar."],
          ["02 · Materiallik", "Tosh, suvoq va pardoz jadvallari", "Karerdan tosh tanlash, qo‘lda surtilgan tadelakt va ohak retseptlari, laksiz furnitura va matolar."],
          ["03 · Duradgorlik", "Maxsus yog‘och ishlari va mebel dizayni", "Mohir duradgorlar bilan tayyorlangan oshxonalar, haykaltaroshlik poydevorlari, stollar va o‘rnatilgan shkaflar."],
          ["04 · Kuratorlik", "Me’moriy yoritish va san’at joylashuvi", "Sahnama-sahna yoritish rejasi, vintaj mebellar topish, keramika tanlovi va yakuniy o‘rnatish."]
        ],
        talksHeading: "Ma’ruzalar va esselar",
        talks: [
          ["2025 · Ma’ruza", "Sohil ohaktosh uylarida kun yorug‘ligi konstruktiv material sifatida", "Quyosh burchaklari, chuqur deraza o‘yiqlari va ko‘zni qamashtirmaydigan xotirjamlik haqida chiqish."],
          ["2024 · Monografiya", "Samimiy mehmonxona xonalarida akustik iliqlik", "Kuydirilgan yog‘och panellar, g‘ijimli shisha va yumshoq kechki yoritish haqida dala essesi."],
          ["2023 · Simpozium", "Sekin restavratsiya: toshyo‘narlar bilan hamnafas ishlash", "Karer bloklari, soya choklari aniqligi va ellik yillik patina uchun qurish haqida suhbat."]
        ],
        commHeading: "Buyurtmalar",
        commBody: "Kaliforniya, Yaponiya va Yevropa bo‘ylab yiliga to‘rt-oltita to‘liq ko‘lamli turar joy, butik mehmonxona va madaniy loyiha qabul qilamiz.",
        commPrimary: "Tanlangan loyihalarni ko‘rish",
        commSecondary: "Bog‘lanish",
        rightAria: "Portret va studiya arxivi",
        rightFolio: "Atelier Alden arxivi",
        lightboxClose: "Rasmni yopish",
        photos: [
          { short: "1. Fasad va reja chizish", caption: "Fasad va reja chizish — qalam va siyohda o‘tish ko‘rinishlarini aniqlash", alt: "Marienna Alden quyoshli beton studiyada me’moriy rejalar chizmoqda" },
          { short: "2. Me’morchilik ma’ruzasi", caption: "Me’morchilik simpoziumi — yorug‘lik, nisbat va sokin turar joy shakli haqida ma’ruza", alt: "Marienna Alden me’morchilik va interyer dizayni simpoziumida sahnada nutq so‘zlamoqda" },
          { short: "3. Gilamdagi studiya iti", caption: "Studiya hamrohi — me’moriy monografiyalar yonidagi jut gilamda tushdan keyingi quyosh", alt: "Ochiq me’moriy monografiya yonida iliq quyosh nurida yotgan it" },
          { short: "4. Sohil poyezdi safari", caption: "Sohil poyezdi safari — Montechito va Los-Anjeles oralig‘ida tinch eslatmalar", alt: "Marienna Alden poyezd derazasidan tashqariga qaramoqda" },
          { short: "5. Montechito zaytun bog‘i", caption: "Montechito zaytun bog‘i — ohaklangan hovli devorlarida kechki quyosh nuri", alt: "Janubiy Kaliforniya zaytun bog‘ida Marienna Aldenning oltin soat portreti" },
          { short: "6. Galereya ochilish kechasi", caption: "Galereya ochilish kechasi — kolleksionerlar bilan tosh poydevorlar haqida suhbat", alt: "Marienna Alden kechki galereya ko‘rgazmasida mehmonlar bilan suhbatlashmoqda" },
          { short: "7. Tosh va suvoq stoli", caption: "Tosh va suvoq stoli — silliqlangan travertin va maxsus ohak namunalarini uyg‘unlashtirish", alt: "Marienna Alden travertin va suvoq namunalarini tekshirmoqda" },
          { short: "8. Tinch okeani qirg‘og‘i", caption: "Tinch okeani qirg‘og‘i — maydon tashriflaridan oldin tonggi sayr", alt: "Quyosh chiqishida okean qoyalari bo‘ylab sayr" },
          { short: "9. Kechki salon ziyofati", caption: "Kechki salon ziyofati — o‘rnatishdan keyin yoritish hamkorlari bilan uchrashuv", alt: "Marmar bistro stolida kulib turgan Marienna Alden portreti" }
        ]
      },
      ru: {
        leftAria: "О Мариенне Олден и Atelier Alden",
        leadEssay: "Южная Калифорния научила меня читать пространство через дневной свет, тепловую массу и сдержанность — соединяя известняк, копчёный дуб и известковую штукатурку в <span class=\"italic-emphasis\">комнаты, дающие покой взгляду</span>. За двенадцать лет я вела жилые, гостиничные и галерейные проекты от коробки до авторской мебели.",
        chapterKicker: "Санта-Барбара и ЛА <br>Архитектура интерьеров",
        readBio: "Биография",
        displayWord: "О НАС",
        folioLeft: "Монография Atelier Alden",
        practiceHeading: "Практика и взгляд",
        practiceP1: "Я начинала с архитектурного черчения и скульптурной столярки в Лос-Анджелесе, а в 2018 году основала Atelier Alden. Ранняя работа с деревом, глиной и карьерным камнем сформировала принцип, который определяет каждый проект: <strong>пропорции должны казаться естественными, движение — интуитивным, а материалы — красивее с годами.</strong>",
        practiceP2: "Будь то высекание четырёхтонного острова из травертина в Сильвер-Лейк, настройка акустики кедрового зала в Киото или раскрытие известняковых сводов к оливковому саду, я остаюсь на стройке рядом с мастерами до установки последнего предмета.",
        disciplinesHeading: "Ключевые направления",
        disciplines: [
          ["01 · Архитектура", "Архитектура интерьеров и планировка", "Перезонирование планов, анализ осей обзора, конструктивные пороги и полные рабочие чертежи."],
          ["02 · Материалы", "Спецификации камня и штукатурок", "Отбор камня в карьерах, рецептуры таделакта и известковых побелок, фурнитура и текстиль."],
          ["03 · Столярка", "Авторские изделия и дизайн мебели", "Кухни, скульптурные постаменты, обеденные столы и встроенные шкафы, выполненные мастерами."],
          ["04 · Кураторство", "Архитектурный свет и искусство", "Сценарии освещения, подбор винтажной мебели, керамики и финальная инсталляция."]
        ],
        talksHeading: "Лекции и эссе",
        talks: [
          ["2025 · Лекция", "Дневной свет как конструктивный материал прибрежных домов", "Выступление об углах солнца, глубоких откосах и мягком свете без бликов."],
          ["2024 · Монография", "Акустическое тепло в камерных залах гостеприимства", "Эссе об обожжённых деревянных панелях, рифлёном стекле и вечернем свете."],
          ["2023 · Симпозиум", "Медленная реставрация: работа плечом к плечу с каменщиками", "Разговор о карьерных блоках, теневых зазорах и пятидесятилетней патине."]
        ],
        commHeading: "Заказы",
        commBody: "Берём от четырёх до шести полных жилых, бутик-гостиничных и культурных проектов в год в Калифорнии, Японии и Европе.",
        commPrimary: "Смотреть проекты",
        commSecondary: "Связаться",
        rightAria: "Портрет и студийный архив",
        rightFolio: "Архив Atelier Alden",
        lightboxClose: "Закрыть фото",
        photos: [
          { short: "1. Эскизы фасадов и планов", caption: "Эскизы фасадов и планов — проработка осей обзора карандашом и тушью", alt: "Мариенна Олден рисует планы в солнечной бетонной студии" },
          { short: "2. Лекция на конференции", caption: "Архитектурный симпозиум — лекция о свете, пропорциях и спокойной форме", alt: "Мариенна Олден выступает на сцене архитектурного симпозиума" },
          { short: "3. Собака студии на ковре", caption: "Спутник студии — послеполуденное солнце на джутовом ковре рядом с книгами", alt: "Собака отдыхает в солнечном луче рядом с открытой монографией" },
          { short: "4. Поезд вдоль побережья", caption: "Поезд вдоль побережья — тихие зарисовки между Монтесито и Лос-Анджелесом", alt: "Мариенна Олден смотрит в окно поезда" },
          { short: "5. Оливковый сад в Монтесито", caption: "Оливковый сад в Монтесито — вечерний свет на побелённых стенах двора", alt: "Портрет Мариенны Олден в оливковом саду в золотой час" },
          { short: "6. Открытие выставки", caption: "Открытие выставки — беседа с коллекционерами о каменных плинтусах", alt: "Мариенна Олден общается с гостями на открытии галереи" },
          { short: "7. Стол с образцами камня", caption: "Стол с образцами — сочетание травертина и выкрасов известковой штукатурки", alt: "Мариенна Олден изучает образцы травертина и штукатурок" },
          { short: "8. Утренняя прогулка у океана", caption: "Утренняя прогулка у океана — солёный туман на скалах перед выездом на объект", alt: "Прогулка с собакой вдоль тихоокеанских скал на рассвете" },
          { short: "9. Вечерний ужин салона", caption: "Вечерний ужин салона — встреча с партнёрами по свету после монтажа", alt: "Вечерний портрет Мариенны Олден за мраморным столиком" }
        ]
      }
    },

    inquiries: {
      uz: {
        kicker: "(Yangi buyurtmalar)",
        principal: "Bosh me’mor",
        directSub: "Har yili cheklangan miqdordagi yangi turar joylar, tarixiy restavratsiyalar va samimiy mehmonxona interyerlarini qabul qilamiz. Quyida joyingiz haqida yozib qoldiring — studiyamiz 48 ish soati ichida javob beradi.",
        briefLead: "Joyingiz, muddatingiz va fazo bo‘yicha maqsadlaringiz haqida bizga so‘zlab bering.",
        typologyAria: "Loyiha turini tanlang",
        typologies: [
          { val: "Private Residence", label: "Xususiy qarorgoh" },
          { val: "Heritage Restoration", label: "Tarixiy restavratsiya" },
          { val: "Hospitality / Salon", label: "Mehmonxona / Salon" },
          { val: "Gallery / Cultural", label: "Galereya / Madaniy" }
        ],
        labelName: "Ismingiz *",
        placeholderName: "Dilnoza Karimova",
        labelEmail: "Elektron pochta *",
        placeholderEmail: "dilnoza@domain.com",
        labelLocation: "Loyiha joylashuvi *",
        placeholderLocation: "Toshkent, O‘zbekiston",
        labelBudget: "Taxminiy qurilish ko‘lami",
        labelNotes: "Fazo topshirig‘i va maqsadli muddat *",
        placeholderNotes: "Mavjud bino yoki bo‘sh yer, taxminiy maydon va boshlash choragi...",
        submitBtn: "Loyiha topshirig‘ini yuborish",
        validationError: "Iltimos, ismingiz, to‘g‘ri elektron pochta, loyiha joylashuvi va qisqa tavsifni to‘ldiring.",
        successMsg: "Rahmat, {name}. {location} uchun «{typology}» bo‘yicha murojaatingiz qayd etildi — Atelier Alden studiyasi 48 ish soati ichida {email} manziliga javob beradi.",
        dossierAlt: "Atelier Alden material namunalari va me’moriy dosyesi",
        dossierTitle: "2026 Studiya dosyesi",
        dossierMeta: "Tanlangan monografiyalar, narx tarkibi va jarayon · PDF",
        dossierBtn: "Dosyeni so‘rash ↗",
        dossierHint: "2026 Studiya imkoniyatlari PDF dosyesini olish uchun formaga elektron pochtangizni kiriting.",
        faqHeading: "Ko‘p beriladigan savollar",
        faqs: [
          {
            q: "Matbuot va nashr so‘rovlari",
            a: "Yuqori sifatli monografiya suratlari, me’moriy chizmalar yoki Marienna Alden bilan intervyu uchun nashr nomi va muddatini ko‘rsatib press@atelieralden.studio manziliga yozing."
          },
          {
            q: "Karyera va studiya portfoliolari",
            a: "Interyer me’morlari, texnik konstruktorlar va duradgorlik mutaxassislaridan portfoliolarni yil davomida qabul qilamiz. 12MB gacha bitta PDF faylni studio@atelieralden.studio manziliga yuboring."
          },
          {
            q: "Usta va karer hamkorligi",
            a: "Kulollar, toshyo‘narlar, metall quyuvchilar va to‘quvchilarni Santa-Barbaradagi materiallar kutubxonamizga kelishuv asosida namunalar topshirishga taklif etamiz."
          },
          {
            q: "Geografik qamrov va minimal ko‘lam",
            a: "Santa-Barbara va Los-Anjelesda joylashgan bo‘lsak-da, butun dunyo bo‘ylab (jumladan Yaponiya va Italiyada) to‘liq interyer va yangi qurilish loyihalari ustida ishlaymiz."
          }
        ],
        office1Title: "Santa-Barbara studiyasi",
        office1Line: "Oldindan kelishuv asosida · PST",
        office2Title: "Los-Anjeles filiali",
        office2Line: "Materiallar kutubxonasi · Se–Ju"
      },
      ru: {
        kicker: "(Новые заказы)",
        principal: "Главный архитектор",
        directSub: "Мы ведём ограниченное число частных резиденций, исторических реставраций и камерных интерьеров гостеприимства в год. Поделитесь деталями объекта ниже — студия ответит в течение 48 рабочих часов.",
        briefLead: "Расскажите о вашем объекте, сроках и пространственных задачах.",
        typologyAria: "Выберите тип проекта",
        typologies: [
          { val: "Private Residence", label: "Частная резиденция" },
          { val: "Heritage Restoration", label: "Реставрация" },
          { val: "Hospitality / Salon", label: "Отель / Салон" },
          { val: "Gallery / Cultural", label: "Галерея / Культура" }
        ],
        labelName: "Ваше имя *",
        placeholderName: "Елена Морозова",
        labelEmail: "Электронная почта *",
        placeholderEmail: "elena@domain.com",
        labelLocation: "Локация проекта *",
        placeholderLocation: "Монтесито, США",
        labelBudget: "Ориентировочный бюджет",
        labelNotes: "Пространственный бриф и сроки *",
        placeholderNotes: "Существующее здание или участок, примерная площадь и желаемый квартал старта...",
        submitBtn: "Отправить бриф проекта",
        validationError: "Пожалуйста, укажите имя, корректный email, локацию проекта и описание задачи.",
        successMsg: "Спасибо, {name}. Ваш бриф «{typology}» для {location} зарегистрирован — студия Atelier Alden ответит на {email} в течение 48 рабочих часов.",
        dossierAlt: "Образцы материалов и архитектурное досье Atelier Alden",
        dossierTitle: "Досье студии 2026",
        dossierMeta: "Избранные монографии, условия и процесс · PDF",
        dossierBtn: "Запросить досье ↗",
        dossierHint: "Введите ваш email в форме брифа, чтобы получить PDF-досье студии на 2026 год.",
        faqHeading: "Частые вопросы",
        faqs: [
          {
            q: "Запросы прессы и публикаций",
            a: "По вопросам фотосъёмки в высоком разрешении, чертежей или интервью с Мариенной Олден пишите на press@atelieralden.studio, указав издание и дедлайн."
          },
          {
            q: "Карьера и портфолио",
            a: "Мы круглый год рассматриваем портфолио архитекторов интерьеров, чертёжников и специалистов по столярке. Отправьте один PDF до 12 МБ на studio@atelieralden.studio."
          },
          {
            q: "Сотрудничество с мастерами и карьерами",
            a: "Керамисты, каменщики, литейщики и ткачи могут передать физические образцы в нашу библиотеку материалов в Санта-Барбаре по записи."
          },
          {
            q: "География и минимальный масштаб",
            a: "Наши студии находятся в Санта-Барбаре и Лос-Анджелесе, но мы работаем по всему миру (включая Японию и Италию) над полными интерьерами и новыми домами."
          }
        ],
        office1Title: "Студия в Санта-Барбаре",
        office1Line: "По предварительной записи · PST",
        office2Title: "Филиал в Лос-Анджелесе",
        office2Line: "Библиотека материалов · Вт–Пт"
      }
    }
  };

  return DATA;
});
