(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.AtelierCasesData = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const UI = {
    uz: {
      metaAria: "Loyiha ko‘rsatkichlari",
      highlights: "Asosiy jihatlar",
      scope: "Qamrov",
      commission: "Buyurtma",
      galleryAria: "Interyer me’morchiligi galereyasi",
      inspectImage: "{n}-rasmni ko‘rish",
      editorialAria: "Me’moriy g‘oya va natijalar",
      metricsAria: "Loyihaning asosiy raqamlari",
      processAria: "Interaktiv jarayon bosqichlari",
      processTabsAria: "Me’moriy jarayon bosqichlari",
      phaseTabs: [
        ["01-bosqich", "Maydon va quyosh tahlili", "01–02-oylar"],
        ["02-bosqich", "Fazo oqimi va rejalar", "03–05-oylar"],
        ["03-bosqich", "Materiallar va duradgorlik", "06–11-oylar"],
        ["04-bosqich", "Yoritish va bezak", "12–14-oylar"]
      ],
      artifactsTitle: "Rejalar, material doskalari va duradgorlik",
      artifactsFilterAria: "Me’moriy tadqiqlarni saralash",
      filters: {
        all: "Barcha tadqiqotlar (6)",
        plans: "Rejalar",
        materials: "Material doskalari",
        joinery: "Maxsus duradgorlik"
      },
      inspectStudy: "Tadqiqotni ko‘rish",
      colophonAria: "Mijoz fikri va me’moriy spetsifikatsiyalar",
      specKeys: ["Asosiy tosh", "Yog‘och va duradgorlik", "Devor pardozi", "Yoritish va latun", "Maydon"],
      footerNextTitle: "Keyingi loyiha",
      footerPortfolioTitle: "Portfolio",
      footerSelectedLink: "Tanlangan loyihalar",
      footerAboutLink: "Biz haqimizda va arxiv",
      footerStudioTitle: "Studiya",
      footerStudioNote: "Santa-Barbara va Los-Anjeles",
      prevImg: "Oldingi rasm",
      nextImg: "Keyingi rasm",
      closeLightbox: "Yopish"
    },
    ru: {
      metaAria: "Спецификация проекта",
      highlights: "Ключевые особенности",
      scope: "Состав работ",
      commission: "Заказ",
      galleryAria: "Галерея архитектуры интерьеров",
      inspectImage: "Открыть изображение {n}",
      editorialAria: "Архитектурный замысел и результат",
      metricsAria: "Ключевые показатели проекта",
      processAria: "Интерактивный таймлайн процесса",
      processTabsAria: "Этапы архитектурного процесса",
      phaseTabs: [
        ["Этап 01", "Анализ участка и солнца", "Месяцы 01–02"],
        ["Этап 02", "Потоки и планировки", "Месяцы 03–05"],
        ["Этап 03", "Материалы и столярка", "Месяцы 06–11"],
        ["Этап 04", "Свет и стилизация", "Месяцы 12–14"]
      ],
      artifactsTitle: "Планы, борды материалов и столярка",
      artifactsFilterAria: "Фильтр архитектурных исследований",
      filters: {
        all: "Все материалы (6)",
        plans: "Планы",
        materials: "Борды материалов",
        joinery: "Авторская столярка"
      },
      inspectStudy: "Открыть",
      colophonAria: "Отзыв клиента и спецификации",
      specKeys: ["Основной камень", "Дерево и столярка", "Отделка стен", "Свет и латунь", "Площадь"],
      footerNextTitle: "Следующий проект",
      footerPortfolioTitle: "Портфолио",
      footerSelectedLink: "Избранные проекты",
      footerAboutLink: "О студии и архив",
      footerStudioTitle: "Студия",
      footerStudioNote: "Санта-Барбара и Лос-Анджелес",
      prevImg: "Предыдущее изображение",
      nextImg: "Следующее изображение",
      closeLightbox: "Закрыть"
    }
  };

  const PROJECTS = {
    "casa-miramar": {
      uz: {
        highlights: [
          "<strong>450 m²</strong> O‘rta yer dengizi villasi me’morchiligi",
          "Pastga tushirilgan ohaktosh kamin va ravoqli ayvon",
          "Qo‘lda o‘yilgan tosh kolonnada va zaytun hovlisi",
          "22 ta maxsus chorak-kesimli eman duradgorlik buyumi"
        ],
        disciplines: ["O‘rta yer dengizi villasi me’morchiligi", "Tosh va suvoq materiallar jadvali", "Maxsus mebel va yoritish"],
        engagement: ["14 oy · Montechito, Kaliforniya", "Bosh me’mor: Marienna Alden"],
        lead: "Montechitodagi qadimiy zaytun bog‘lari orasida joylashgan ushbu villa <span class=\"italic-accent\">o‘yilgan ohaktosh kolonnadalar, och eman va dara yorug‘ligi</span> atrofida qayta yaratildi.",
        body1: "Mijozlar ushbu mulkni sotib olganida, past gipsokarton devorlar va og‘ir qizil yog‘och romlar okean shabadasi hamda Santa-Ynes tog‘ manzaralarini to‘sib qo‘ygandi.",
        body2: "Mahalliy toshyo‘narlar va duradgorlar bilan binoni tosh karkasigacha ochdik, terrakota ayvonlarga chiqadigan ravoqli ohakli arkada yaratdik va mehmonxonani Rim travertini poydevorlari bilan boyitdik.",
        gallery: [
          { title: "Janubiy mehmonxona pavilyoni", sub: "Qo‘lda surtilgan ohakli suvoq va pastki kamin" },
          { title: "O‘yilgan oq eman va soya chiziq", sub: "Maxsus kutubxona duradgorlik detali" },
          { title: "Maydondagi material namunalar doskasi", sub: "Travertin, tadelakt va laksiz bronza" },
          { title: "Terrakota hovli kolonnadasi", sub: "Qo‘lda o‘yilgan ohaktosh ravoqlar va kiparis to‘sinlar" },
          { title: "Asosiy tadelakt hammom majmuasi", sub: "Suv o‘tkazmaydigan qum suvoq va o‘yilgan bazalt" },
          { title: "Yorug‘lik quduqli spiral zinapoya", sub: "Monolit mineral suvoq egri chizig‘i" },
          { title: "Arkada va pavilyon rejalari", sub: "1:50 o‘q bo‘yicha ko‘rinish chizmalari" }
        ],
        thesis: "Eskirgan devorlarni bezash o‘rniga, villa o‘qini <span class=\"italic-span\">ravoqli bog‘ manzaralari va tabiiy ohaktosh massasiga</span> ochdik.",
        beforeHeading: "Bo‘lingan devorlar va keskin tushki yorug‘lik",
        beforeCopy: "Yopiq eshiklar markaziy yo‘lakni havo aylanishi va tabiiy yorug‘likdan mahrum qilar, yaltiroq plitkalar esa aks-sadoni kuchaytirardi.",
        afterHeading: "O‘q bo‘yicha kolonnada va yaxlit massa",
        afterCopy: "Yigirma to‘rt metrlik zaytun bog‘i o‘qi bo‘ylab ochilgan ohaktosh ravoqlar iliq shabada va yumshoq yorug‘likni ichkariga olib kirdi.",
        metrics: [
          ["450 m²", "Qayta rejalashtirilgan villa va ayvon me’morchiligi"],
          ["14 oy", "Buzish ishlaridan yakuniy bezakgacha to‘liq nazorat"],
          ["22", "Mahalliy ustalardan tayyorlangan mebel va duradgorlik"],
          ["2,200K", "Kechki sokinlik uchun iliq latun chiroqlar va yashirin yoritish"]
        ],
        phases: [
          {
            heading: "Dara quyosh yo‘nalishi va tosh tayanchlarni o‘rganish",
            summary: "Olti haftalik quyosh kuzatuvi eng chuqur tosh ustunlarni aniqlab, zaytun bog‘lariga ravoqli kolonnada ochishga imkon berdi.",
            specs: [["Maydon tahlili", "Sohil shabadasi va tosh yuklanishini tahlil qilish"], ["Asosiy yechim", "Bitta yaxlit pavilyon uchun uchta devor olib tashlandi"], ["Natija", "Villa rejasi va kolonnada fasad chizmalari"]],
            caption: "Rim travertini bloklari yonida 1:50 konstruktiv fasad chizmalari."
          },
          {
            heading: "Terrakota ayvon va spiral zinapoya qurilishi",
            summary: "Chuqur ohaktosh ravoqlar janubiy quyoshni mayin soyaga aylantiradi, ohakli spiral zinapoya esa yuqoridan yorug‘lik olib tushadi.",
            specs: [["Ayvon chuqurligi", "3,4 m kiparis to‘sinli soyabon va qo‘l mehnati plitalar"], ["Vertikal o‘zak", "Tom derazasi ostida qo‘lda shakllantirilgan spiral zina"], ["Natija", "1:20 ravoq shablonlari va tosh profillari"]],
            caption: "Silliqlangan terrakota plitalar ustiga tushayotgan tushdan keyingi soyalar."
          },
          {
            heading: "Rim travertini, tadelakt va o‘yilgan eman",
            summary: "Travertin plitalar, yetti qatlamli tadelakt suvoq va oq eman ishlab chiqarishdan oldin haqiqiy yorug‘likda tekshirildi.",
            specs: [["Tosh ishlari", "Quruq silliqlangan ohaktosh kamin va yaxlit travertin"], ["Duradgorlik", "2 mm latun chokli chorak-kesimli oq eman"], ["Natija", "Xonama-xona pardoz jadvali va ishchi chizmalar"]],
            caption: "O‘yilgan eman va g‘ovakli ohaktosh orasidagi chorak-millimetrli latun chok."
          },
          {
            heading: "Kechki yoritish va villani topshirish",
            summary: "Quyosh botgach yashirin chiroqlar 2200K iliqlikka sozlandi, meros zig‘ir mebellar joylashtirildi va parvarish monografiyasi topshirildi.",
            specs: [["Yoritish", "Ohaktosh devorlarda 2200K iliq yorug‘lik sahnalari"], ["Kuratorlik", "Belgiya zig‘iri, keramika idishlar va antiqa eman"], ["Topshirish", "Mineral suvoq, latun va tosh parvarish dosyesi"]],
            caption: "Santa-Ynes shomi nurida tayyor pastki mehmonxona pavilyoni."
          }
        ],
        artifacts: [
          { title: "O‘q bo‘yicha villa va zaytun ayvoni rejasi", note: "Kirish darvozasini O‘rta yer dengizi bog‘ arkadasi bilan to‘g‘ri bog‘lovchi 1:50 reja." },
          { title: "Travertin, tadelakt va bronza jadvali", note: "Dara yorug‘ligida sinovdan o‘tgan karer travertini, qumli suvoq va bronza dastalar." },
          { title: "O‘yilgan eman va 2 mm latun chiziq", note: "Ko‘rinadigan yog‘och hoshiyasiz ohaktoshga tutashgan kutubxona qoplamasi." },
          { title: "Kolonnada soyasi va quyosh tadqiqi", note: "Yozgi issiqni to‘sib, qishki quyoshni ichkariga kirituvchi ravoq geometriyasi." },
          { title: "Spiral suvoq zinapoya kesimi", note: "Akustik yorug‘lik gumbazi ostida mineral suvoq bilan qoplangan po‘lat karkas." },
          { title: "Nam xona tadelakt va bazalt detali", note: "Zaytun sovuni bilan silliqlangan suv o‘tkazmaydigan suvoq va o‘yilgan tosh vanna." }
        ],
        quote: "“Soat beshda mehmonxonaga kirish hali ham bizni hayratga soladi — ohaktosh ravoqlar dara yorug‘ligini surat kabi tutadi.”",
        quoteAttr: "— Elena va Martin Sato, Montechito uyi egalari",
        specs: [
          "Rim travertini va silliqlangan Montechito ohaktoshi",
          "Chorak-kesimli Yevropa oq emani va ochiq kiparis to‘sinlar",
          "Qo‘lda surtilgan mineral ohakli suvoq va qumli tadelakt",
          "2200K yashirin chiroqlar · Laksiz eskirgan latun",
          "450 m² villa · 148 m² ravoqli ayvon"
        ],
        nextLabel: "Kissa Mori — Yapon yog‘och me’morchiligi →"
      },
      ru: {
        highlights: [
          "<strong>450 м²</strong> архитектуры средиземноморской виллы",
          "Утопленный известняковый очаг и арочная лоджия",
          "Резная каменная колоннада и оливковый двор",
          "22 авторских столярных изделия из белого дуба"
        ],
        disciplines: ["Архитектура средиземноморской виллы", "Спецификация камня и штукатурок", "Авторская мебель и свет"],
        engagement: ["14 месяцев · Монтесито, Калифорния", "Главный архитектор: Мариенна Олден"],
        lead: "Среди старых оливковых рощ Монтесито эта вилла была переосмыслена вокруг <span class=\"italic-accent\">резных известняковых колоннад, светлого дуба и света каньона</span>.",
        body1: "Когда клиенты приобрели имение, низкие гипсокартонные перегородки и тяжёлая отделка перекрывали морской бриз и виды на горы Санта-Инез.",
        body2: "Вместе с каменщиками и столярами мы расчистили каменный каркас, выстроили ритмичную аркаду к терракотовым террасам и закрепили гостиную монолитными плинтусами из римского травертина.",
        gallery: [
          { title: "Южная гостиная-павильон", sub: "Известковая штукатурка ручной работы и очаг" },
          { title: "Рифлёный белый дуб и теневой шов", sub: "Деталь авторской столярки библиотеки" },
          { title: "Выборка материалов на объекте", sub: "Травертин, таделакт и нелакированная бронза" },
          { title: "Терракотовая колоннада двора", sub: "Резные арки из известняка и балки кипариса" },
          { title: "Главная ванная в таделакте", sub: "Влагостойкая штукатурка и резной базальт" },
          { title: "Скульптурная винтовая лестница", sub: "Непрерывная кривая минеральной штукатурки" },
          { title: "Планы аркады и павильона", sub: "Осевые чертежи 1:50" }
        ],
        thesis: "Вместо декора поверх устаревших перегородок мы раскрыли ось виллы к <span class=\"italic-span\">арочным видам сада и тепловой массе известняка</span>.",
        beforeHeading: "Дробные перегородки и жёсткие блики",
        beforeCopy: "Закрытые проёмы лишали холл сквозного проветривания и света, а глянцевая плитка усиливала акустическое эхо.",
        afterHeading: "Осевая колоннада и цельная масса",
        afterCopy: "Известняковые аркады вдоль 24-метровой оливковой оси впустили морской бриз и мягкий отражённый свет.",
        metrics: [
          ["450 м²", "Перезонированной виллы и арочной лоджии"],
          ["14 мес", "Полное сопровождение от демонтажа до сдачи"],
          ["22", "Авторских столярных и каменных изделия"],
          ["2,200K", "Тёплая подсветка ниш и состаренной латуни"]
        ],
        phases: [
          {
            heading: "Траектория солнца и каменный каркас",
            summary: "Шесть недель солнечных замеров позволили вырезать ритмичные арочные проёмы к оливковой роще без тяжёлых стальных балок.",
            specs: [["Исследование", "Карта бризов и анализ каменных опор"], ["Ключевой ход", "Демонтаж трёх стен для единого павильона"], ["Результат", "План виллы и фасады колоннады"]],
            caption: "Конструктивные фасады 1:50 рядом с блоками римского травертина."
          },
          {
            heading: "Терракотовая лоджия и винтовая лестница",
            summary: "Глубокие арки превращают полуденный зной в мягкую тень, а штукатурная лестница собирает зенитный свет.",
            specs: [["Глубина лоджии", "3,4 м свеса с кипарисовыми стропилами"], ["Ядро", "Винтовая лестница под световым фонарём"], ["Результат", "Шаблоны арок 1:20 и профили камня"]],
            caption: "Рисунок теней на шлифованной терракоте."
          },
          {
            heading: "Римский травертин, таделакт и белый дуб",
            summary: "Слэбы травертина, семислойный таделакт и дуб проверялись при живом свете объекта до запуска столярки.",
            specs: [["Камень", "Сухо-шлифованный очаг и монолитные плиты"], ["Столярка", "Белый дуб с латунными швами 2 мм"], ["Результат", "Ведомость отделок и пакет столярных чертежей"]],
            caption: "Четверть-миллиметровый латунный зазор между дубом и известняком."
          },
          {
            heading: "Настройка вечернего света и сдача виллы",
            summary: "Скрытые ниши настроены на тёплые 2200K, вокруг очага размещена льняная мебель, передано руководство по уходу.",
            specs: [["Освещение", "Сцены диммирования 2200K на стенах"], ["Комплектация", "Бельгийский лён, керамика и винтажный дуб"], ["Сдача", "Досье по уходу за камнем, латунью и штукатуркой"]],
            caption: "Готовая гостиная в вечернем свете Санта-Инез."
          }
        ],
        artifacts: [
          { title: "Осевой план виллы и оливковой лоджии", note: "План 1:50, соединяющий входной двор со средиземноморской аркадой." },
          { title: "Спецификация травертина и бронзы", note: "Слэбы травертина, тёплые известковые выкрасы и бронзовая фурнитура." },
          { title: "Рифлёный дуб и латунный шов 2 мм", note: "Библиотечные панели без видимых наличников." },
          { title: "Анализ тени колоннады", note: "Геометрия арок, защищающая витражи летом и впускающая зимнее солнце." },
          { title: "Разрез винтовой лестницы", note: "Стальной позвоночник в непрерывной минеральной штукатурке." },
          { title: "Узел таделакта и базальта", note: "Бесшовная влагостойкая штукатурка вокруг резной купели." }
        ],
        quote: "«В пять вечера гостиная до сих пор завораживает — известняковые арки ловят свет каньона, словно картина.»",
        quoteAttr: "— Елена и Мартин Сато, владельцы дома в Монтесито",
        specs: [
          "Римский травертин и шлифованный известняк Монтесито",
          "Радиальный европейский дуб и кипарисовые балки",
          "Минеральная известковая штукатурка и песочный таделакт",
          "Скрытый свет 2200K · Нелакированная состаренная латунь",
          "450 м² вилла · 148 м² арочная лоджия"
        ],
        nextLabel: "Kissa Mori — Японская деревянная архитектура →"
      }
    },

    "kissa-mori": {
      uz: {
        highlights: [
          "<strong>Yapon Machiya</strong> va hinoki engawa me’morchiligi",
          "Kuydirilgan yakisugi kedr va dudlangan eman duradgorligi",
          "Yarim shaffof tut qog‘ozidan shoji pardalari",
          "Mox va zarang bog‘li hovli o‘tishi"
        ],
        disciplines: ["Yapon yog‘och me’morchiligi", "Mixsiz yog‘och birikmalar", "Akustik tinglash xonasi dizayni"],
        engagement: ["11 oy · Nakagyo tumani, Kioto", "Bosh me’mor: Marienna Alden"],
        lead: "Kiotoning tarixiy machiya ko‘chasida joylashgan Kissa Mori an’anaviy <span class=\"italic-accent\">yapon hinoki birikmalari, kuydirilgan yakisugi kedri va shoji yorug‘ligini</span> 16 o‘rinli tinglash maskanida birlashtiradi.",
        body1: "1912-yilgi yog‘och uy o‘nlab yillar davomida namlik, bog‘ havosini to‘sgan gipsokarton va eski to‘sinlar ustidagi sovuq chiroqlardan aziyat chekkan edi.",
        body2: "Kioto miyadaiku ustalari bilan asl karkasni tikladik, mox bog‘iga qaragan hinoki ayvonini qayta qurdik va ichki tinglash zalini akustik kedr bilan sozladik.",
        gallery: [
          { title: "Hinoki ayvoni va mox bog‘i", sub: "Tiklangan Kioto yog‘och karkasli hovli o‘tishi" },
          { title: "Kuydirilgan yakisugi machiya fasadi", sub: "An’anaviy koushi panjarasi va ho‘l slanets" },
          { title: "Shoji parda va tatami maskani", sub: "Qo‘lda yasalgan vashi qog‘ozi va tokonoma" },
          { title: "Vinil tinglash zali", sub: "Dudlangan eman bar va 2200K yorug‘lik" },
          { title: "Yog‘och birikma va hovli rejalari", sub: "1:20 ken-modul ustunlar rejasi" },
          { title: "Kedr o‘yma va yashirin chok", sub: "Yelimsiz yapon yog‘och hunarmandchiligi" },
          { title: "Kioto yog‘och va tosh palitrasi", sub: "Kuydirilgan kedr, bazalt va vashi" }
        ],
        thesis: "Bir asrlik uyda zamonaviy gipsokarton qo‘llash o‘rniga, <span class=\"italic-span\">hinoki yog‘och ritmi, shoji nuri va bog‘ sukunatini</span> yagona me’moriy tilga aylantirdik.",
        beforeHeading: "Yopilgan bog‘ va aks-sado beruvchi devorlar",
        beforeCopy: "1980-yillardagi alyuminiy panjurlar ichki hovlini yopib, xonalarni nam va shovqinli holga keltirgandi.",
        afterHeading: "Nafas oluvchi engawa va mayin shoji nuri",
        afterCopy: "Suriluvchi yog‘och shoji yo‘llarini tiklash yozgi shabadani va yumshoq bog‘ yorug‘ligini tatamiga qaytardi.",
        metrics: [
          ["178 m²", "Ikki tiklangan machiya xonasi va mox hovlisi"],
          ["0.38s", "Kedr tinglash zalida sozlangan akustik reverberatsiya"],
          ["1,400", "Dudlangan eman javonlarida saqlanuvchi vinil plastinkalar"],
          ["100%", "Po‘lat kronshteynsiz an’anaviy kedr birikmalari"]
        ],
        phases: [
          {
            heading: "Eski devorlarni olib tashlash va bog‘ni xaritalash",
            summary: "Har bir hinoki ustuni 910 mm ken modulida o‘lchandi va janubiy mox bog‘ini to‘sgan qoplamalar olib tashlandi.",
            specs: [["O‘lchov", "1912-yilgi karkasni lazer bilan o‘lchash"], ["Asosiy yechim", "Engawa ayvonini zarang bog‘iga ochish"], ["Natija", "Tiklangan karkas va drenaj rejasi"]],
            caption: "Ko‘chaga qaragan yakisugi qoplamasi va yog‘och panjaralar."
          },
          {
            heading: "Engawa o‘tishlari va shoji yorug‘ligi",
            summary: "Chuqur soyabonlar va qo‘lda randalangan shoji romlari yomg‘ir tumani va yumshoq yorug‘likni ichkariga o‘tkazadi.",
            specs: [["Derazalar", "Kozo vashi qog‘ozli suriluvchi kedr shoji"], ["Pol", "Keng yog‘ochli hinoki taxtalari"], ["Natija", "Yo‘lak detallari va tom suv zanjiri tadqiqi"]],
            caption: "Nam Kioto moxiga qadam qo‘yuvchi tiklangan kiparis ayvoni."
          },
          {
            heading: "Yakisugi panellari va tatami nisbatlari",
            summary: "Kedr reykalar ortidagi jun kigiz akustikani yutadi, tatami esa yuqori choyxonada qadamlarni yumshatadi.",
            specs: [["Akustika", "Jun qatlamli kuydirilgan sugi kedri"], ["Choyxona", "Kyoma nisbatli tatami va tokonoma ustuni"], ["Natija", "Duradgorlik chizmalari va akustik sinovlar"]],
            caption: "Qo‘lda yopishtirilgan shoji orqali o‘tayotgan tonggi bog‘ nuri."
          },
          {
            heading: "2200K yoritish va topshirish",
            summary: "Yashirin latun chiroqlar qadahlarga va vintaj akustik karnaylarga yumshoq nur taratadi.",
            specs: [["Yoritish", "Shiftda ko‘rinuvchi nuqtalarsiz yashirin chiziqlar"], ["Duradgorlik", "5,4 metrlik yaxlit dudlangan eman bar"], ["Topshirish", "Yog‘och moylash va vashi almashtirish jadvali"]],
            caption: "Iliq kahrabo yorug‘ligida tayyor kechki tinglash maskani."
          }
        ],
        artifacts: [
          { title: "Engawa ayvoni va mox bog‘i o‘qi", note: "Ichki tatami harakatini bog‘ toshlari bilan bevosita bog‘lovchi yog‘och yo‘lak." },
          { title: "Kuydirilgan yakisugi va slanets kirish", note: "Fasaddagi ob-havoga chidamli karbonlashtirilgan kedr taxtalar." },
          { title: "Shoji kumiko panjarasi va tokonoma", note: "Qo‘lda randalangan hinoki romlar va tabiiy po‘stloqli kedr ustun." },
          { title: "Akustik yog‘och shift va eman bar", note: "Tinglash xonasidagi aks-sadoni yo‘qotuvchi pog‘onali kedr panellar." },
          { title: "Ken-to‘r konstruktiv ustunlar o‘lchovi", note: "Asl to‘sinlarning 100% ini saqlab qolgan birikma xaritasi." },
          { title: "Kedr, bazalt va vashi palitrasi", note: "Tuproq pigmentli suvoq, kuydirilgan yog‘och va bronza namunalar." }
        ],
        quote: "“Shojini nam mox bog‘iga ochib, kechqurun dudlangan eman xonasi iliganda — barchasi abadiy tuyuladi.”",
        quoteAttr: "— Kenji Takahashi, Kiotodagi uy egasi",
        specs: [
          "Kioto bazalt plitalari, granit toshlar va tatami",
          "Kuydirilgan yakisugi kedri, hinoki kiparisi va dudlangan eman",
          "Qo‘lda surtilgan jarakumo tuproq suvoqi va kozo vashi",
          "Kedr reykalar ortida 2000K yashirin latun chiroqlar",
          "178 m² tiklangan machiya va tinglash hovlisi"
        ],
        nextLabel: "Ojai Farmhouse — Zamonaviy fermer uyi →"
      },
      ru: {
        highlights: [
          "<strong>Японская матия</strong> и веранда энгава из хиноки",
          "Обожжённый кедр якисуги и копчёный дуб",
          "Полупрозрачные экраны сёдзи из бумаги васи",
          "Выход в сад мха и клёнов"
        ],
        disciplines: ["Японская деревянная архитектура", "Столярка без клея и скоб", "Акустический дизайн зала"],
        engagement: ["11 месяцев · Район Накагё, Киото", "Главный архитектор: Мариенна Олден"],
        lead: "В старинном переулке Киото Kissa Mori объединяет <span class=\"italic-accent\">традиционные соединения хиноки, обожжённый кедр якисуги и свет сёдзи</span> в камерном зале на 16 мест.",
        body1: "Деревянный дом 1912 года десятилетиями страдал от сырости, перегородок из гипсокартона и холодных ламп над балками.",
        body2: "С плотниками миядайку мы восстановили стоечно-балочный каркас, вернули веранду хиноки к саду мха и настроили акустику зала рейками из обожжённого кедра.",
        gallery: [
          { title: "Веранда хиноки и сад мха", sub: "Восстановленный двор киотской матия" },
          { title: "Фасад из кедра якисуги", sub: "Традиционные решётки коуси и влажный сланец" },
          { title: "Экраны сёдзи и чайная татами", sub: "Бумага васи ручной работы и токонома" },
          { title: "Зал винилового прослушивания", sub: "Бар из копчёного дуба и свет 2200K" },
          { title: "Планы соединений и двора", sub: "Сетка колонн кэн 1:20" },
          { title: "Рейки кедра и скрытый паз", sub: "Японская столярка без гвоздей" },
          { title: "Палитра Киото", sub: "Обожжённый кедр, базальт и васи" }
        ],
        thesis: "Вместо гипсокартона внутри векового дома мы превратили <span class=\"italic-span\">ритм хиноки, свет сёдзи и тишину сада</span> в единый язык.",
        beforeHeading: "Закрытый сад и звонкие стены",
        beforeCopy: "Алюминиевые ставни 1980-х отрезали двор, а жёсткая штукатурка искажала звук винила.",
        afterHeading: "Дышащая энгава и рассеянный свет",
        afterCopy: "Восстановленные раздвижные сёдзи вернули прохладу сада и мягкие отражения на татами.",
        metrics: [
          ["178 м²", "Два зала матия и сад мха"],
          ["0.38s", "Настроенное время реверберации в зале"],
          ["1,400", "Виниловых пластинок в дубовых стеллажах"],
          ["100%", "Традиционные соединения без стальных уголков"]
        ],
        phases: [
          {
            heading: "Расчистка перегородок и обмер сада",
            summary: "Каждая колонна хиноки зафиксирована по модулю 910 мм, а синтетические панели сняты.",
            specs: [["Обмер", "Лазерное сканирование каркаса 1912 года"], ["Ход", "Открытие веранды к саду клёнов"], ["Результат", "План каркаса и дренажа двора"]],
            caption: "Уличный фасад из якисуги и деревянные решётки."
          },
          {
            heading: "Веранда энгава и фильтрация света",
            summary: "Глубокие свесы и экраны сёдзи мягко рассеивают свет, изолируя уличный шум.",
            specs: [["Окна", "Раздвижные сёдзи с бумагой кодзо"], ["Пол", "Широкие доски японского кипариса"], ["Результат", "Детали направляющих и водостоков"]],
            caption: "Кипарисовая веранда над влажным мхом Киото."
          },
          {
            heading: "Рейки якисуги и пропорции татами",
            summary: "Шерстяной войлок скрыт за обожжёнными рейками, а татами смягчают шаги.",
            specs: [["Акустика", "Кедр якисуги с подложкой из шерсти"], ["Чайная", "Татами кёма и столб токонома"], ["Результат", "Чертежи столярки и акустические замеры"]],
            caption: "Утренний свет сада сквозь бумагу сёдзи."
          },
          {
            heading: "Подсветка 2200K и сдача проекта",
            summary: "Скрытые латунные линии мягко подсвечивают стекло и винтажную акустику.",
            specs: [["Свет", "Никаких потолочных спотов; скрытые ниши"], ["Столярка", "Цельный бар 5,4 м из копчёного дуба"], ["Сдача", "График ухода за деревом и бумагой"]],
            caption: "Вечерний зал прослушивания в тёплом свете."
          }
        ],
        artifacts: [
          { title: "Ось веранды энгава и сада", note: "Деревянная галерея, соединяющая татами с садовыми камнями." },
          { title: "Обожжённый якисуги и сланец", note: "Карбонизированный кедр, защищающий фасад от непогоды." },
          { title: "Решётка кумико и токонома", note: "Ручное строгание хиноки и кедровый столб." },
          { title: "Акустический потолок и дубовый бар", note: "Ступенчатые баффлы, гасящие стоячие волны." },
          { title: "Сетка колонн кэн", note: "Сохранены 100% подлинных несущих балок." },
          { title: "Палитра кедра, базальта и васи", note: "Земляная штукатурка, дерево и бронзовая фурнитура." }
        ],
        quote: "«Когда сёдзи открыты к влажному мху, а зал из дуба согревается к вечеру — это вне времени.»",
        quoteAttr: "— Кенджи Такахаши, владелец в Киото",
        specs: [
          "Базальт Киото, садовый гранит и татами",
          "Обожжённый кедр якисуги, хиноки и копчёный дуб",
          "Земляная штукатурка дзяракумо и бумага васи",
          "Скрытые латунные линии 2000K за рейками кедра",
          "178 м² матия и внутренний двор"
        ],
        nextLabel: "Ojai Farmhouse — Современный фермерский дом →"
      }
    },

    "ojai-farmhouse": {
      uz: {
        highlights: [
          "<strong>Zamonaviy fermer uyi</strong> majmuasi (Oxay vodiysi)",
          "“Architectural Digest ’25” nashrida yoritilgan",
          "Qayta ishlangan Duglas archa fermalari",
          "Rux tom va sovuntosh oshxona"
        ],
        disciplines: ["Zamonaviy fermer uyi me’morchiligi", "Yog‘och ferma konstruksiyasi", "Maxsus oshxona va duradgorlik"],
        engagement: ["15 oy · Oxay vodiysi, Kaliforniya", "Bosh me’mor: Marienna Alden"],
        lead: "To‘rt akr o‘tloq va qadimiy emanlar orasida joylashgan bu <span class=\"italic-accent\">zamonaviy fermer uyi</span> oq taxta fasad, archa fermalari va sovuntosh barqarorligini birlashtiradi.",
        body1: "Mijozlar sun’iy rustik ombor emas, balki issiq yozda salqin ayvon va baland to‘sinlar ostida iliq o‘choqqa ega halol Kaliforniya uyini istashdi.",
        body2: "Shishali yo‘lak bilan bog‘langan ikkita rux tomli bino qurib, katta zalni qora po‘lat ravoqli eshiklar orqali tosh terassalarga ochdik.",
        gallery: [
          { title: "Fermer uyi majmuasi", sub: "Mat qora rux tom va dala gullari terassasi" },
          { title: "Baland fermali katta zal", sub: "Duglas archa to‘sinlari va sovuntosh orol" },
          { title: "Bog‘ dahlizi va g‘isht yo‘lak", sub: "Oq taxta devor va oq eman o‘rindiq" },
          { title: "Mehmonlar studiyasi va zaytun hovli", sub: "Bog‘ga ochiluvchi ohakli ravoqlar" },
          { title: "Oq eman omborxona detali", sub: "Chorak-kesimli shkaf va latun furnitura" },
          { title: "Tom va majmua kesimlari", sub: "Yo‘lak va ferma geometriyasi chizmalari" },
          { title: "Fermer uyi materiallar jadvali", sub: "Sovuntosh, g‘isht, latun va oq eman" }
        ],
        thesis: "Haqiqiy zamonaviy fermer uyi bezak bilan emas, <span class=\"italic-span\">tik tom geometriyasi, chuqur soyabonlar va halol tosh-yog‘och tuzilmasi</span> bilan qadr topadi.",
        beforeHeading: "Yozgi jazirama va oddiy quti shakl",
        beforeCopy: "Oddiy suvoqli uylar quyosh issig‘ini ushlab qolib, ichki xonalarni tog‘ manzarasi va shabadadan uzib qo‘yadi.",
        afterHeading: "Ulangan ombor tomlari va shamolli ayvon",
        afterCopy: "Yotoqxona va katta zalni ikkita bino o‘rtasida bo‘lish samimiy nisbatni saqlab, tabiiy shamollatishni ta’minlaydi.",
        metrics: [
          ["380 m²", "Asosiy uy, yo‘lak va mehmonlar ombori"],
          ["6.7 m", "Duglas archa fermalari bilan shift balandligi"],
          ["1.2 m", "Yozgi po‘lat eshiklarni soyalovchi chuqur karniz"],
          ["100%", "Tabiiy sovuntosh, eman, g‘isht va ohakli bo‘yoq"]
        ],
        phases: [
          {
            heading: "Topatopa tog‘lariga qaratilgan ikkita bino",
            summary: "Asosiy o‘q quyosh botishidagi qoyalarga yo‘naltirilib, kechki ovqatlanish terassasi shamoldan himoyalandi.",
            specs: [["Reja", "Shishali yo‘lak bilan bog‘langan ikkita hajm"], ["Tashqi qoplama", "Ohaklangan kedr va qora rux tom"], ["Natija", "Bosh reja va tog‘ manzarali fasadlar"]],
            caption: "Quruq terilgan tosh terassalar ustidagi fermer uyi majmuasi."
          },
          {
            heading: "Ochiq Duglas archa fermalari",
            summary: "Oregon ko‘prik yog‘ochlaridan tayyorlangan fermalar oshxona va kamin ustida ochiq qoldirildi.",
            specs: [["Konstruksiya", "Qo‘lda mahkamlangan archa fermalari"], ["Kamin", "Ohaklangan g‘isht mo‘ri"], ["Natija", "Yog‘och ishchi chizmalari va po‘lat tugunlar"]],
            caption: "Ohaklangan kamin va po‘lat ravoqli baland zal."
          },
          {
            heading: "Bog‘ dahlizi, g‘isht va sovuntosh",
            summary: "Har kungi qishloq hayoti uchun kirish qismi mumlangan g‘isht va qalin eman o‘rindiq bilan jihozlandi.",
            specs: [["Pol", "Muhrlangan qo‘l mehnati terrakota g‘isht"], ["Oshxona", "Silliqlangan Virjiniya sovuntoshi"], ["Natija", "Eman o‘rindiq va oshxona chizmalari"]],
            caption: "Po‘lat derazalardan g‘isht polga tushayotgan quyosh."
          },
          {
            heading: "Studiya qanoti va botanika hovlisi",
            summary: "Mehmonlar ombori zaytun bog‘lariga ochiluvchi ravoqli teshiklar bilan yakunlandi.",
            specs: [["Furnitura", "Qoraytirilgan temir va laksiz latun"], ["Landshaft", "Lavanda, shag‘al yo‘lak va mahalliy eman"], ["Topshirish", "Mavsumiy tosh va yog‘och parvarish qo‘llanmasi"]],
            caption: "Studiya omborini yangi zaytun daraxtlari bilan bog‘lovchi ravoqlar."
          }
        ],
        artifacts: [
          { title: "Ulangan bino va terassa rejasi", note: "Tashqi ovqatlanish joyini himoyalash uchun yotoqxonani perpendikulyar joylashtirish." },
          { title: "Qayta ishlangan archa ferma kesimi", note: "Katta zalda ortiqcha gips qoplamasiz 1:10 konstruktiv detallar." },
          { title: "Taxta devorli dahliz va g‘isht kirish", note: "Bog‘ga qaragan derazalar ostida shamollatiluvchi o‘rindiq." },
          { title: "Tom qiyaligi va yo‘lak kesimlari", note: "Ravoqli derazalarga moslashtirilgan 9:12 rux tom chiziqlari." },
          { title: "Sovuntosh, g‘isht va zig‘ir doskasi", note: "Tabiat, bog‘ va oilaviy uchrashuvlar uchun chidamli yuzalar." },
          { title: "Omborxona duradgorligi", note: "Yashirin ilgaklar ortidagi poldan-shiftgacha eman saqlash joyi." }
        ],
        quote: "“Ravoqli po‘lat eshiklarni o‘tloqqa ochganimizda, butun uy shuvoq va eman shabadasi bilan to‘ladi.”",
        quoteAttr: "— Rebekka va Tomas Bak, Oxay vodiysi uyi egalari",
        specs: [
          "Virjiniya sovuntoshi, dala toshi va terrakota g‘isht",
          "Qayta ishlangan Duglas archasi va oqartirilgan eman",
          "Ohaklangan taxta fasad va mineral suvoq",
          "Mat qora rux tom va quyma temir chiroqlar",
          "380 m² majmua · 4 akr o‘tloq"
        ],
        nextLabel: "Ventura Ridge — O‘rta asr modernizmi →"
      },
      ru: {
        highlights: [
          "<strong>Современный фермерский дом</strong> в долине Охай",
          "Публикация в «Architectural Digest ’25»",
          "Стропильные фермы из дугласовой пихты",
          "Цинковая кровля и кухня из мыльного камня"
        ],
        disciplines: ["Фермерская архитектура", "Конструкция деревянных ферм", "Кухня и авторская столярка"],
        engagement: ["15 месяцев · Долина Охай, Калифорния", "Главный архитектор: Мариенна Олден"],
        lead: "На четырёх акрах луга и старых дубов эта <span class=\"italic-accent\">современная фермерская усадьба</span> объединяет белёные фасады, фермы из пихты и долговечность мыльного камня.",
        body1: "Владельцам нужен был не декоративный сарай, а честные калифорнийские пропорции: тенистые веранды летом и тёплый очаг под высокими балками.",
        body2: "Два объёма под чёрной цинковой кровлей соединены стеклянной галереей и раскрываются арочными стальными дверями к каменным террасам.",
        gallery: [
          { title: "Двухскатный фермерский комплекс", sub: "Матовый чёрный цинк и луговая терраса" },
          { title: "Зал со стропильными фермами", sub: "Балки дугласовой пихты и стеатит" },
          { title: "Прихожая и кирпичный пол", sub: "Вагонка и встроенная дубовая скамья" },
          { title: "Гостевая студия и оливковый двор", sub: "Известковые арки к саду" },
          { title: "Деталь дубовой кладовой", sub: "Радиальный дуб и латунь" },
          { title: "Разрезы кровли и галереи", sub: "Геометрия стропильных ферм" },
          { title: "Палитра усадьбы", sub: "Мыльный камень, кирпич, латунь и дуб" }
        ],
        thesis: "Достоинство современного фермерского дома рождается из <span class=\"italic-span\">крутых скатов, глубоких свесов и честного камня с деревом</span>.",
        beforeHeading: "Летний перегрев и безликая коробка",
        beforeCopy: "Типовые дома удерживают полуденный жар и отрезают интерьер от гор и бриза.",
        afterHeading: "Связанные объёмы и сквозная веранда",
        afterCopy: "Разделение спален и гостиной сохраняет камерный масштаб и естественную тягу воздуха.",
        metrics: [
          ["380 м²", "Главный дом, галерея и гостевой сарай"],
          ["6.7 м", "Высота в коньке под фермами из пихты"],
          ["1.2 м", "Глубокие свесы, затеняющие витражи"],
          ["100%", "Природный стеатит, дуб, кирпич и известь"]
        ],
        phases: [
          {
            heading: "Посадка двух объёмов напротив гор",
            summary: "Ось дома ориентирована на закатные склоны, а обеденная терраса закрыта от ветра.",
            specs: [["План", "Два объёма со стеклянной галереей"], ["Фасад", "Белёный кедр и чёрный цинк"], ["Результат", "Генплан и видовые фасады"]],
            caption: "Усадьба над террасами сухой каменной кладки."
          },
          {
            heading: "Открытые фермы из дугласовой пихты",
            summary: "Фермы из восстановленных балок оставлены открытыми над кухней и очагом.",
            specs: [["Конструкция", "Фермы на деревянных нагелях"], ["Очаг", "Белёный кирпичный дымоход"], ["Результат", "Рабочие чертежи ферм и узлов"]],
            caption: "Сводчатый зал с очагом и стальными арками."
          },
          {
            heading: "Садовая прихожая, кирпич и стеатит",
            summary: "Для загородной жизни вход облицован вощёным кирпичом и дополнен дубовой скамьёй.",
            specs: [["Пол", "Ручная терракотовая ёлочка"], ["Кухня", "Тёмный шлифованный стеатит"], ["Результат", "Пакет чертежей прихожей и кухни"]],
            caption: "Солнце на кирпичной кладке сквозь стальные окна."
          },
          {
            heading: "Гостевое крыло и ботанический двор",
            summary: "Гостевой сарай открывается известковыми арками в оливковые посадки.",
            specs: [["Фурнитура", "Кованое железо и нелакированная латунь"], ["Ландшафт", "Лаванда, гравий и местные дубы"], ["Сдача", "Сезонное руководство по уходу"]],
            caption: "Арочные двери, связывающие студию с оливками."
          }
        ],
        artifacts: [
          { title: "План связанных объёмов", note: "Спальный корпус поставлен перпендикулярно для защиты террасы." },
          { title: "Разрез стропильной фермы", note: "Деталировка 1:10 без коробов из гипсокартона." },
          { title: "Вагонка и кирпичный вход", note: "Вентилируемая скамья под окнами в сад." },
          { title: "Уклон кровли и галерея", note: "Пропорции цинковой крыши 9:12." },
          { title: "Борд стеатита, кирпича и льна", note: "Практичные природные фактуры для загородной жизни." },
          { title: "Столярка кладовой", note: "Высокие дубовые шкафы на скрытых петлях." }
        ],
        quote: "«Каждый раз, когда мы распахиваем арки к лугу, дом наполняется запахом шалфея и дуба.»",
        quoteAttr: "— Ребекка и Томас Бак, владельцы в долине Охай",
        specs: [
          "Виргинский стеатит, полевой камень и кирпич",
          "Восстановленная дугласова пихта и белёный дуб",
          "Белёная доска и минеральная штукатурка",
          "Матовый чёрный цинк и кованые светильники",
          "380 м² усадьба · 4 акра луга"
        ],
        nextLabel: "Ventura Ridge — Модернизм середины века →"
      }
    },

    "ventura-ridge": {
      uz: {
        highlights: [
          "<strong>1964-yil o‘rta asr modernizmi</strong> qiyalik uyi",
          "Sekvoyya yog‘ochli muallaq shift",
          "Naqshli beton blokli kirish hovlisi",
          "Monolit travertin oshxona va yong‘oq devor"
        ],
        disciplines: ["O‘rta asr modernizmini tiklash", "Ustun-to‘sin konstruksiyasini sozlash", "Terazzo va yong‘oq duradgorligi"],
        engagement: ["10 oy · Silver Lake, Los-Anjeles", "Bosh me’mor: Marienna Alden"],
        lead: "Silver Lake qiyaliklarida joylashgan bu 1964-yil uyi <span class=\"italic-accent\">o‘rta asr modernizmi aniqligi, sekvoyya shiftlari va dara oynalarini</span> haykaltaroshlik travertin oshxonasi bilan tiklaydi.",
        body1: "Ellik yil ichida noto‘g‘ri ta’mirlar asl sekvoyya shiftini bo‘yab yuborgan, naqshli beton hovlini yopgan va oshxonani og‘ir shkaflar bilan to‘ldirgandi.",
        body2: "Sekvoyya to‘sinlarini asalrang tabiiy holatiga qaytardik, beton blokli hovlini tikladik, krem rang terazzo quyib, to‘rt tonnali travertin orol o‘rnatdik.",
        gallery: [
          { title: "Muallaq ustun-to‘sinli pavilyon", sub: "Tiklangan 1964-yil sekvoyya shifti" },
          { title: "Naqshli beton kirish hovlisi", sub: "Tonggi soya ekrani va agavalar" },
          { title: "Travertin oshxona bloki", sub: "Yashirin yong‘oq eshikli duradgorlik" },
          { title: "Yong‘oq va latun soya chiziq", sub: "O‘rnatilgan Hi-Fi komod detali" },
          { title: "Konstruktiv modul rejasi", sub: "2,4 m ustun-to‘sin ritmi chizmalari" },
          { title: "Yorug‘ galereya maydonchasi", sub: "Yuqori terassadan pastki studiyaga o‘tish" },
          { title: "Sekvoyya, terazzo va yong‘oq jadvali", sub: "1960-yillar iliq palitrasi" }
        ],
        thesis: "Modernizm uyini sovuq muzeyga aylantirish o‘rniga, <span class=\"italic-span\">asl yog‘och konstruksiya geometriyasini vaqtga chidamli tosh vazni bilan</span> uyg‘unlashtirdik.",
        beforeHeading: "Bo‘yalgan shiftlar va yopiq oshxona",
        beforeCopy: "Og‘ir bo‘yoq to‘sinlar ritmini yo‘qotgan, yuqori shkaflar esa dara shom manzarasini to‘sgandi.",
        afterHeading: "Tiklangan sekvoyya va uzluksiz shisha ufq",
        afterCopy: "Texnikani yong‘oq eshiklar ortiga yashirish kirishdan jarlik ufqi tomon uzluksiz shift tekisligini qaytardi.",
        metrics: [
          ["316 m²", "Yuqori shisha pavilyon va muallaq terassa"],
          ["3.7 t", "Maxsus Rim travertini oshxona monoliti"],
          ["2.4 m", "Qat’iy 1964-yil ustun-to‘sin moduli"],
          ["270°", "Burchaksiz shisha orqali dara manzarasi"]
        ],
        phases: [
          {
            heading: "Asl yog‘och to‘sinlar va oyna chiziqlarini tiklash",
            summary: "Lazer tekshiruvi po‘lat tortqichlarni tasdiqladi va sekvoyya taxtalari bo‘yoqdan tozalandi.",
            specs: [["O‘lchov", "Muallaq po‘lat ramka tekshiruvi"], ["Shift", "Quruq muz bilan tozalangan sekvoyya"], ["Natija", "To‘sin va yashirin yoritish rejasi"]],
            caption: "Shom chiziqlarini ramkalovchi bronza-shisha burchak oynalari."
          },
          {
            heading: "Naqshli beton blokli hovlini tiklash",
            summary: "Sahro modernizmidan ilhomlanib, ko‘cha shovqinini to‘suvchi geometrik bloklar quyildi.",
            specs: [["Ekran", "Oq sementli beton bloklar devori"], ["Ko‘kalamzor", "Agava, kaktus va shag‘al yo‘lak"], ["Natija", "1:10 poydevor va blok chizmalari"]],
            caption: "Tiklangan 1960-yillar kirish yo‘lagidagi soya o‘yini."
          },
          {
            heading: "Travertin va yong‘oq oshxona o‘zagini o‘rnatish",
            summary: "Yong‘oq eshiklar texnikani yashirib, travertin orolni haykaltaroshlik massasiga aylantiradi.",
            specs: [["Orol", "Chekkalari muallaq Rim travertini"], ["Shkaflar", "Yashirin tutqichli Amerika yong‘og‘i"], ["Natija", "Tosh ko‘tarish rejasi va duradgorlik paketi"]],
            caption: "Iliq dara yorug‘ligidagi yaxlit oshxona o‘zagi."
          },
          {
            heading: "Terazzo jilosi, vintaj mebel va yoritish",
            summary: "Olmos bilan jilolangan terazzo vintaj kreslolar va kechki ko‘zgulanmaydigan chiroqlar bilan uchrashadi.",
            specs: [["Yoritish", "Shishada aks etmaydigan yashirin chiroqlar"], ["Matolar", "Jun bukle, konyak teri va vintaj kilim"], ["Topshirish", "Tosh va me’moriy saqlash dosyesi"]],
            caption: "Terazzo va iliq sekvoyyani muvozanatlovchi material jadvali."
          }
        ],
        artifacts: [
          { title: "Muallaq terassa va to‘sin to‘ri rejasi", note: "Deraza romlari va kamin markazini belgilovchi 2,4 m modul." },
          { title: "Beton blokli hovli fasadi", note: "Ko‘chani to‘sib, qishki quyoshni kirituvchi panjara balandligi." },
          { title: "Yashirin yong‘oq oshxona o‘zagi", note: "To‘rt tonnali tosh orol atrofidagi suriluvchi eshiklar." },
          { title: "Terazzo, travertin va sekvoyya jadvali", note: "Qiyalik ranglariga moslashtirilgan tosh terazzo aralashmasi." },
          { title: "Po‘lat tortqich va tom kesimi", note: "1960-yillar yupqa tom chekkasini saqlovchi yashirin detallar." },
          { title: "Hi-Fi komod va latun chok", note: "Vintaj kuchaytirgichlar uchun shamollatiluvchi yong‘oq mebel." }
        ],
        quote: "“Sekvoyya shiftlarimiz ostidan dara tumani ko‘tarilganda, uy ham o‘tkir, ham nihoyatda iliq tuyuladi.”",
        quoteAttr: "— Devid va Priya Patel, Silver Lake uyi egalari",
        specs: [
          "Quyma krem terazzo va Rim travertini",
          "Tiklangan sekvoyya va Amerika qora yong‘og‘i",
          "Naqshli oq sement blok va daryo toshi",
          "To‘q bronza burchak oyna va yumshoq osma chiroqlar",
          "316 m² qiyalikdagi ustun-to‘sinli qarorgoh"
        ],
        nextLabel: "Bixby Bluff — Qoyadagi beton me’morchiligi →"
      },
      ru: {
        highlights: [
          "<strong>Модернизм 1964 года</strong> на склоне каньона",
          "Консольный потолок из секвойи",
          "Входной двор из узорчатых бетонных блоков",
          "Монолитная кухня из травертина и стена из ореха"
        ],
        disciplines: ["Реставрация модернизма", "Настройка стоечно-балочного каркаса", "Терраццо и ореховая столярка"],
        engagement: ["10 месяцев · Сильвер-Лейк, Лос-Анджелес", "Главный архитектор: Мариенна Олден"],
        lead: "На крутом гребне Сильвер-Лейк этот дом 1964 года возвращает <span class=\"italic-accent\">ясность модернизма, потолки из секвойи и панорамные стёкла</span> рядом со скульптурным островом из травертина.",
        body1: "За полвека ремонты закрасили секвойю, замуровали двор из блоков и перегрузили кухню верхними шкафами.",
        body2: "Мы очистили балки до медового оттенка, восстановили перфорированный двор, залили светлое терраццо и установили монолитный остров.",
        gallery: [
          { title: "Консольный павильон над каньоном", sub: "Восстановленный потолок из секвойи" },
          { title: "Двор из узорчатых блоков", sub: "Геометрический экран тени и агавы" },
          { title: "Кухонный блок из травертина", sub: "Карманные двери из ореха" },
          { title: "Орех и латунный шов", sub: "Встроенная Hi-Fi консоль" },
          { title: "Сетка конструктивных модулей", sub: "Шаг балок 2,4 м" },
          { title: "Светлая галерейная площадка", sub: "Связь террасы со студией" },
          { title: "Палитра секвойи и терраццо", sub: "Тёплый модернизм 1960-х" }
        ],
        thesis: "Вместо стерильного музея мы соединили <span class=\"italic-span\">подлинную геометрию балок с весом природного камня</span>.",
        beforeHeading: "Закрашенные потолки и закрытая кухня",
        beforeCopy: "Тяжёлая краска скрыла ритм стропил, а шкафы перекрыли вид на закатный каньон.",
        afterHeading: "Открытая секвойя и стеклянный горизонт",
        afterCopy: "Скрытие техники в ореховых нишах вернуло непрерывную плоскость потолка до самого обрыва.",
        metrics: [
          ["316 м²", "Верхнего павильона и консольной палубы"],
          ["3.7 т", "Остров из итальянского травертина"],
          ["2.4 м", "Строгий шаг балок 1964 года"],
          ["270°", "Панорамный обзор через угловое стекло"]
        ],
        phases: [
          {
            heading: "Очистка секвойи и линий остекления",
            summary: "Проверка стальных связей позволила снять краску со всей потолочной доски.",
            specs: [["Обмер", "Инспекция консольной рамы"], ["Потолок", "Очистка секвойи сухим льдом"], ["Результат", "План балок и скрытого света"]],
            caption: "Угловое остекление в бронзе на закате."
          },
          {
            heading: "Восстановление двора из бетонных блоков",
            summary: "Отлиты геометрические блоки, защищающие вход и рисующие тени на терраццо.",
            specs: [["Экран", "Стена из белого бетонного блока"], ["Сад", "Агавы, кактусы и гравий"], ["Результат", "Чертежи фундаментов 1:10"]],
            caption: "Геометрия теней на входной дорожке."
          },
          {
            heading: "Ядро кухни из травертина и ореха",
            summary: "Складные двери из ореха прячут технику, оставляя остров скульптурным центром.",
            specs: [["Остров", "Консольный римский травертин"], ["Шкафы", "Американский орех со скрытыми ручками"], ["Результат", "Схема монтажа камня и столярки"]],
            caption: "Цельное кулинарное ядро в свете каньона."
          },
          {
            heading: "Полировка терраццо и свет без бликов",
            summary: "Алмазная шлифовка пола сочетается с винтажным орехом и тёплыми светильниками.",
            specs: [["Свет", "Экранированные точки без отражений"], ["Текстиль", "Шерсть букле, кожа и килим"], ["Сдача", "Досье по сохранению дома и камня"]],
            caption: "Баланс прохладного терраццо и тёплой секвойи."
          }
        ],
        artifacts: [
          { title: "План консольной палубы", note: "Модуль 2,4 м, задающий ритм окон и очага." },
          { title: "Фасад двора из блоков", note: "Высота экрана закрывает улицу и пропускает зимнее солнце." },
          { title: "Скрытое ореховое ядро кухни", note: "Раздвижные двери вокруг каменного острова." },
          { title: "Палитра терраццо и травертина", note: "Речная галька в цвет песчаника и склонов." },
          { title: "Скрытый стальной узел крыши", note: "Сохраняет тонкую кромку кровли 1960-х." },
          { title: "Вентилируемая Hi-Fi консоль", note: "Ореховая решётка для лампового усилителя." }
        ],
        quote: "«Когда туман поднимается по каньону под секвойей, дом кажется одновременно чётким и удивительно тёплым.»",
        quoteAttr: "— Дэвид и Прия Патель, владельцы в Сильвер-Лейк",
        specs: [
          "Кремовое терраццо и римский травертин",
          "Старая секвойя и американский орех",
          "Перфорированный белый блок и речной камень",
          "Угловое бронзовое остекление и тёплый свет",
          "316 м² дом на склоне"
        ],
        nextLabel: "Bixby Bluff — Прибрежный бетон →"
      }
    },

    "bixby-bluff": {
      uz: {
        highlights: [
          "<strong>Qoyadagi beton</strong> muallaq me’morchilik",
          "1,088 kg qo‘lda o‘yilgan vulqon bazalt vanna",
          "Suv o‘tkazmaydigan Marokash qumli tadelakt devorlar",
          "Bronza romli okean ufqi oynalari"
        ],
        disciplines: ["Qoya betoni me’morchiligi", "Tadelakt nam xonalar hunari", "Dengizga chidamli bronza oynalar"],
        engagement: ["16 oy · Big Sur, Kaliforniya", "Bosh me’mor: Marienna Alden"],
        lead: "1-shosse ustidagi Tinch okeani tumanida muallaq turgan Bixby Bluff <span class=\"italic-accent\">qolipli beton, vulqon bazalti va silliqlangan qumli tadelaktni</span> birlashtiradi.",
        body1: "Oddiy gipsokarton va bo‘yoq Big Sur sho‘r tumanida bir necha qishdayoq ko‘chib tushadi.",
        body2: "Qirg‘oq qanotini qoya asosiga mahkamlangan archa qolipli betondan quydik, hammomni zaytun-sovunli tadelakt bilan qopladik va bronza terassa chiqardik.",
        gallery: [
          { title: "Qolipli beton qoya konsoli", sub: "Tinch okeani tumani ustida kechki kamin aksi" },
          { title: "O‘yilgan bazalt hammom", sub: "Yetti qatlamli qumli tadelakt va ufq" },
          { title: "Himoyalangan yog‘och va tosh salon", sub: "Shamolga yopiq kamin dam olish xonasi" },
          { title: "Dengizga chidamli tosh va bronza", sub: "Bazalt, slanets, tadelakt va xom eman" },
          { title: "Qoya tayanchlari rejalari", sub: "1:50 konstruktiv jarlik kesimi" },
          { title: "Tuzga chidamli oq eman", sub: "Moylangan eman va dengiz latuni" },
          { title: "Ichki yorug‘lik atriumi", sub: "Shamolga yopiq tabiiy yorug‘lik qudug‘i" }
        ],
        thesis: "Tuzli havoga qarshi sun’iy qoplama ishlatish o‘rniga, uyni <span class=\"italic-span\">quyma beton, bazalt va tadelaktga</span> tayandirdik.",
        beforeHeading: "Zanglagan romlar va namlikdan shikastlangan devor",
        beforeCopy: "Og‘ir vinil derazalar manzarani bo‘lib tashlagan, okean namligi esa bo‘yoqni ko‘chirgandi.",
        afterHeading: "Qoyaga mahkamlangan massa va tadelakt boshpana",
        afterCopy: "Chuqur beton soyabonlar bo‘ronni sokin me’moriy manzaraga aylantiradi, suvoq esa bug‘ bilan yanada chuqurlashadi.",
        metrics: [
          ["246 m²", "Beton konsol va alohida hammom pavilyoni"],
          ["1,088 kg", "Tomdan oldin kran bilan qo‘yilgan bazalt vanna"],
          ["7 qatlam", "Daryo toshi bilan silliqlangan tadelakt"],
          ["217 km/s", "Shamolga chidamli bronza deraza romlari"]
        ],
        phases: [
          {
            heading: "Beton qoziqlar va yog‘och qolipli quyish",
            summary: "Chuqur qoya burg‘ulash devorlarga tirik yog‘och naqshini muhrlash imkonini berdi.",
            specs: [["Qolip", "Duglas archa taxtali qolipli beton"], ["Oyna", "Termo-uzilgan bronza ramkalar"], ["Natija", "Konsol va qoziq konstruktiv to‘plami"]],
            caption: "Sohil shomida kahrabo kabi porlovchi muallaq terassa."
          },
          {
            heading: "Bazalt vanna va tadelakt nam devorlar",
            summary: "Hammom tomi yopilishidan oldin kran 1088 kg bazalt vannani slanets asosga o‘rnatdi.",
            specs: [["Vanna", "Yaxlit Tinch okeani bazalt bloki"], ["Pardoz", "7 qatlamli suv o‘tkazmaydigan tadelakt"], ["Natija", "Suv nishabi va issiq pol rejasi"]],
            caption: "Choksiz mineral devorlar va okean tumani."
          },
          {
            heading: "Shamolga yopiq yashash o‘zagi",
            summary: "Shisha qoyalardan uzoqroqda eman shiftlar va ohakli kamin tinch akustik boshpana beradi.",
            specs: [["Duradgorlik", "Sekvoyya va moylangan oq eman"], ["Matolar", "Tabiiy jun gilam va Belgiya zig‘iri"], ["Natija", "To‘liq duradgorlik va himoya jadvali"]],
            caption: "Eman to‘sinlar ostidagi himoyalangan kamin maskani."
          },
          {
            heading: "Tungi osmon yoritishi va topshirish",
            summary: "2000K iliq chiroqlar tunda oynada aks etmaydi va qirg‘oq tabiatini bezovta qilmaydi.",
            specs: [["Yoritish", "2000K pastga yo‘naltirilgan yashirin chiroqlar"], ["Furnitura", "Dengiz kremniy bronzasi"], ["Topshirish", "Tadelakt parvarishi va bo‘ron qo‘llanmasi"]],
            caption: "Tuzli tuman sharoitida sinalgan mineral to‘plam."
          }
        ],
        artifacts: [
          { title: "Qoya konsoli va shamol tahlili", note: "Shishani tuz purkashidan himoyalovchi 4,8 m beton soyabon." },
          { title: "Tadelakt suvoq va bazalt vanna", note: "Plitka choksiz, daryo toshi bilan jilolangan hammom devori." },
          { title: "Qoziq va drenaj kesimlari", note: "Issiq pol va bo‘ron suvi oqizish chizmalari." },
          { title: "Slanets, bazalt va bronza jadvali", note: "Sohil granitining yonida qorayuvchi tabiiy yuzalar." },
          { title: "Mumlangan oq eman shkaf", note: "Namlik to‘planishini oldini oluvchi shamollatiluvchi eshiklar." },
          { title: "Atrium yorug‘lik qudug‘i kesimi", note: "Pastki yotoqxonalarga tushki yorug‘lik tushiruvchi beton zina." }
        ],
        quote: "“Qishki shamol terassa ustidan o‘tayotganda bazalt vannadan tumanni kuzatish haftamizning eng sokin soati.”",
        quoteAttr: "— Xanna Lindkvist-Koul, Big Sur uyi egasi",
        specs: [
          "Qolipli beton, vulqon bazalti va qora slanets",
          "Sekvoyya va dengiz moyli oq eman",
          "Zaytun-sovunli Marokash tadelakt suvoqi",
          "Termo-uzilgan bronza romlar va 2000K chiroqlar",
          "246 m² qoya qarorgohi · Big Sur"
        ],
        nextLabel: "Vespera Salon — Tarixiy gumbazli saroy →"
      },
      ru: {
        highlights: [
          "<strong>Прибрежный бетон</strong> на скальной консоли",
          "Резная ванна из базальта весом 1 088 кг",
          "Влагостойкий марокканский таделакт",
          "Бронзовые витражи к океанскому горизонту"
        ],
        disciplines: ["Архитектура на скалах", "Ремесло таделакта", "Морское бронзовое остекление"],
        engagement: ["16 месяцев · Биг-Сур, Калифорния", "Главный архитектор: Мариенна Олден"],
        lead: "Паря над туманами Тихого океана, Bixby Bluff соединяет <span class=\"italic-accent\">дощатый бетон, вулканический базальт и песочный таделакт</span>, созданные для стихии.",
        body1: "Обычный гипсокартон и плитка не выдерживают солёный туман Биг-Сура и быстро теряют вид.",
        body2: "Мы отлили крыло из дощатого бетона на скальных сваях, выполнили ванную в таделакте на оливковом мыле и вынесли бронзовую террасу над водой.",
        gallery: [
          { title: "Бетонная консоль над утёсом", sub: "Отражение очага над вечерним туманом" },
          { title: "Базальтовая купель", sub: "Семь слоёв песочного таделакта и горизонт" },
          { title: "Укрытый каминный салон", sub: "Защищённое от ветра дерево и камень" },
          { title: "Морская палитра камня и бронзы", sub: "Базальт, сланец, таделакт и дуб" },
          { title: "Планы скальных свай", sub: "Конструктивный разрез утёса 1:50" },
          { title: "Устойчивый белый дуб", sub: "Промасленный дуб и морская латунь" },
          { title: "Внутренний световой атриум", sub: "Дневной свет вдали от ветра" }
        ],
        thesis: "Вместо борьбы с солью с помощью синтетики мы опёрли дом на <span class=\"italic-span\">бетон, резной базальт и живой таделакт</span>.",
        beforeHeading: "Коррозия рам и сырой гипсокартон",
        beforeCopy: "Толстый винил дробил вид на океан, а влажность вздувала краску и швы.",
        afterHeading: "Скальная масса и бесшовный таделакт",
        afterCopy: "Глубокие бетонные козырьки превращают шторм в спокойный театр за стеклом.",
        metrics: [
          ["246 м²", "Консольного дома и банного павильона"],
          ["1,088 кг", "Базальтовая ванна, поднятая краном до кровли"],
          ["7 слоёв", "Таделакта, полированного речным камнем"],
          ["217 км/ч", "Ветровая стойкость бронзовых рам"]
        ],
        phases: [
          {
            heading: "Скальные сваи и дощатая опалубка",
            summary: "Бурение в породу позволило отпечатать фактуру пихты прямо на бетонных стенах.",
            specs: [["Опалубка", "Доска из дугласовой пихты"], ["Остекление", "Тёплая архитектурная бронза"], ["Результат", "Комплект свай и консоли"]],
            caption: "Терраса светится янтарём над прибрежными сумерками."
          },
          {
            heading: "Базальтовая купель и стены таделакт",
            summary: "До монтажа кровли кран опустил 1088-килограммовую ванну на сланцевый пол.",
            specs: [["Ванна", "Цельный блок тихоокеанского базальта"], ["Отделка", "7 слоёв влагостойкого таделакта"], ["Результат", "Уклоны и тёплый пол"]],
            caption: "Ни одного шва — чистый минеральный горизонт."
          },
          {
            heading: "Защищённое от ветра ядро",
            summary: "Дубовые свесы и глубокий очаг дают акустический покой в штормовые ночи.",
            specs: [["Столярка", "Секвойя и промасленный белый дуб"], ["Текстиль", "Шерстяные ковры и бельгийский лён"], ["Результат", "Спецификация столярки и защиты"]],
            caption: "Каминное убежище под дубовыми балками."
          },
          {
            heading: "Свет «тёмного неба» и сдача",
            summary: "Строго янтарный свет 2000K не бликует на витражах и бережёт ночное побережье.",
            specs: [["Свет", "Глубокие экраны 2000K без засветки вверх"], ["Фурнитура", "Кремниевая морская бронза"], ["Сдача", "Инструкция по уходу за таделактом"]],
            caption: "Комплект, испытанный солёным туманом."
          }
        ],
        artifacts: [
          { title: "Анализ консоли и ветра", note: "Козырёк 4,8 м защищает стекло от солёных брызг." },
          { title: "Таделакт и базальт", note: "Полированная камнем штукатурка без швов." },
          { title: "Сваи и дренаж", note: "Схемы тёплого пола и ливневого отвода." },
          { title: "Сланец, базальт и бронза", note: "Отделки, благородно темнеющие у океана." },
          { title: "Вентилируемые шкафы из дуба", note: "Жалюзийные фасады против сырости." },
          { title: "Световой колодец атриума", note: "Спокойный полуденный свет в спальнях." }
        ],
        quote: "«Смотреть на туман из базальтовой ванны, пока ветер идёт над террасой, — самый тихий час недели.»",
        quoteAttr: "— Ханна Линдквист-Коул, владелица в Биг-Суре",
        specs: [
          "Дощатый бетон, базальт и чёрный сланец",
          "Секвойя и морской промасленный дуб",
          "Марокканский таделакт на оливковом мыле",
          "Бронзовые рамы и свет 2000K",
          "246 м² резиденция · Биг-Сур"
        ],
        nextLabel: "Vespera Salon — Историческое палаццо →"
      }
    },

    "vespera-salon": {
      uz: {
        highlights: [
          "<strong>1890-yillar Milan saroyi</strong> gumbazli restavratsiyasi",
          "Gumbazlarda nafas oluvchi ohakli bo‘yoq",
          "Rosso Levanto to‘q qizil marmar stollari",
          "Qo‘lda zarblangan latun devor chiroqlari"
        ],
        disciplines: ["Tarixiy gumbazni asrash", "Restoran va vino saloni dizayni", "Maxsus yoritish va marmar stollar"],
        engagement: ["9 oy · Brera tumani, Milan", "Bosh me’mor: Marienna Alden"],
        lead: "Milanning Brera tumanidagi XIX asr g‘isht gumbazlari ichida joylashgan Vespera Salon <span class=\"italic-accent\">tiklangan saroy toshkorligi, marmar va iliq ohakli bo‘yoqni</span> kechki suhbatlar uchun birlashtiradi.",
        body1: "O‘nlab yillar davomida yerto‘la xonasi isitilmaydigan ombor sifatida ishlatilib, aks-sado va sovuq chiroqlar bilan buzilgandi.",
        body2: "Qattiq sement yamoqlarini olib tashlab, gumbazlarni nafas oluvchi ohak bilan bo‘yadik, Rosso Levanto stollari va shamdek iliq latun chiroqlar o‘rnatdik.",
        gallery: [
          { title: "Gumbazli ohaklangan vino saloni", sub: "Tiklangan XIX asr g‘isht ravoqlari" },
          { title: "Orqa kolleksionerlar kutubxonasi", sub: "Ravoqli derazalar va antiqa yong‘oq javonlar" },
          { title: "Hovli g‘isht kirish eshigi", sub: "Tarixiy ohaktosh va po‘lat portal" },
          { title: "Degustatsiya yerto‘lasi zinasi", sub: "Qo‘lda silliqlangan ohaktosh suvoq" },
          { title: "O‘yilgan eman somelye punkti", sub: "Yashirin latun hoshiya va shisha shkaflar" },
          { title: "Akustik va o‘rindiqlar rejalari", sub: "Yashirin shamollatish chizmalari" },
          { title: "Brera tosh va latun palitrasi", sub: "Rosso Levanto, ohak va bronza" }
        ],
        thesis: "Tarixiy gumbazlarni bezash o‘rniga, <span class=\"italic-span\">yuqoriga yo‘naltirilgan sham nuri va to‘q qizil marmarga</span> to‘rt asrlik hunarni ochishga imkon berdik.",
        beforeHeading: "Aks-sadoli ombor va ochiq simlar",
        beforeCopy: "Nafas olmaydigan bo‘yoq g‘ishtlarda namlikni ushlab qolgan, shift chiroqlari esa iliqlikni o‘ldirgandi.",
        afterHeading: "Mikro-akustik suvoq va iliq gumbaz ritmi",
        afterCopy: "Gidravlik ohak suvoqi devorlarni davolab, 2100K latun chiroqlar ravoqlarni yumshoq yoritadi.",
        metrics: [
          ["172 m²", "Qo‘sh gumbazli zal va degustatsiya kutubxonasi"],
          ["48", "Sokin suhbat uchun keng joylashtirilgan o‘rin"],
          ["3,200", "Qoraytirilgan po‘lat va yong‘oq tokchalardagi butilkalar"],
          ["18", "Milan ustalari zarblagan latun devor chiroqlari"]
        ],
        phases: [
          {
            heading: "Nafas oluvchi devorlarni tiklash",
            summary: "Sintetik bo‘yoqlar tozalanib, asl 1890-yillar g‘ishti tabiiy ohakli qorishma bilan yangilandi.",
            specs: [["O‘lchov", "Gumbaz qalinligi va namlik sinovi"], ["Suvoq", "3 qatlamli gidravlik ohak suvoqi"], ["Natija", "Tarixiy asrash va muhandislik rejasi"]],
            caption: "Tiklangan ohaktosh burchaklar va po‘lat portal."
          },
          {
            heading: "Akustik sozlash va 2100K chiroqlar",
            summary: "Akustik ohak aralashmasi shovqinni 40% ga pasaytirib, latun chiroqlar gumbazga iliq nur sochadi.",
            specs: [["Akustika", "Ovoz chastotasiga mos g‘ovakli suvoq"], ["Chiroqlar", "Maxsus yasalgan latun bra"], ["Natija", "Yoritish hisobi va chiroq chizmalari"]],
            caption: "Egri saroy gumbazlarini jonlantiruvchi yumshoq yorug‘lik."
          },
          {
            heading: "Rosso Levanto marmari va stollar",
            summary: "To‘q qizil marmar stollar italyan yasen stullari va orqa degustatsiya xonasi bilan uyg‘unlashadi.",
            specs: [["Marmar", "Liguriya Rosso Levanto marmari"], ["Kutubxona", "Eskirgan yong‘oq va hovli eshiklari"], ["Natija", "Stol va shkaf ishchi chizmalari"]],
            caption: "Tarixiy karnizlar bilan o‘ralgan yopiq degustatsiya xonasi."
          },
          {
            heading: "Somelye punkti va ochilish sozlamasi",
            summary: "O‘yilgan eman panellari uskunalarni yashirib, xizmatni kechki yorug‘likka xalaqit bermaydigan qiladi.",
            specs: [["Xizmat", "Eman ichiga yashirilgan sovutgichlar"], ["Pol", "Qayta ishlangan Pietra Serena toshlari"], ["Topshirish", "Yoritish sahnalari va marmar parvarishi"]],
            caption: "Xizmat mebelini ko‘zdan yashiruvchi latun soya chiziq."
          }
        ],
        artifacts: [
          { title: "Akustik ohak gumbaz spetsifikatsiyasi", note: "Shovqinni yutib, sham nurini aks ettiruvchi mineral suvoq." },
          { title: "Hovli ravoqi asrash tadqiqi", note: "Tarixiy toshlarni hujjatlashtirish va po‘lat eshik o‘rnatish." },
          { title: "Yong‘oq degustatsiya kutubxonasi", note: "Latun narvon va qo‘rg‘oshinli derazali tokchalar." },
          { title: "Ikki kishilik stollar va akustika rejasi", note: "Past gumbazlar ostida xizmat yo‘laklarini optimallashtirish." },
          { title: "Rosso Levanto va latun palitrasi", note: "To‘q qizil marmar bilan patinali latun uyg‘unligi." },
          { title: "Yashirin xizmat punkti detali", note: "Kofe mashinalari va sovutgichlarni yashiruvchi eman panellar." }
        ],
        quote: "“Gumbazlar ham to‘rt yuz yoshli, ham zamonaviy tuyuladi — mehmonlar o‘tirishi bilanoq sokinlashadi.”",
        quoteAttr: "— Matteo Bellini, Vespera Salon hamkori va somelye",
        specs: [
          "Rosso Levanto marmari va Pietra Serena toshi",
          "To‘q italyan yaseni va yong‘oq kutubxona",
          "Tarixiy g‘isht gumbazlarda akustik ohakli bo‘yoq",
          "Qo‘lda zarblangan latun chiroqlar (2100K)",
          "172 m² Brera gumbazli saroy saloni"
        ],
        nextLabel: "Hancock Manor — 1926-yil tarixiy restavratsiya →"
      },
      ru: {
        highlights: [
          "<strong>Миланское палаццо 1890-х</strong> — реставрация сводов",
          "Дышащая известковая побелка на крестовых сводах",
          "Столы из бордового мрамора Rosso Levanto",
          "Кованые латунные бра ручной работы"
        ],
        disciplines: ["Реставрация исторических сводов", "Дизайн винного салона", "Авторский свет и мраморные столы"],
        engagement: ["9 месяцев · Район Брера, Милан", "Главный архитектор: Мариенна Олден"],
        lead: "В кирпичных сводах XIX века в миланском квартале Брера Vespera Salon соединяет <span class=\"italic-accent\">восстановленную кладку, мрамор и тёплую известь</span> для неспешных вечеров.",
        body1: "Десятилетиями зал служил холодным складом с резким эхом и трубками люминесцентного света.",
        body2: "Мы сняли цементные заплаты, вернули дышащую известь, поставили столы из Rosso Levanto и бра с мягким светом свечи.",
        gallery: [
          { title: "Сводчатый винный салон", sub: "Восстановленные арки XIX века" },
          { title: "Библиотека коллекционеров", sub: "Арочные окна и ореховые стеллажи" },
          { title: "Кирпичный вход со двора", sub: "Исторический известняк и сталь" },
          { title: "Лестница в дегустационный погреб", sub: "Штукатурный изгиб ручной работы" },
          { title: "Станция сомелье из дуба", sub: "Латунные швы и хранение бутылок" },
          { title: "Акустические планы зала", sub: "Скрытая вентиляция и рассадка" },
          { title: "Палитра Бреры", sub: "Rosso Levanto, известь и бронза" }
        ],
        thesis: "Вместо лишнего декора мы дали <span class=\"italic-span\">свечному свету и бордовому мрамору</span> раскрыть четыре века кладки.",
        beforeHeading: "Гулкий склад и открытые провода",
        beforeCopy: "Акриловая краска запирала влагу в кирпиче, а верхний свет лишал зал тепла.",
        afterHeading: "Акустическая известь и ритм сводов",
        afterCopy: "Гидравлическая известь оздоровила кладку, а бра 2100K мягко омывают арки снизу вверх.",
        metrics: [
          ["172 м²", "Двух сводчатых залов и библиотеки"],
          ["48", "Просторных посадочных мест"],
          ["3,200", "Бутылок в орехово-стальных нишах"],
          ["18", "Кованых латунных бра от мастеров Милана"]
        ],
        phases: [
          {
            heading: "Оздоровление кладки и демонтаж сетей",
            summary: "Снятие краски открыло кирпич 1890-х; швы расшиты натуральной известью.",
            specs: [["Обмер", "Проверка толщины и влажности сводов"], ["Штукатурка", "3 слоя дышащей гидравлической извести"], ["Результат", "План реставрации и скрытых трасс"]],
            caption: "Восстановленные угловые камни и стальной портал."
          },
          {
            heading: "Акустика и мягкий свет 2100K",
            summary: "Микропористая известь снизила шум на 40%, а латунные бра мягко подсвечивают своды.",
            specs: [["Акустика", "Пористая штукатурка под голос"], ["Свет", "Отражённые бра из латуни"], ["Результат", "Фотометрия и чертежи бра"]],
            caption: "Мягкий свет, оживляющий кривизну сводов."
          },
          {
            heading: "Мрамор Rosso Levanto и мебель",
            summary: "Тонкие столешницы из бордового мрамора сочетаются с итальянским ясенем.",
            specs: [["Мрамор", "Лигурийский Rosso Levanto"], ["Библиотека", "Состаренный орех и двери во двор"], ["Результат", "Чертежи столов и шкафов"]],
            caption: "Камерная дегустационная с историческими карнизами."
          },
          {
            heading: "Станция сомелье и запуск",
            summary: "Рифлёный дуб прячет технику, не нарушая вечернюю атмосферу.",
            specs: [["Сервис", "Встроенные холодильники в дубе"], ["Пол", "Восстановленный камень Pietra Serena"], ["Сдача", "Сцены света и уход за мрамором"]],
            caption: "Незаметная сервисная столярка."
          }
        ],
        artifacts: [
          { title: "Спецификация акустической извести", note: "Пористая штукатурка гасит шум и отражает свечи." },
          { title: "Реставрация дворовой арки", note: "Исторические камни и стальные двери." },
          { title: "Ореховая библиотека", note: "Латунная лестница и арочные переплёты." },
          { title: "План посадки и акустики", note: "Удобные проходы под низкими сводами." },
          { title: "Палитра Rosso Levanto и латуни", note: "Бордовый мрамор и патина." },
          { title: "Скрытый пост сомелье", note: "Рифлёный дуб скрывает кофемашину и ящики." }
        ],
        quote: "«Своды кажутся одновременно четырёхсотлетними и современными — гости замедляются с первой минуты.»",
        quoteAttr: "— Маттео Беллини, сомелье и партнёр Vespera Salon",
        specs: [
          "Мрамор Rosso Levanto и Pietra Serena",
          "Тёмный итальянский ясень и орех",
          "Дышащая акустическая известь по кирпичу",
          "Кованые латунные бра (2100K)",
          "172 м² сводчатый салон в Брере"
        ],
        nextLabel: "Hancock Manor — Реставрация дома 1926 года →"
      }
    },

    "hancock-manor": {
      uz: {
        highlights: [
          "<strong>1926-yil tarixiy uy</strong> me’moriy restavratsiyasi",
          "Asl qo‘rg‘oshinli ravoqli derazalar",
          "Fransuz eman parketi va yong‘oq kutubxonasi",
          "O‘yilgan ohaktosh kamin va chirmoviqli fasad"
        ],
        disciplines: ["Tarixiy uy restavratsiyasi", "Deraza va parket hunari", "Gips bezaklar va kutubxona duradgorligi"],
        engagement: ["13 oy · Pasadena, Kaliforniya", "Bosh me’mor: Marienna Alden"],
        lead: "Pasadena emanlari ostida 1926-yilda qurilgan bu <span class=\"italic-accent\">tarixiy g‘isht va ohaktosh qarorgoh</span> qo‘rg‘oshinli derazalari, archasimon parketi va yong‘oq kutubxonasi bilan asrab qolindi.",
        body1: "Avvalgi egalar eman parket ustiga gilam yopgan, nafis gips karnizlarni yaltiroq bo‘yoq bilan bo‘yagan va bog‘ ravoqlarini yopib qo‘ygandi.",
        body2: "Meros ustalar bilan har bir romb oynani tikladik, ochilgan joylarda mos eman parket yotqizdik va latun narvonli yong‘oq kutubxonasini qurdik.",
        gallery: [
          { title: "Tiklangan 1926-yil mehmonxona", sub: "O‘yilgan ohaktosh kamin va parket" },
          { title: "Yong‘oq kolleksionerlar kutubxonasi", sub: "Latun narvon va ravoqli po‘lat derazalar" },
          { title: "Chirmoviqli g‘isht fasad", sub: "Tiklangan po‘lat kirish va terrakota zina" },
          { title: "Bog‘ zinasi va g‘isht dahliz", sub: "Tarixiy g‘isht va eman tutqich" },
          { title: "Tarixiy fasad va karkas o‘lchovi", sub: "Asrash bosqichlari chizmalari" },
          { title: "Pastki degustatsiya oshxonasi", sub: "Ohaklangan g‘isht va shamdek chiroqlar" },
          { title: "Meros yog‘och, qo‘rg‘oshin va ohak", sub: "Antiqa patina palitrasi" }
        ],
        thesis: "Tarixiy uyni tiklash uni muzlatib qo‘yish emas — <span class=\"italic-span\">qo‘rg‘oshinli shisha, o‘yilgan tosh va asrlik emanni</span> zamonaviy hayot bilan nafas oldirishdir.",
        beforeHeading: "Yopilgan parket va bo‘yalgan bezaklar",
        beforeCopy: "Qalin bo‘yoq qatlamlari karnizlarni yashirgan, eskirgan ilgaklar esa derazalarni og‘irlashtirgandi.",
        afterHeading: "Ochilgan eman naqshi va yorug‘ ravoqlar",
        afterCopy: "Qayta tiklangan derazalar va bog‘ eshiklari tonggi quyoshni mumlangan eman parketiga qaytardi.",
        metrics: [
          ["483 m²", "Tiklangan 1926-yil uyi va mehmonlar qanoti"],
          ["34", "Qo‘lda tiklangan qo‘rg‘oshinli va po‘lat deraza"],
          ["5.5 m", "Latun narvonli yong‘oq kutubxona devori"],
          ["98 yil", "Joyida saqlangan 1926-yil eman pol va toshlar"]
        ],
        phases: [
          {
            heading: "1926-yil gips, eman va g‘ishtini tozalash",
            summary: "Ehtiyotkor tozalash besh o‘n yillik bo‘yoqni kamin va ship rozetkalariga zarar yetkazmay olib tashladi.",
            specs: [["Asrash", "Ohaktosh kamindan bo‘yoqni tozalash"], ["Pol", "Mos 1920-yillar oq eman parketi"], ["Natija", "Meros tadqiqi va asrash rejasi"]],
            caption: "Kirish galereyasiga eltuvchi terrakota zinalar va g‘isht ravoq."
          },
          {
            heading: "Qo‘rg‘oshinli oynalar va romlarni tiklash",
            summary: "Ustalar ravoqli deraza qo‘rg‘oshinlarini qayta yig‘di, yangi po‘lat eshiklar kutubxonani bog‘ga ochdi.",
            specs: [["Oyna", "Asl eman romlarda tiklangan shishalar"], ["Eshiklar", "Yupqa qora po‘lat ravoqli eshiklar"], ["Natija", "Tarixiy profil va furnitura jadvali"]],
            caption: "Qo‘rg‘oshinli oynadan eman parketiga tushayotgan tonggi nur."
          },
          {
            heading: "Yong‘oq kutubxona va g‘isht dahliz",
            summary: "Yangi yong‘oq javonlar 1920-yillar eshik profillariga aniq moslashtirilib, latun narvon bilan boyitildi.",
            specs: [["Kutubxona", "Qo‘lda moylangan Yevropa yong‘og‘i"], ["Dahliz", "Archasimon terilgan eski g‘isht"], ["Natija", "1:1 profil shablonlari va furnitura"]],
            caption: "Asl gips karnizlar ostidagi baland yong‘oq javonlari."
          },
          {
            heading: "Meros matolar va topshirish",
            summary: "Eski gilamlar, zaytun baxmal divanlar va latun chiroqlar uyni to‘qson yil davomida shakllangandek ko‘rsatadi.",
            specs: [["Mebel", "Vintaj teri kreslo, baxmal va jun gilam"], ["Pardoz", "Nafas oluvchi distemper va oxra ohak"], ["Topshirish", "Restavratsiya jurnali va mum parvarishi"]],
            caption: "Asalari mumi, patinali latun va suvoq namunalari."
          }
        ],
        artifacts: [
          { title: "1926-yil mehmonxona va kamin rejasi", note: "Tarixiy eman qoplamalarni saqlab xonalararo ravoq ochish." },
          { title: "Yong‘oq kutubxona va karniz detali", note: "1926-yil gips karnizlariga yarim millimetr aniqlikda mos paneling." },
          { title: "G‘isht burchak va po‘lat deraza fasadi", note: "Ohak choklarini yangilash va ravoqli bog‘ eshiklari." },
          { title: "Bog‘ zinasi va g‘isht dahliz detali", note: "Yo‘nilgan eman tutqich va archasimon g‘isht pol." },
          { title: "Tarixiy rom va to‘sin chizmalari", note: "Tosh kaminni ko‘tarish uchun yuqori qavat mustahkamlovi." },
          { title: "Eman, ohaktosh va bronza jadvali", note: "Antiqa pigmentlar, eman bo‘yoqlari va quyma bronza." }
        ],
        quote: "“Bu 1926-yil uyini avval bilgan do‘stlarimiz hamma narsa qanday qilib ham yangi, ham vaqt tegmagandek tuyulishini so‘rashadi.”",
        quoteAttr: "— Margaret va Artur Lin, Pasadena uyi egalari",
        specs: [
          "O‘yilgan antiqa ohaktosh kamin va terrakota zina",
          "Tiklangan 1926-yil eman parketi va yong‘oq",
          "Oxra mineral suvoq va tarixiy gips karnizlar",
          "Qayta yig‘ilgan qo‘rg‘oshinli derazalar va latun bra",
          "483 m² tiklangan 1926-yil Pasadena uyi"
        ],
        nextLabel: "Casa Miramar — O‘rta yer dengizi villasi →"
      },
      ru: {
        highlights: [
          "<strong>Реставрация особняка 1926 года</strong> в Пасадене",
          "Подлинные арочные окна со свинцовыми витражами",
          "Французский дубовый паркет и ореховая библиотека",
          "Резной известняковый камин и фасад в плюще"
        ],
        disciplines: ["Реставрация исторического дома", "Окна и художественный паркет", "Лепнина и столярка библиотеки"],
        engagement: ["13 месяцев · Пасадена, Калифорния", "Главный архитектор: Мариенна Олден"],
        lead: "Построенный в 1926 году под дубами Пасадены, этот <span class=\"italic-accent\">кирпично-известняковый дом</span> был бережно восстановлен с витражами, паркетом и ореховой библиотекой.",
        body1: "Прежние владельцы закрыли паркет ковролином, залили лепнину глянцем и перекрыли садовую арку временными дверьми.",
        body2: "Вместе с мастерами мы пересобрали свинцовые переплёты, доложили дубовую ёлочку и возвели библиотеку из ореха с латунной лестницей.",
        gallery: [
          { title: "Гостиная 1926 года", sub: "Резной камин и дубовая ёлочка" },
          { title: "Ореховая библиотека", sub: "Латунная лестница и стальные арки" },
          { title: "Кирпичный фасад в плюще", sub: "Стальной портал и терракота" },
          { title: "Садовая лестница и вестибюль", sub: "Кирпичная ёлочка и дубовые перила" },
          { title: "Обмеры фасада и каркаса", sub: "Чертежи этапов реставрации" },
          { title: "Нижняя дегустационная", sub: "Белёный кирпич и бра" },
          { title: "Палитра дерева, свинца и извести", sub: "Антикварная патина" }
        ],
        thesis: "Реставрация — это не музей под колпаком, а <span class=\"italic-span\">живые витражи, камень и вековой дуб</span> в спокойной современной жизни.",
        beforeHeading: "Ковролин и закрашенная лепнина",
        beforeCopy: "Толстые слои краски скрывали карнизы и мешали открытию витражных створок.",
        afterHeading: "Открытый дуб и светлые арки",
        afterCopy: "Пересобранные окна и садовые двери вернули утреннее солнце на вощёный паркет.",
        metrics: [
          ["483 м²", "Отреставрированного дома 1926 года"],
          ["34", "Вручную восстановленных витражных окна"],
          ["5.5 м", "Стена ореховой библиотеки с лестницей"],
          ["98 лет", "Подлинный дубовый черновой пол и камни"]
        ],
        phases: [
          {
            heading: "Бережная расчистка отделок 1926 года",
            summary: "Компрессы сняли пять слоёв латекса с известнякового камина и гипсовых розеток.",
            specs: [["Сохранение", "Расчистка камина и карнизов"], ["Пол", "Подобранный белый дуб 1920-х"], ["Результат", "Исторический отчёт и план работ"]],
            caption: "Терракотовые ступени и кирпичная арка входа."
          },
          {
            heading: "Переборка витражей и стальных дверей",
            summary: "Мастера восстановили свинцовые переплёты, а новые стальные арки открыли библиотеку в сад.",
            specs: [["Окна", "Родное стекло в дубовых рамах"], ["Двери", "Тёплые тонкие стальные переплёты"], ["Результат", "Исторические профили и фурнитура"]],
            caption: "Утренний свет сквозь витраж на дубовой ёлочке."
          },
          {
            heading: "Ореховая библиотека и кирпичный вход",
            summary: "Панели из ореха повторяют профили 1920-х и несут раздвижную латунную лестницу.",
            specs: [["Библиотека", "Европейский орех ручной отделки"], ["Вестибюль", "Кирпич «ёлочкой»"], ["Результат", "Шаблоны профилей 1:1"]],
            caption: "Высокие ореховые полки под родными карнизами."
          },
          {
            heading: "Винтажный текстиль и сдача особняка",
            summary: "Старинные ковры, оливковый мохер и латунь создают ощущение жизни длиной в век.",
            specs: [["Мебель", "Кожа, оливковый мохер и шерсть"], ["Отделки", "Клеевая краска и охристая известь"], ["Сдача", "Архивный журнал и уход за паркетом"]],
            caption: "Вощёный дуб, латунь и выкрасы штукатурки."
          }
        ],
        artifacts: [
          { title: "Перезонирование гостиной 1926 года", note: "Арки между гостиной и библиотекой с сохранением отделки." },
          { title: "Деталь библиотеки и карниза", note: "Точная подгонка ореховых панелей к лепнине." },
          { title: "Фасад из кирпича и стальные окна", note: "Реставрация известковых швов и арочных дверей." },
          { title: "Садовая лестница и вестибюль", note: "Точёные дубовые балясины и кирпичный пол." },
          { title: "Чертежи перекрытий и рам", note: "Усиление балок под каменные очаги." },
          { title: "Палитра дуба, известняка и бронзы", note: "Антикварные пигменты и литые ручки." }
        ],
        quote: "«Друзья, знавшие этот дом 1926 года раньше, удивляются, как он кажется новым и нетронутым временем.»",
        quoteAttr: "— Маргарет и Артур Лин, владельцы в Пасадене",
        specs: [
          "Резной известняковый камин и терракота",
          "Французский паркет 1926 года и орех",
          "Охристая штукатурка и исторические карнизы",
          "Восстановленные витражи и латунные бра",
          "483 м² дом 1926 года в Пасадене"
        ],
        nextLabel: "Casa Miramar — Средиземноморская вилла →"
      }
    }
  };

  return { UI: UI, PROJECTS: PROJECTS };
});
