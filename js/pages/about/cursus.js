/* ============================================================
   js/pages/about/cursus.js — v5
   Réécriture complète — pattern identique à sport.js
   Toutes les apostrophes corrigées (guillemets doubles sur fr/ru/de)
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

    const main = document.getElementById('main-content');
    if (!main) return;

    const L = window.translator?.getCurrentLanguage() || 'fr';
    const t = (obj) => obj[L] || obj.fr;

    /* ════════════════════════════════════════════════════════
       DONNÉES
    ════════════════════════════════════════════════════════ */

    const STATS = [
        { value: 22, suffix: '', icon: '📅', color: '#3B82F6',
          label: { fr: "Années d'existence", en: 'Years of existence', ru: 'Лет существования', de: 'Jahre Existenz' } },
        { value: 19, suffix: '', icon: '🎓', color: '#8B5CF6',
          label: { fr: "Années d'études", en: 'Years of study', ru: 'Лет учёбы', de: 'Jahre Studium' } },
        { value: 8,  suffix: '', icon: '🏫', color: '#F59E0B',
          label: { fr: 'Établissements', en: 'Institutions', ru: 'Учебных заведений', de: 'Bildungseinrichtungen' } },
        { value: 5,  suffix: '+', icon: '📜', color: '#10B981',
          label: { fr: 'Diplômes & Certifs', en: 'Diplomas & Certs', ru: 'Дипломов и сертификатов', de: 'Diplome & Zertifikate' } },
    ];

    /* Timeline éducative complète */
    const TIMELINE = [
        {
            id: 'birth', icon: '👶', color: '#f59e0b', cls: 'period-birth',
            year:  { fr: '20 Mai 2003', en: 'May 20, 2003', ru: '20 мая 2003', de: '20. Mai 2003' },
            title: { fr: 'Naissance', en: 'Birth', ru: 'Рождение', de: 'Geburt' },
            institution: { fr: 'BOBOG I, Cameroun', en: 'BOBOG I, Cameroon', ru: 'БОБОГ I, Камерун', de: 'BOBOG I, Kamerun' },
            desc:  { fr: "Naissance à BOBOG I dans le département du Nyong et Kellé, arrondissement de Bot-Makak, région du Centre, Cameroun. Le début d'un parcours marqué par la détermination et la persévérance.", en: 'Born in BOBOG I in the Nyong and Kellé department, Bot-Makak district, Center region, Cameroon. The beginning of a journey marked by determination and perseverance.', ru: 'Родился в БОБОГ I в департаменте Ньонг и Келле, округ Бот-Макак, Центральный регион, Камерун.', de: 'Geboren in BOBOG I in der Abteilung Nyong und Kellé, Bezirk Bot-Makak, Zentralregion, Kamerun.' },
            items: {
                fr: ["Début de l'aventure de Paul-Basthylle MASSE MASSE"],
                en: ["Beginning of Paul-Basthylle MASSE MASSE's adventure"],
                ru: ['Начало приключения Поль-Бастиля МАССЕ МАССЕ'],
                de: ['Beginn des Abenteuers von Paul-Basthylle MASSE MASSE'],
            },
            acLabel: { fr: 'Point de départ', en: 'Starting point', ru: 'Стартовая точка', de: 'Startpunkt' },
        },
        {
            id: 'kindergarten', icon: '🌱', color: '#10b981', cls: 'period-kindergarten',
            year:  { fr: '2006 — 2009', en: '2006 — 2009', ru: '2006 — 2009', de: '2006 — 2009' },
            title: { fr: 'École Maternelle', en: 'Kindergarten', ru: 'Детский сад', de: 'Kindergarten' },
            institution: { fr: '3 années de formation', en: '3 years of education', ru: '3 года обучения', de: '3 Jahre Ausbildung' },
            desc:  { fr: "Premières années d'apprentissage et de socialisation. Développement des compétences de base : lecture, écriture, calcul élémentaire et découverte du monde.", en: 'First years of learning and socialization. Development of basic skills: reading, writing, basic arithmetic, and discovering the world.', ru: 'Первые годы обучения и социализации. Развитие базовых навыков.', de: 'Erste Lern- und Sozialisierungsjahre.' },
            items: {
                fr: ["Apprentissage de la lecture et de l'écriture", 'Développement des compétences sociales', 'Découverte du monde'],
                en: ['Learning to read and write', 'Development of social skills', 'Discovering the world'],
                ru: ['Обучение чтению и письму', 'Развитие социальных навыков', 'Открытие мира'],
                de: ['Lesen und Schreiben lernen', 'Soziale Fähigkeiten entwickeln', 'Welt entdecken'],
            },
            acLabel: { fr: 'Premiers apprentissages', en: 'First learnings', ru: 'Первые знания', de: 'Erste Lernfortschritte' },
        },
        {
            id: 'primary', icon: '📚', color: '#3b82f6', cls: 'period-primary',
            year:  { fr: '2009 — 2014', en: '2009 — 2014', ru: '2009 — 2014', de: '2009 — 2014' },
            title: { fr: 'École Primaire', en: 'Primary School', ru: 'Начальная школа', de: 'Grundschule' },
            institution: { fr: "École Couronne d'Or — 5 années", en: "École Couronne d'Or — 5 years", ru: "Школа Couronne d'Or — 5 лет", de: "École Couronne d'Or — 5 Jahre" },
            desc:  { fr: "Cinq années à l'École Couronne d'Or qui ont consolidé mes bases académiques. Apprentissage du français, des mathématiques, des sciences et de l'histoire-géographie.", en: "Five years at École Couronne d'Or that consolidated my academic foundations. Learning French, mathematics, sciences, and history-geography.", ru: "Пять лет в школе Couronne d'Or, укрепивших академические основы.", de: "Fünf Jahre an der École Couronne d'Or, die meine akademischen Grundlagen festigten." },
            items: {
                fr: ['Obtention du CEP (Certificat d\'Études Primaires) en 2014', 'Acquisition des fondamentaux académiques', 'Bases solides pour le collège'],
                en: ['Obtained CEP (Primary Education Certificate) in 2014', 'Acquisition of academic fundamentals', 'Solid foundation for middle school'],
                ru: ['Получение CEP в 2014 году', 'Приобретение академических основ', 'Прочная база для колледжа'],
                de: ['CEP (Grundschulzertifikat) 2014 erhalten', 'Akademische Grundlagen erworben', 'Solide Basis für die Mittelschule'],
            },
            acLabel: { fr: 'Réussite du primaire', en: 'Primary success', ru: 'Успехи в начальной школе', de: 'Erfolge in der Grundschule' },
            docs: [
                { src: '../assets/images/certs/releve-bepc.jpg', title: { fr: 'Certificat CEP', en: 'CEP Certificate', ru: 'Сертификат CEP', de: 'CEP-Zertifikat' }, status: { fr: '2014', en: '2014', ru: '2014', de: '2014' } },
            ],
        },
        {
            id: 'middle1', icon: '📖', color: '#8b5cf6', cls: 'period-middle',
            year:  { fr: '2014 — 2015', en: '2014 — 2015', ru: '2014 — 2015', de: '2014 — 2015' },
            title: { fr: 'Collège — 6ème', en: 'Middle School — 6th Grade', ru: 'Колледж — 6 класс', de: 'Mittelschule — 6. Klasse' },
            institution: { fr: 'École La Référence', en: 'École La Référence', ru: 'Школа La Référence', de: 'École La Référence' },
            desc:  { fr: "Entrée au collège à l'École La Référence. Première année d'adaptation au système secondaire avec de nouvelles matières et une approche pédagogique plus spécialisée.", en: 'Entered middle school at École La Référence. First year of adaptation to the secondary system with new subjects and a more specialized pedagogical approach.', ru: 'Поступление в колледж в школе La Référence. Первый год адаптации.', de: 'Eintritt in die Mittelschule an der École La Référence. Erstes Jahr der Anpassung.' },
            items: {
                fr: ['Adaptation au niveau secondaire', 'Nouvelles matières découvertes', 'Bons résultats scolaires'],
                en: ['Adaptation to secondary level', 'New subjects discovered', 'Good academic results'],
                ru: ['Адаптация к среднему уровню', 'Новые предметы', 'Хорошие результаты'],
                de: ['Anpassung an die Sekundarstufe', 'Neue Fächer entdeckt', 'Gute schulische Ergebnisse'],
            },
            acLabel: { fr: 'Transition réussie', en: 'Successful transition', ru: 'Успешный переход', de: 'Erfolgreicher Übergang' },
        },
        {
            id: 'middle2', icon: '🚀', color: '#8b5cf6', cls: 'period-middle',
            year:  { fr: '2015 — 2017', en: '2015 — 2017', ru: '2015 — 2017', de: '2015 — 2017' },
            title: { fr: '4ème & 3ème', en: 'Middle School — 8th & 9th', ru: 'Колледж — 8 и 9 классы', de: 'Mittelschule — 8. & 9. Klasse' },
            institution: { fr: 'CES de Bobog 1', en: 'CES de Bobog 1', ru: 'CES de Bobog 1', de: 'CES de Bobog 1' },
            desc:  { fr: "Passage direct en 4ème au CES de Bobog 1. Bons résultats qui m'ont permis de sauter la classe de 5ème. Approfondissement des connaissances et préparation pour le BEPC.", en: 'Direct entry into 8th grade at CES de Bobog 1. Good results allowed me to skip 7th grade. Deepening of knowledge and preparation for the BEPC.', ru: 'Прямое поступление в 8 класс. Хорошие результаты позволили пропустить 7 класс.', de: 'Direkter Eintritt in die 8. Klasse. Gute Ergebnisse ermöglichten das Überspringen der 7. Klasse.' },
            items: {
                fr: ['Passage direct de la 6ème à la 4ème (saut de classe)', 'Obtention du BEPC en 2017', 'Préparation pour le lycée'],
                en: ['Direct passage from 6th to 8th grade (skipped a grade)', 'Obtained BEPC in 2017', 'Preparation for high school'],
                ru: ['Прямой переход с 6 в 8 класс (пропуск класса)', 'Получение BEPC в 2017', 'Подготовка к лицею'],
                de: ['Direkter Übergang von 6. in 8. Klasse', 'BEPC 2017 erhalten', 'Vorbereitung auf das Gymnasium'],
            },
            acLabel: { fr: 'Accomplissements', en: 'Achievements', ru: 'Достижения', de: 'Leistungen' },
            special: {
                title: { fr: 'Mention spéciale', en: 'Special mention', ru: 'Особая благодарность', de: 'Besondere Erwähnung' },
                items: {
                    fr: ['Passage direct de la 6ème à la 4ème (saut de classe)'],
                    en: ['Direct passage from 6th to 8th grade (skipped a grade)'],
                    ru: ['Прямой переход с 6 в 8 класс (пропуск класса)'],
                    de: ['Direkter Übergang von 6. in 8. Klasse (Klassenüberspringen)'],
                },
            },
            docs: [
                { src: '../assets/images/certs/releve-bepc.jpg', title: { fr: 'Relevé BEPC', en: 'BEPC Report', ru: 'Отчёт BEPC', de: 'BEPC-Bericht' }, status: { fr: 'Relevé de notes BEPC 2017', en: 'BEPC Grade Report 2017', ru: 'Ведомость оценок BEPC 2017', de: 'BEPC-Notenbericht 2017' } },
            ],
        },
        {
            id: 'highschool', icon: '🏛️', color: '#ec4899', cls: 'period-high',
            year:  { fr: '2017 — 2022', en: '2017 — 2022', ru: '2017 — 2022', de: '2017 — 2022' },
            title: { fr: 'Secondaire Complet', en: 'Complete Secondary', ru: 'Полное среднее образование', de: 'Vollständige Sekundarstufe' },
            institution: { fr: 'Lycée de Bot-Makak', en: 'Lycée de Bot-Makak', ru: 'Лицей Бот-Макак', de: 'Lycée de Bot-Makak' },
            desc:  { fr: "Parcours complet au Lycée de Bot-Makak de la Seconde à la Terminale. Parcours avec quelques reprises pour bien consolider les acquis. Formation qui m'a permis d'obtenir le Probatoire et le Baccalauréat.", en: 'Complete journey at Lycée de Bot-Makak from Seconde to Terminale. Journey with some retakes to solidify knowledge. Training that allowed me to obtain the Probatoire and the Baccalauréat.', ru: 'Полный путь в лицее Бот-Макак со Второй по Терминаль. Путь с пересдачами для закрепления.', de: 'Vollständiger Weg am Lycée de Bot-Makak von der Seconde bis zur Terminale. Weg mit Wiederholungen.' },
            items: {
                fr: ['Obtention du Probatoire en 2020', 'Obtention du Baccalauréat en 2022', 'Spécialisation en Physique et Mathématiques'],
                en: ['Obtained Probatoire in 2020', 'Obtained Baccalauréat in 2022', 'Specialization in Physics and Mathematics'],
                ru: ['Получение Пробатуара в 2020', 'Получение Бакалавриата в 2022', 'Специализация в физике и математике'],
                de: ['Probatoire 2020 erhalten', 'Baccalauréat 2022 erhalten', 'Spezialisierung in Physik und Mathematik'],
            },
            acLabel: { fr: 'Accomplissements', en: 'Achievements', ru: 'Достижения', de: 'Leistungen' },
            details: {
                title: { fr: 'Détail du parcours', en: 'Journey details', ru: 'Детали пути', de: 'Details des Weges' },
                items: {
                    fr: ['2017-2018 : Classe de Seconde C', '2018-2020 : Classe de Première puis reprise pour consolidation', '2020-2022 : Classe de Terminale puis reprise pour réussite'],
                    en: ['2017-2018: Seconde C Class', '2018-2020: Première year then retake for consolidation', '2020-2022: Terminale class then retake for success'],
                    ru: ['2017-2018: Класс Seconde C', '2018-2020: Класс Première, затем пересдача', '2020-2022: Класс Terminale, затем пересдача'],
                    de: ['2017-2018: Klasse Seconde C', '2018-2020: Klasse Première, dann Wiederholung', '2020-2022: Klasse Terminale, dann Wiederholung'],
                },
            },
            docs: [
                { src: '../assets/images/certs/releve-probatoire.jpg', title: { fr: 'Relevé Probatoire', en: 'Probatoire Report', ru: 'Отчёт Пробатуара', de: 'Probatoire-Bericht' }, status: { fr: 'Probatoire 2019', en: 'Probatoire 2019', ru: 'Пробатуар 2019', de: 'Probatoire 2019' } },
                { src: '../assets/images/certs/releve-baccalaureat.jpg', title: { fr: 'Relevé Baccalauréat', en: 'Baccalauréat Report', ru: 'Отчёт Бакалавриата', de: 'Baccalauréat-Bericht' }, status: { fr: 'BAC 2022', en: 'BAC 2022', ru: 'БАК 2022', de: 'BAC 2022' } },
                { src: '../assets/images/certs/diplome-baccalaureat.jpg', title: { fr: 'Diplôme Baccalauréat', en: 'Baccalauréat Diploma', ru: 'Диплом Бакалавриата', de: 'Baccalauréat-Diplom' }, status: { fr: 'Diplôme BAC 2022', en: 'BAC Diploma 2022', ru: 'Диплом БАК 2022', de: 'BAC-Diplom 2022' } },
            ],
        },
        {
            id: 'university', icon: '🎓', color: '#6366f1', cls: 'period-university',
            year:  { fr: '2022 — 2025', en: '2022 — 2025', ru: '2022 — 2025', de: '2022 — 2025' },
            title: { fr: 'Licence en Informatique', en: 'Bachelor in Computer Science', ru: 'Бакалавр информатики', de: 'Bachelor in Informatik' },
            institution: { fr: 'Université de Yaoundé 1', en: 'University of Yaoundé 1', ru: 'Университет Яунде 1', de: 'Universität Yaoundé 1' },
            desc:  { fr: "Études supérieures à l'Université de Yaoundé 1 en filière Informatique. Parcours universitaire réussi avec l'obtention de ma licence. Formation solide qui m'a donné les bases pour poursuivre vers l'ingénierie.", en: "Higher education at the University of Yaoundé 1 in Computer Science. Successful university career with obtaining my bachelor's degree. Solid training that gave me the foundations to pursue engineering.", ru: 'Высшее образование в Университете Яунде 1 по информатике. Успешный путь с получением лицензии.', de: 'Hochschulbildung an der Universität Yaoundé 1 in Informatik. Erfolgreicher Weg mit Bachelor-Abschluss.' },
            items: {
                fr: ['Spécialisation en Informatique', 'Licence en Informatique obtenue', 'Développement de projets pratiques'],
                en: ['Specialization in Computer Science', "Bachelor's degree in Computer Science obtained", 'Development of practical projects'],
                ru: ['Специализация в информатике', 'Получена лицензия по информатике', 'Развитие практических проектов'],
                de: ['Spezialisierung in Informatik', 'Bachelor in Informatik erhalten', 'Entwicklung praktischer Projekte'],
            },
            acLabel: { fr: 'Parcours Universitaire', en: 'University Career', ru: 'Университетский путь', de: 'Universitätsweg' },
            docs: [
                { src: '../assets/images/certs/releve-niveau1.jpg', title: { fr: 'Relevé Niveau 1', en: 'Level 1 Report', ru: 'Отчёт Уровня 1', de: 'Bericht Ebene 1' }, status: { fr: 'Réussite Niveau 1', en: 'Level 1 Success', ru: 'Успех Уровня 1', de: 'Erfolg Ebene 1' } },
                { src: '../assets/images/certs/releve-niveau2.jpg', title: { fr: 'Relevé Niveau 2', en: 'Level 2 Report', ru: 'Отчёт Уровня 2', de: 'Bericht Ebene 2' }, status: { fr: 'Notes Niveau 2', en: 'Level 2 Grades', ru: 'Оценки Уровня 2', de: 'Noten Ebene 2' } },
                { src: '../assets/images/certs/releve-niveau3.jpg', title: { fr: 'Relevé Niveau 3', en: 'Level 3 Report', ru: 'Отчёт Уровня 3', de: 'Bericht Ebene 3' }, status: { fr: 'Réussite Niveau 3', en: 'Level 3 Success', ru: 'Успех Уровня 3', de: 'Erfolg Ebene 3' } },
                { src: '../assets/images/certs/notes3.jpeg', title: { fr: 'Pvs de Licence', en: 'License Minutes', ru: 'Протокол лицензии', de: 'Lizenzprotokoll' }, status: { fr: 'Licence Informatique', en: 'Computer Science License', ru: 'Лицензия информатики', de: 'Informatik-Lizenz' } },
                { src: '../assets/images/certs/diplome.jpeg', title: { fr: 'Diplôme de Licence', en: "Bachelor's Degree", ru: 'Диплом бакалавра', de: 'Bachelor-Diplom' }, status: { fr: 'Licence Informatique', en: 'CS Bachelor', ru: 'Бакалавр информатики', de: 'Informatik-Bachelor' } },
            ],
        },
        {
            id: 'coursera', icon: '⚡', color: '#f97316', cls: 'period-coursera',
            year:  { fr: 'Février — Mars 2025', en: 'February — March 2025', ru: 'Февраль — Март 2025', de: 'Februar — März 2025' },
            title: { fr: 'Certification Électronique', en: 'Electronics Certification', ru: 'Сертификация по электронике', de: 'Elektronik-Zertifizierung' },
            institution: { fr: 'Coursera — Formation Inter-semestre', en: 'Coursera — Inter-semester Training', ru: 'Coursera — Межсеместровое обучение', de: 'Coursera — Zwischen-Semester-Ausbildung' },
            desc:  { fr: "Formation intensive en électronique sur la plateforme Coursera pendant l'inter-semestre. Apprentissage théorique et pratique avec des projets sur simulateurs. Cette formation a renforcé mon intérêt pour l'ingénierie électronique.", en: "Intensive training in electronics on the Coursera platform during the inter-semester. Theoretical and practical learning with simulator projects. This training strengthened my interest in electronic engineering.", ru: 'Интенсивное обучение электроники на Coursera. Теоретическое и практическое изучение.', de: 'Intensivausbildung in Elektronik auf Coursera. Theoretisches und praktisches Lernen.' },
            items: {
                fr: ['Certification Coursera en Électronique', 'Projets pratiques sur Tinkercad', 'Projets électroniques avec Wokwi', "Bases solides pour l'ingénierie électronique"],
                en: ['Coursera Certification in Electronics', 'Practical projects on Tinkercad', 'Electronic projects with Wokwi', 'Solid foundations for electronic engineering'],
                ru: ['Сертификация Coursera по электронике', 'Практические проекты на Tinkercad', 'Электронные проекты с Wokwi', 'Прочная основа для электронной инженерии'],
                de: ['Coursera-Zertifizierung in Elektronik', 'Praktische Projekte auf Tinkercad', 'Elektronikprojekte mit Wokwi', 'Solide Grundlagen für Elektrotechnik'],
            },
            acLabel: { fr: 'Compétences Acquises', en: 'Acquired Skills', ru: 'Приобретённые навыки', de: 'Erworbene Fähigkeiten' },
            special: {
                title: { fr: 'Période intensive', en: 'Intensive period', ru: 'Интенсивный период', de: 'Intensivphase' },
                items: {
                    fr: ['Formation de février à mars 2025 (inter-semestre)', 'Apprentissage en ligne avec projets pratiques'],
                    en: ['Training from February to March 2025 (inter-semester)', 'Online learning with practical projects'],
                    ru: ['Обучение с февраля по март 2025 (межсеместровый период)', 'Онлайн-обучение с практическими проектами'],
                    de: ['Ausbildung von Februar bis März 2025 (Semesterferien)', 'Online-Lernen mit praktischen Projekten'],
                },
            },
            docs: [
                { src: '../assets/images/certs/cert2.jpeg',    title: { fr: 'Certificat Coursera', en: 'Coursera Certificate', ru: 'Сертификат Coursera', de: 'Coursera-Zertifikat' }, status: { fr: 'Certification Électronique 2025', en: 'Electronics Certification 2025', ru: 'Сертификация по электронике 2025', de: 'Elektronik-Zertifizierung 2025' } },
                { src: '../assets/images/certs/cert1.jpeg',    title: { fr: 'Certificat Coursera', en: 'Coursera Certificate', ru: 'Сертификат Coursera', de: 'Coursera-Zertifikat' }, status: { fr: 'Certification Électronique 2024', en: 'Electronics Certification 2024', ru: 'Сертификация по электронике 2024', de: 'Elektronik-Zertifizierung 2024' } },
                { src: '../assets/images/arduino/projet.png',  title: { fr: 'Projets Tinkercad', en: 'Tinkercad Projects', ru: 'Проекты Tinkercad', de: 'Tinkercad-Projekte' }, status: { fr: 'Simulations électroniques', en: 'Electronic simulations', ru: 'Электронные симуляции', de: 'Elektronische Simulationen' } },
                { src: '../assets/images/arduino/arduino2.png', title: { fr: 'Projets Wokwi / Arduino', en: 'Wokwi / Arduino Projects', ru: 'Проекты Wokwi / Arduino', de: 'Wokwi / Arduino-Projekte' }, status: { fr: 'Circuits électroniques', en: 'Electronic circuits', ru: 'Электронные схемы', de: 'Elektronische Schaltungen' } },
            ],
        },
        {
            id: 'estlc', icon: '🎯', color: '#84cc16', cls: 'period-estlc',
            year:  { fr: '2025 — Présent', en: '2025 — Present', ru: '2025 — Сейчас', de: '2025 — Gegenwart' },
            title: { fr: 'ESTLC — IA, Électronique & IoT', en: 'ESTLC — AI, Electronics & IoT', ru: 'ESTLC — ИИ, Электроника и IoT', de: 'ESTLC — KI, Elektronik & IoT' },
            institution: { fr: 'École Supérieure de Transport, Logistique et Commerce', en: 'Higher School of Transport, Logistics and Commerce', ru: 'Высшая школа транспорта, логистики и торговли', de: 'Höhere Schule für Transport, Logistik und Handel' },
            desc:  { fr: "Actuellement en formation à l'ESTLC où je poursuis des études orientées vers l'Intelligence Artificielle, l'Électronique, les Systèmes Embarqués et l'IoT. Cette orientation stratégique répond directement à ma passion pour les projets connectés et l'ingénierie électronique, illustrée par mon projet Smart Home AI.", en: 'Currently studying at ESTLC with a focus on Artificial Intelligence, Electronics, Embedded Systems and IoT. This strategic orientation directly addresses my passion for connected projects and electronic engineering, illustrated by my Smart Home AI project.', ru: "В настоящее время обучаюсь в ESTLC с акцентом на ИИ, электронику, встраиваемые системы и IoT.", de: 'Derzeit Studium an der ESTLC mit Fokus auf KI, Elektronik, eingebettete Systeme und IoT.' },
            items: {
                fr: ['Intelligence Artificielle (IA)', 'Électronique analogique et numérique', 'Systèmes Embarqués (ESP32, Arduino, FreeRTOS)', "Internet des Objets (IoT) & Protocoles MQTT", 'Programmation bas niveau et drivers'],
                en: ['Artificial Intelligence (AI)', 'Analog and digital electronics', 'Embedded Systems (ESP32, Arduino, FreeRTOS)', 'Internet of Things (IoT) & MQTT protocols', 'Low-level programming and drivers'],
                ru: ['Искусственный интеллект (ИИ)', 'Аналоговая и цифровая электроника', 'Встраиваемые системы (ESP32, Arduino, FreeRTOS)', 'Интернет вещей (IoT) и протоколы MQTT', 'Низкоуровневое программирование и драйверы'],
                de: ['Künstliche Intelligenz (KI)', 'Analoge und digitale Elektronik', 'Eingebettete Systeme (ESP32, Arduino, FreeRTOS)', 'Internet der Dinge (IoT) & MQTT-Protokolle', 'Low-Level-Programmierung und Treiber'],
            },
            acLabel: { fr: 'Spécialisations', en: 'Specializations', ru: 'Специализации', de: 'Spezialisierungen' },
            estlcHighlight: {
                title: { fr: 'Projet moteur : Smart Home AI', en: 'Driving project: Smart Home AI', ru: 'Ведущий проект: Smart Home AI', de: 'Leitprojekt: Smart Home AI' },
                desc: { fr: "Mon orientation vers l'ESTLC est directement motivée par mon projet Smart Home AI — un système IoT distribué complet avec ESP32-CAM, Arduino UNO, FreeRTOS, pipeline MQTT jusqu'au VPS, reconnaissance faciale MLBPH custom (C++/ctypes), assistant vocal Paulo en français, et architecture multi-maison avec auto-discovery.", en: 'My orientation towards ESTLC is directly motivated by my Smart Home AI project — a complete distributed IoT system with ESP32-CAM, Arduino UNO, FreeRTOS, MQTT pipeline to VPS, custom MLBPH facial recognition (C++/ctypes), French voice assistant Paulo, and multi-house architecture with auto-discovery.', ru: 'Моя ориентация на ESTLC напрямую мотивирована проектом Smart Home AI — полной распределённой системой IoT.', de: 'Meine Orientierung zur ESTLC ist direkt motiviert durch mein Smart Home AI-Projekt — ein vollständiges verteiltes IoT-System.' },
                items: {
                    fr: ['Contrôle de maison à distance', 'Multi-objets connectés', 'Télécommande universelle', 'Architecture scalable'],
                    en: ['Remote home control', 'Multiple connected objects', 'Universal remote', 'Scalable architecture'],
                    ru: ['Удалённое управление домом', 'Множество подключённых объектов', 'Универсальный пульт', 'Масштабируемая архитектура'],
                    de: ['Fernsteuerung des Hauses', 'Mehrere vernetzte Objekte', 'Universalfernbedienung', 'Skalierbare Architektur'],
                },
            },
        },
        {
            id: 'future', icon: '🚀', color: '#a855f7', cls: 'period-future',
            year:  { fr: '2025 et au-delà', en: '2025 and beyond', ru: '2025 и далее', de: '2025 und darüber hinaus' },
            title: { fr: 'Ingénierie Électronique & IoT', en: 'Electronic Engineering & IoT', ru: 'Электронная инженерия и IoT', de: 'Elektrotechnik & IoT' },
            institution: { fr: 'Spécialisation Avancée', en: 'Advanced Specialization', ru: 'Продвинутая специализация', de: 'Fortgeschrittene Spezialisierung' },
            desc:  { fr: "Poursuite de mes études vers une spécialisation en Ingénierie Électronique et IoT. Objectif de développer mes compétences techniques, travailler sur des projets innovants (systèmes embarqués, domotique intelligente, objets connectés) et contribuer au développement technologique au Cameroun et au-delà.", en: "Continuation of my studies towards a specialization in Electronic Engineering and IoT. Goal to develop my technical skills, work on innovative projects (embedded systems, smart home automation, connected objects) and contribute to technological development in Cameroon and beyond.", ru: "Продолжение обучения в направлении электронной инженерии и IoT. Цель — развивать технические навыки, работать над инновационными проектами.", de: 'Fortsetzung des Studiums in Richtung Elektrotechnik und IoT. Ziel: technische Fähigkeiten entwickeln, an innovativen Projekten arbeiten.' },
            items: {
                fr: ['Approfondir les compétences en électronique avancée', 'Développer des projets IoT et systèmes embarqués', 'Innovation en domotique et objets connectés', 'Contribuer aux technologies modernes en Afrique'],
                en: ['Deepen advanced electronics skills', 'Develop IoT projects and embedded systems', 'Innovation in home automation and connected objects', 'Contribute to modern technologies in Africa'],
                ru: ['Углубление навыков в продвинутой электронике', 'Развитие проектов IoT и встраиваемых систем', 'Инновации в домашней автоматизации', 'Вклад в современные технологии в Африке'],
                de: ['Vertiefung der Elektronikkenntnisse', 'Entwicklung von IoT-Projekten und eingebetteten Systemen', 'Innovation in der Hausautomation', 'Beitrag zu modernen Technologien in Afrika'],
            },
            acLabel: { fr: 'Objectifs Futurs', en: 'Future Goals', ru: 'Будущие цели', de: 'Zukünftige Ziele' },
        },
    ];

    /* Bilan stats */
    const SUMMARY_STATS = [
        { value: 'Solide', color: '#3b82f6',
          label: { fr: 'Parcours Déterminé', en: 'Determined Journey', ru: 'Решительный путь', de: 'Entschlossener Weg' } },
        { value: '2', color: '#f59e0b',
          label: { fr: 'Reprise de Classe', en: 'Class Retakes', ru: 'Повторные попытки', de: 'Klassenwiederholungen' } },
        { value: '2', color: '#10b981',
          label: { fr: 'Saut de Classe', en: 'Grade Skips', ru: 'Пропуски класса', de: 'Klassensprünge' } },
        { value: '5+', color: '#8b5cf6',
          label: { fr: 'Diplômes & Certifications', en: 'Diplomas & Certifications', ru: 'Дипломов и сертификатов', de: 'Diplome & Zertifikate' } },
        { value: '+', color: '#ec4899',
          label: { fr: 'Formation Continue', en: 'Continuous Training', ru: 'Непрерывное обучение', de: 'Weiterbildung' } },
    ];

    /* ════════════════════════════════════════════════════════
       BUILD HTML — injection complète comme sport.js
    ════════════════════════════════════════════════════════ */
    main.innerHTML = `

    <!-- ══ HERO ══════════════════════════════════════════ -->
    <div class="cursus-hero-wrap">
        <div class="cursus-hero-text">
            <h1>
                <span class="graduation-float">🎓</span>
                <span data-i18n="cursus.hero.title">
                    ${t({ fr: 'Mon Cursus Scolaire', en: 'My Educational Background', ru: 'Мой образовательный путь', de: 'Mein Bildungsweg' })}
                </span>
            </h1>
            <p data-i18n="cursus.hero.sub">
                ${t({ fr: "Un parcours solide et déterminé vers l'ingénierie électronique et l'IoT", en: 'A solid and determined journey towards electronic engineering and IoT', ru: 'Твёрдый и целеустремлённый путь к электронной инженерии и IoT', de: 'Ein solider und entschlossener Weg zur Elektrotechnik und IoT' })}
            </p>
            <!-- Stat counters -->
            <div class="cursus-hero-stats">
                ${STATS.map(s => `
                <div class="chs">
                    <span class="chs-icon">${s.icon}</span>
                    <span class="chs-val" data-target="${s.value}" data-suffix="${s.suffix}" style="color:${s.color}">0${s.suffix}</span>
                    <span class="chs-lbl">${t(s.label)}</span>
                </div>`).join('')}
            </div>
        </div>
    </div>

    <div class="about-body">

        <!-- ══ TIMELINE ══════════════════════════════════ -->
        <div class="about-section-header fade-in-up">
            <span class="section-tag">
                ${t({ fr: 'PARCOURS', en: 'JOURNEY', ru: 'ПУТЬ', de: 'WEG' })}
            </span>
            <h2>${t({ fr: 'Ma Formation', en: 'My Education', ru: 'Моё образование', de: 'Meine Ausbildung' })}</h2>
            <p class="section-sub">
                ${t({ fr: "De la naissance à l'ESTLC, un parcours riche en découvertes et en détermination", en: 'From birth to ESTLC, a journey rich in discoveries and determination', ru: 'От рождения до ESTLC — путь, богатый открытиями и решимостью', de: 'Von der Geburt bis zur ESTLC — ein Weg voller Entdeckungen und Entschlossenheit' })}
            </p>
        </div>

        <div class="cursus-timeline">
            ${TIMELINE.map((item, i) => `
            <div class="cursus-period ${item.cls} stagger-${(i % 4) + 1}" id="tl-${item.id}">
                <div class="period-header">
                    <div class="period-icon" style="color:${item.color}">${item.icon}</div>
                    <div class="period-meta">
                        <div class="period-years" style="color:${item.color}">${t(item.year)}</div>
                        <h3>${t(item.title)}</h3>
                        <div class="period-institution">${t(item.institution)}</div>
                    </div>
                </div>
                <div class="period-content">
                    <div class="period-description">${t(item.desc)}</div>

                    ${item.special ? `
                    <div class="special-mentions">
                        <h4><i class="fas fa-medal"></i> ${t(item.special.title)}</h4>
                        ${(item.special.items[L] || item.special.items.fr).map(it => `
                        <div class="mention-item">
                            <div class="mention-icon"><i class="fas fa-star"></i></div>
                            <span>${it}</span>
                        </div>`).join('')}
                    </div>` : ''}

                    ${item.details ? `
                    <div class="special-mentions">
                        <h4><i class="fas fa-calendar-alt"></i> ${t(item.details.title)}</h4>
                        ${(item.details.items[L] || item.details.items.fr).map(it => `
                        <div class="mention-item">
                            <div class="mention-icon"><i class="fas fa-check"></i></div>
                            <span>${it}</span>
                        </div>`).join('')}
                    </div>` : ''}

                    <div class="achievements">
                        <h4><i class="fas fa-trophy"></i> ${t(item.acLabel)}</h4>
                        ${(item.items[L] || item.items.fr).map(it => `
                        <div class="achievement-item">
                            <div class="achievement-icon"><i class="fas fa-check-circle"></i></div>
                            <span>${it}</span>
                        </div>`).join('')}
                    </div>

                    ${item.estlcHighlight ? `
                    <div class="estlc-highlight">
                        <h4><i class="fas fa-microchip"></i> ${t(item.estlcHighlight.title)}</h4>
                        <p class="period-description">${t(item.estlcHighlight.desc)}</p>
                        <div class="estlc-grid">
                            ${(item.estlcHighlight.items[L] || item.estlcHighlight.items.fr).map(it => `
                            <div class="estlc-item">
                                <i class="fas fa-bolt"></i>
                                <span><strong>${it}</strong></span>
                            </div>`).join('')}
                        </div>
                    </div>` : ''}

                    ${item.docs ? `
                    <div class="documents-section">
                        <h4><i class="fas fa-folder-open"></i> ${t({ fr: 'Documents', en: 'Documents', ru: 'Документы', de: 'Dokumente' })}</h4>
                        <div class="documents-grid">
                            ${item.docs.map(doc => `
                            <div class="document-card">
                                <img src="${doc.src}" alt="${t(doc.title)}" loading="lazy"
                                     onerror="this.closest('.document-card').classList.add('img-error'); this.style.display='none';">
                                <div class="document-icon"><i class="fas fa-file-alt"></i></div>
                                <div class="document-title">${t(doc.title)}</div>
                                <div class="document-status">${t(doc.status)}</div>
                            </div>`).join('')}
                        </div>
                    </div>` : ''}

                </div>
            </div>`).join('')}
        </div>

        <!-- ══ BILAN ═════════════════════════════════════ -->
        <div class="cursus-summary fade-in-up">
            <h3>
                <i class="fas fa-chart-line"></i>
                ${t({ fr: 'Bilan de Mon Parcours', en: 'Summary of My Journey', ru: 'Итоги моего пути', de: 'Zusammenfassung meines Weges' })}
            </h3>
            <div class="summary-stats">
                ${SUMMARY_STATS.map(s => `
                <div class="summary-stat-card">
                    <div class="stat-number" style="color:${s.color}">${s.value}</div>
                    <div class="stat-label">${t(s.label)}</div>
                </div>`).join('')}
            </div>
            <div class="philosophy-box">
                <h4><i class="fas fa-quote-left"></i> ${t({ fr: 'Ma Philosophie', en: 'My Philosophy', ru: 'Моя философie', de: 'Meine Philosophie' })}</h4>
                <p>${t({ fr: "\"Le succès n'est pas une destination, mais un voyage. Chaque étape de mon parcours, y compris les moments difficiles, m'ont appris quelque chose d'important. La persévérance et la volonté d'apprendre continuellement sont mes moteurs.\"", en: '"Success is not a destination, but a journey. Each step of my journey, including difficult moments, has taught me something important. Perseverance and the will to learn continuously are my driving forces."', ru: '"Успех — это не пункт назначения, а путешествие. Каждый этап, включая трудные моменты, научил меня чему-то важному. Настойчивость и желание учиться — мои движущие силы."', de: '"Erfolg ist kein Ziel, sondern eine Reise. Jeder Schritt, einschließlich schwieriger Momente, hat mir etwas Wichtiges beigebracht. Beharrlichkeit und Lernwille sind meine Antriebskräfte."' })}</p>
            </div>
        </div>

        <!-- ══ CTA CONTACT ═══════════════════════════════ -->
        <div class="cursus-cta fade-in-up">
            <h3>${t({ fr: 'Continuons la Conversation', en: "Let's Keep Talking", ru: 'Давайте продолжим разговор', de: 'Lassen Sie uns weiterreden' })}</h3>
            <p>${t({ fr: "Intéressé par mon parcours ou souhaitez discuter de projets en électronique et IoT ? Contactez-moi.", en: 'Interested in my background or want to discuss electronics and IoT projects? Contact me.', ru: 'Интересует мой путь или хотите обсудить проекты в электронике и IoT? Свяжитесь со мной.', de: 'Interessiert an meinem Werdegang oder möchten Sie Elektronik- und IoT-Projekte besprechen? Kontaktieren Sie mich.' })}</p>
            <div class="sport-cta-btns">
                <a href="https://wa.me/237673485193" class="cta-btn cta-whatsapp" target="_blank" rel="noopener">
                    <i class="fab fa-whatsapp"></i> WhatsApp
                </a>
                <a href="mailto:contact@services-ztf.com" class="cta-btn cta-email">
                    <i class="fas fa-envelope"></i> Email
                </a>
                <a href="../contact.html" class="cta-btn cta-form">
                    <i class="fas fa-paper-plane"></i>
                    ${t({ fr: 'Formulaire', en: 'Form', ru: 'Форма', de: 'Formular' })}
                </a>
            </div>
        </div>

    </div><!-- /about-body -->

    <!-- ══ LIGHTBOX ═══════════════════════════════════════ -->
    <div class="cursus-lightbox" id="cursusLightbox">
        <button class="clb-close" id="clbClose"><i class="fas fa-times"></i></button>
        <button class="clb-prev"  id="clbPrev"><i class="fas fa-chevron-left"></i></button>
        <button class="clb-next"  id="clbNext"><i class="fas fa-chevron-right"></i></button>
        <div class="clb-inner">
            <img src="" alt="" id="clbImg">
            <p id="clbCap"></p>
        </div>
    </div>`;

    /* ════════════════════════════════════════════════════════
       INTERSECTION OBSERVER
    ════════════════════════════════════════════════════════ */
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    main.querySelectorAll('.fade-in-up, .cursus-period').forEach(el => obs.observe(el));

    /* ════════════════════════════════════════════════════════
       STAT COUNTERS
    ════════════════════════════════════════════════════════ */
    const heroObs = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) return;
        heroObs.disconnect();
        main.querySelectorAll('.chs-val[data-target]').forEach(el => {
            const target = +el.dataset.target;
            const suffix = el.dataset.suffix || '';
            let cur = 0;
            const step = Math.ceil(target / 40);
            const timer = setInterval(() => {
                cur = Math.min(cur + step, target);
                el.textContent = cur + suffix;
                if (cur >= target) clearInterval(timer);
            }, 28);
        });
    }, { threshold: 0.4 });
    const statsEl = main.querySelector('.cursus-hero-stats');
    if (statsEl) heroObs.observe(statsEl);

    /* ════════════════════════════════════════════════════════
       LIGHTBOX — documents images
    ════════════════════════════════════════════════════════ */
    const lb    = document.getElementById('cursusLightbox');
    const lbImg = document.getElementById('clbImg');
    const lbCap = document.getElementById('clbCap');
    const lbCl  = document.getElementById('clbClose');
    const lbPv  = document.getElementById('clbPrev');
    const lbNx  = document.getElementById('clbNext');

    let imgs = [], lbIdx = 0;

    const openLb = (i) => {
        lbIdx = ((i % imgs.length) + imgs.length) % imgs.length;
        lbImg.src = imgs[lbIdx].src;
        lbCap.textContent = imgs[lbIdx].alt;
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
    };
    const closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };

    lbCl?.addEventListener('click', closeLb);
    lbPv?.addEventListener('click', () => openLb(lbIdx - 1));
    lbNx?.addEventListener('click', () => openLb(lbIdx + 1));
    lb?.addEventListener('click', e => { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', e => {
        if (!lb?.classList.contains('open')) return;
        if (e.key === 'Escape') closeLb();
        if (e.key === 'ArrowLeft') openLb(lbIdx - 1);
        if (e.key === 'ArrowRight') openLb(lbIdx + 1);
    });

    setTimeout(() => {
        imgs = [...main.querySelectorAll('.document-card img')].filter(img => img.complete && img.naturalWidth > 0 && img.style.display !== 'none');
        main.querySelectorAll('.document-card img').forEach(img => {
            img.style.cursor = 'zoom-in';
            img.addEventListener('click', () => {
                const i = imgs.findIndex(x => x === img);
                if (i !== -1) openLb(i);
            });
        });
    }, 1200);

    /* ════════════════════════════════════════════════════════
       TRADUCTIONS — event languageChanged
    ════════════════════════════════════════════════════════ */
    document.addEventListener('languageChanged', e => {
        const nl = e.detail.language;
        const tl = obj => obj[nl] || obj.fr;

        /* Hero */
        const setT = (sel, obj) => { const el = main.querySelector(sel); if (el) el.textContent = tl(obj); };
        setT('[data-i18n="cursus.hero.title"]', { fr: 'Mon Cursus Scolaire', en: 'My Educational Background', ru: 'Мой образовательный путь', de: 'Mein Bildungsweg' });
        setT('[data-i18n="cursus.hero.sub"]',   { fr: "Un parcours solide et déterminé vers l'ingénierie électronique et l'IoT", en: 'A solid and determined journey towards electronic engineering and IoT', ru: 'Твёрдый путь к электронной инженерии и IoT', de: 'Ein solider Weg zur Elektrotechnik und IoT' });

        /* Stats labels */
        main.querySelectorAll('.chs-lbl').forEach((el, i) => { if (STATS[i]) el.textContent = tl(STATS[i].label); });

        /* Timeline */
        TIMELINE.forEach(item => {
            const el = main.querySelector(`#tl-${item.id}`);
            if (!el) return;

            const yr  = el.querySelector('.period-years');
            const tt  = el.querySelector('.period-meta h3');
            const ins = el.querySelector('.period-institution');
            const bd  = el.querySelector('.period-description');

            if (yr)  yr.textContent  = tl(item.year);
            if (tt)  tt.textContent  = tl(item.title);
            if (ins) ins.textContent = tl(item.institution);
            if (bd)  bd.textContent  = tl(item.desc);

            /* Achievements */
            const ach = el.querySelector('.achievements');
            if (ach) {
                const h4 = ach.querySelector('h4');
                if (h4) h4.innerHTML = `<i class="fas fa-trophy"></i> ${tl(item.acLabel)}`;
                ach.querySelectorAll('.achievement-item').forEach(it => it.remove());
                ach.insertAdjacentHTML('beforeend',
                    (item.items[nl] || item.items.fr).map(it => `
                    <div class="achievement-item">
                        <div class="achievement-icon"><i class="fas fa-check-circle"></i></div>
                        <span>${it}</span>
                    </div>`).join(''));
            }

            /* Special mentions */
            if (item.special) {
                const sm = el.querySelector('.special-mentions');
                if (sm) {
                    const h4 = sm.querySelector('h4');
                    if (h4) h4.innerHTML = `<i class="fas fa-medal"></i> ${tl(item.special.title)}`;
                    sm.querySelectorAll('.mention-item').forEach(it => it.remove());
                    sm.insertAdjacentHTML('beforeend',
                        (item.special.items[nl] || item.special.items.fr).map(it => `
                        <div class="mention-item">
                            <div class="mention-icon"><i class="fas fa-star"></i></div>
                            <span>${it}</span>
                        </div>`).join(''));
                }
            }

            /* Details */
            if (item.details) {
                const dt = el.querySelectorAll('.special-mentions')[item.special ? 1 : 0];
                if (dt) {
                    const h4 = dt.querySelector('h4');
                    if (h4) h4.innerHTML = `<i class="fas fa-calendar-alt"></i> ${tl(item.details.title)}`;
                    dt.querySelectorAll('.mention-item').forEach(it => it.remove());
                    dt.insertAdjacentHTML('beforeend',
                        (item.details.items[nl] || item.details.items.fr).map(it => `
                        <div class="mention-item">
                            <div class="mention-icon"><i class="fas fa-check"></i></div>
                            <span>${it}</span>
                        </div>`).join(''));
                }
            }

            /* ESTLC highlight */
            if (item.estlcHighlight) {
                const eh = el.querySelector('.estlc-highlight');
                if (eh) {
                    const h4 = eh.querySelector('h4');
                    if (h4) h4.innerHTML = `<i class="fas fa-microchip"></i> ${tl(item.estlcHighlight.title)}`;
                    const p = eh.querySelector('p');
                    if (p) p.textContent = tl(item.estlcHighlight.desc);
                    const grid = eh.querySelector('.estlc-grid');
                    if (grid) {
                        grid.innerHTML = (item.estlcHighlight.items[nl] || item.estlcHighlight.items.fr).map(it => `
                            <div class="estlc-item">
                                <i class="fas fa-bolt"></i>
                                <span><strong>${it}</strong></span>
                            </div>`).join('');
                    }
                }
            }

            /* Documents */
            if (item.docs) {
                const ds = el.querySelector('.documents-section');
                if (ds) {
                    const h4 = ds.querySelector('h4');
                    if (h4) h4.innerHTML = `<i class="fas fa-folder-open"></i> ${tl({ fr: 'Documents', en: 'Documents', ru: 'Документы', de: 'Dokumente' })}`;
                    ds.querySelectorAll('.document-card').forEach((card, ci) => {
                        const doc = item.docs[ci]; if (!doc) return;
                        const title  = card.querySelector('.document-title');
                        const status = card.querySelector('.document-status');
                        if (title)  title.textContent  = tl(doc.title);
                        if (status) status.textContent = tl(doc.status);
                    });
                }
            }
        });

        /* Section header */
        const hdr = main.querySelector('.about-section-header');
        if (hdr) {
            const tg = hdr.querySelector('.section-tag');
            const h2 = hdr.querySelector('h2');
            const sb = hdr.querySelector('.section-sub');
            if (tg) tg.textContent = tl({ fr: 'PARCOURS', en: 'JOURNEY', ru: 'ПУТЬ', de: 'WEG' });
            if (h2) h2.textContent = tl({ fr: 'Ma Formation', en: 'My Education', ru: 'Моё образование', de: 'Meine Ausbildung' });
            if (sb) sb.textContent = tl({ fr: "De la naissance à l'ESTLC, un parcours riche en découvertes et en détermination", en: 'From birth to ESTLC, a journey rich in discoveries and determination', ru: 'От рождения до ESTLC — путь, богатый открытиями', de: 'Von der Geburt bis zur ESTLC — ein Weg voller Entdeckungen' });
        }

        /* Summary */
        const sumTitle = main.querySelector('.cursus-summary h3');
        if (sumTitle) sumTitle.innerHTML = `<i class="fas fa-chart-line"></i> ${tl({ fr: 'Bilan de Mon Parcours', en: 'Summary of My Journey', ru: 'Итоги моего пути', de: 'Zusammenfassung meines Weges' })}`;

        main.querySelectorAll('.summary-stat-card').forEach((card, i) => {
            const s = SUMMARY_STATS[i]; if (!s) return;
            const lbl = card.querySelector('.stat-label');
            if (lbl) lbl.textContent = tl(s.label);
        });

        const philTitle = main.querySelector('.philosophy-box h4');
        if (philTitle) philTitle.innerHTML = `<i class="fas fa-quote-left"></i> ${tl({ fr: 'Ma Philosophie', en: 'My Philosophy', ru: 'Моя философия', de: 'Meine Philosophie' })}`;
        const philP = main.querySelector('.philosophy-box p');
        if (philP) philP.textContent = tl({ fr: "\"Le succès n'est pas une destination, mais un voyage. Chaque étape de mon parcours, y compris les moments difficiles, m'ont appris quelque chose d'important. La persévérance et la volonté d'apprendre continuellement sont mes moteurs.\"", en: '"Success is not a destination, but a journey. Each step of my journey, including difficult moments, has taught me something important. Perseverance and the will to learn continuously are my driving forces."', ru: '"Успех — это не пункт назначения, а путешествие. Настойчивость и желание учиться — мои движущие силы."', de: '"Erfolg ist kein Ziel, sondern eine Reise. Beharrlichkeit und Lernwille sind meine Antriebskräfte."' });

        /* CTA */
        const ctaH3 = main.querySelector('.cursus-cta h3');
        if (ctaH3) ctaH3.textContent = tl({ fr: 'Continuons la Conversation', en: "Let's Keep Talking", ru: 'Давайте продолжим разговор', de: 'Lassen Sie uns weiterreden' });
        const ctaP = main.querySelector('.cursus-cta p');
        if (ctaP) ctaP.textContent = tl({ fr: "Intéressé par mon parcours ou souhaitez discuter de projets en électronique et IoT ? Contactez-moi.", en: 'Interested in my background or want to discuss electronics and IoT projects? Contact me.', ru: 'Интересует мой путь или хотите обсудить проекты в электронике и IoT? Свяжитесь со мной.', de: 'Interessiert an meinem Werdegang oder möchten Sie Elektronik- und IoT-Projekte besprechen? Kontaktieren Sie mich.' });
    });
});
