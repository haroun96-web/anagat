/**
 * ANAGAT Website Script - Multi-language support (AR, FR, EN)
 */

const translations = {
    ar: {
        dir: "rtl",
        nav_home: "الرئيسية",
        nav_about: "عن الجمعية",
        nav_members: "المكتب الوطني",
        nav_offices: "المكاتب الولائية",
        nav_experts: "الخبراء",
        nav_activities: "النشاطات",
        nav_projects: "المشاريع",
        nav_contact: "اتصل بنا",
        header_title: "الجمعية الوطنية الجزائرية للجغرافيا والتهيئة الإقليمية، التخطيط والاستشراف",
        header_sub: "المنصة الاستراتيجية الرسمية لتعريف الأعضاء، رصد النشاطات العلمية والمشاريع التنموية في الجزائر",
        header_accreditation: "جمعية وطنية · اعتماد 026/2023 · وزارة الداخلية والجماعات المحلية والنقل",
        stats_members: "عضو",
        stats_offices: "مكتب ولائي",
        stats_events: "نشاط علمي",
        about_title: "عن الجمعية",
        about_text: "تعتبر الجمعية الوطنية الجزائرية للجغرافيا والتهيئة الإقليمية، التخطيط والاستشراف صرحاً علمياً يجمع نخبة من الخبراء والباحثين في مجالات الجغرافيا، الاستشراف، والتهيئة العمرانية. نهدف إلى المساهمة الفعالة في التنمية الوطنية من خلال الدراسات الميدانية ونظم المعلومات الجغرافية.",
        members_title: "أعضاء المكتب الوطني",
        members_badge: "مكتب وطني",
        offices_title: "المكاتب الولائية",
        offices_badge: "مكتب ولائي",
        offices_head: "رئيس المكتب",
        experts_title: "خبراء وباحثو الجمعية",
        activities_title: "حصيلة النشاطات العلمية",
        act_study: "الأيام الدراسية",
        act_meetings: "الملتقيات الوطنية",
        act_seminars: "الندوات العلمية",
        projects_title: "الأنشطة الميدانية والمشاريع",
        contact_title: "اتصل بنا",
        contact_hq: "المقر",
        contact_hq_val: "الجزائر العاصمة / سطيف",
        contact_email: "البريد الإلكتروني",
        contact_phone: "الهاتف",
        form_name: "الاسم الكامل",
        form_email: "البريد الإلكتروني",
        form_subject: "الموضوع",
        form_message: "رسالتك...",
        form_submit: "إرسال الرسالة",
        footer_desc: "الجمعية الوطنية الجزائرية للجغرافيا والتخطيط الإقليمي. ريادة في الاستشراف الجغرافي.",
        footer_links: "روابط سريعة",
        footer_contact: "تواصل معنا",
        footer_copy: "جميع الحقوق محفوظة للجمعية الوطنية الجزائرية للجغرافيا والتهيئة الإقليمية، التخطيط والاستشراف"
    },
    fr: {
        dir: "ltr",
        nav_home: "Accueil",
        nav_about: "À propos",
        nav_members: "Bureau National",
        nav_offices: "Bureaux de Wilaya",
        nav_experts: "Experts",
        nav_activities: "Activités",
        nav_projects: "Projets",
        nav_contact: "Contactez-nous",
        header_title: "Association Nationale Algérienne de Géographie et d'Aménagement du Territoire, Planification et Prospective",
        header_sub: "Plateforme stratégique officielle pour l'identification des membres, le suivi des activités scientifiques et des projets de développement en Algérie.",
        header_accreditation: "Association Nationale · Agrément 026/2023 · Ministère de l'Intérieur",
        stats_members: "Membres",
        stats_offices: "Bureaux",
        stats_events: "Événements",
        about_title: "À propos de l'ANAGAT",
        about_text: "L'Association Nationale Algérienne de Géographie et d'Aménagement du Territoire (ANAGAT) est une institution scientifique regroupant l'élite des experts et chercheurs en géographie, prospective et aménagement urbain. Notre objectif est de contribuer au développement national via des études de terrain et des systèmes d'information géographique.",
        members_title: "Membres du Bureau National",
        members_badge: "Bureau National",
        offices_title: "Bureaux de Wilaya",
        offices_badge: "Bureau Wilaya",
        offices_head: "Chef de Bureau",
        experts_title: "Experts et Chercheurs",
        activities_title: "Bilan des Activités Scientifiques",
        act_study: "Journées d'Études",
        act_meetings: "Colloques Nationaux",
        act_seminars: "Séminaires Scientifiques",
        projects_title: "Activités de Terrain et Projets",
        contact_title: "Contactez-nous",
        contact_hq: "Siège social",
        contact_hq_val: "Alger / Sétif",
        contact_email: "E-mail",
        contact_phone: "Téléphone",
        form_name: "Nom complet",
        form_email: "Adresse e-mail",
        form_subject: "Sujet",
        form_message: "Votre message...",
        form_submit: "Envoyer le message",
        footer_desc: "Association Nationale Algérienne de Géographie et d'Aménagement du Territoire. Leader en prospective géographique.",
        footer_links: "Liens rapides",
        footer_contact: "Contact",
        footer_copy: "Tous droits réservés à l'ANAGAT - 2024"
    },
    en: {
        dir: "ltr",
        nav_home: "Home",
        nav_about: "About",
        nav_members: "National Board",
        nav_offices: "Provincial Offices",
        nav_experts: "Experts",
        nav_activities: "Activities",
        nav_projects: "Projects",
        nav_contact: "Contact Us",
        header_title: "Algerian National Association for Geography and Regional Planning, Planning and Foresight",
        header_sub: "Official strategic platform for member identification, monitoring of scientific activities and development projects in Algeria.",
        header_accreditation: "National Association · Accreditation 026/2023 · Ministry of Interior",
        stats_members: "Members",
        stats_offices: "Offices",
        stats_events: "Events",
        about_title: "About ANAGAT",
        about_text: "The Algerian National Association for Geography and Regional Planning (ANAGAT) is a scientific institution bringing together elite experts and researchers in geography, foresight, and urban planning. We aim to contribute to national development through field studies and GIS.",
        members_title: "National Board Members",
        members_badge: "National Board",
        offices_title: "Provincial Offices",
        offices_badge: "Provincial",
        offices_head: "Head of Office",
        experts_title: "Experts and Researchers",
        activities_title: "Scientific Activities Report",
        act_study: "Study Days",
        act_meetings: "National Symposia",
        act_seminars: "Scientific Seminars",
        projects_title: "Field Activities and Projects",
        contact_title: "Contact Us",
        contact_hq: "Headquarters",
        contact_hq_val: "Algiers / Setif",
        contact_email: "Email",
        contact_phone: "Phone",
        form_name: "Full Name",
        form_email: "Email Address",
        form_subject: "Subject",
        form_message: "Your message...",
        form_submit: "Send Message",
        footer_desc: "Algerian National Association for Geography and Regional Planning. Leader in geographical foresight.",
        footer_links: "Quick Links",
        footer_contact: "Get in touch",
        footer_copy: "All rights reserved to ANAGAT - 2024"
    }
};

let currentLang = localStorage.getItem('anagat_lang') || 'ar';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('anagat_lang', lang);
    const t = translations[lang];

    // Update document attributes
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    document.body.style.direction = t.dir;

    // Update static text elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = t[key];
            } else {
                el.innerText = t[key];
            }
        }
    });

    // Update active state in switcher
    document.querySelectorAll('.lang-switch button').forEach(btn => {
        btn.classList.remove('active');
    });
    const activeBtn = document.getElementById(`lang-${lang}`);
    if (activeBtn) activeBtn.classList.add('active');

    // Re-render dynamic elements
    renderMembers();
    renderOffices();
    renderExperts();
    renderProjects();
    updateStats();
}

// بيانات أعضاء المكتب الوطني والولائي
const members = [
    {
        name: "Amine Achouri",
        title: "رئيس الجمعية",
        specialty: "طالب دكتوراه / مسير شركة / جامعة سطيف",
        photo: "images/Avatar.jpg"
    },
    {
        name: "Ahmed Bouguerra",
        title: "الأمين العام",
        specialty: "مهندس دولة، الجماعات المحلية / بلدية صالح باي",
        photo: "images/Avatar.jpg"
    },
    {
        name: "Rabah Kheloui",
        title: "النائب الأول للرئيس",
        specialty: "مهندس دولة، الجماعات المحلية / الجزائر العاصمة",
        photo: "images/Avatar.jpg"
    },
    {
        name: "Seif El Islam Ben Ennia",
        title: "النائب الثاني المكلف بالإعلام",
        specialty: "عامل، قطاع خاص / الحضنة، سطيف",
        photo: "images/Avatar.jpg"
    },
    {
        name: "Cherif Massaoudi",
        title: "أمين المال",
        specialty: "مهندس أول، ولاية سطيف / مركز موكلان",
        photo: "images/Avatar.jpg"
    },
    {
        name: "Asma Bella",
        title: "نائب الأمين العام",
        specialty: "مهندس دولة / قطاع خاص / لعرارسة، سطيف",
        photo: "images/Avatar.jpg"
    },
    {
        name: "Djaber Chergui",
        title: "نائب أمين المال",
        specialty: "حرفي حر / الرصفة، سطيف",
        photo: "images/Avatar.jpg"
    },
    {
        name: "Rafik Maaziz",
        title: "عضو",
        specialty: "حرفي حر / عين أرنات، سطيف",
        photo: "images/Avatar.jpg"
    },
    {
        name: "Azzedine Belaiba",
        title: "عضو",
        specialty: "مهندس أول، مديرية المسح / برج بوعريريج",
        photo: "images/Avatar.jpg"
    },
    {
        name: "Oussama Taleb",
        title: "عضو",
        specialty: "عين عبيد، قسنطينة",
        photo: "images/Avatar.jpg"
    },
    {
        name: "Abdelrahim Khattala",
        title: "عضو",
        specialty: "أستاذ تعليم ثانوي / مديرية التربية، سطيف",
        photo: "images/Avatar.jpg"
    },
    {
        name: "Feryal Chaaban",
        title: "عضو",
        specialty: "درقينة، بجاية",
        photo: "images/Avatar.jpg"
    }
];

// بيانات الخبراء والباحثين
const experts = [
    {
        name: "Dr. Habibi Yahyaoui",
        title: "مدير معهد علوم الأرض والكون",
        specialty: "باحث في الجغرافيا وتهيئة الاقليم",
        photo: "images/Avatar.jpg"
    },
    {
        name: "Pr. Ouahiba Bouchama",
        title: "المدرسة العليا للأساتذة بوزريعة",
        specialty: "باحثة في الجغرافيا وتهيئة الاقليم",
        photo: "images/Avatar.jpg"
    },
    {
        name: "Dr. Said Ahmed Soufiane",
        title: "جامعة عنابة",
        specialty: "باحث في الجغرافيا والتهيئة الحضرية",
        photo: "images/Avatar.jpg"
    }
];

// بيانات الأنشطة والمشاريع
const projects = [
    {
        title: "اتفاقية مع مركز البحث في تهيئة الإقليم (CRAT)",
        desc: "إبرام اتفاقية تعاون استراتيجي مع مركز البحث في تهيئة الإقليم بمدينة قسنطينة لتعزيز الدراسات الجغرافية الميدانية.",
        photo: "images/Agreement_CRAT.jpg"
    },
    {
        title: "اتفاقية تعاون مع جامعة باتنة 2",
        desc: "توقيع مذكر تفاهم مع جامعة مصطفى بن بولعيد بباتنة لتبادل الخبرات العلمية وتدريب الطلبة في تخصصات الجغرافيا.",
        photo: "images/Agreement_Batna.jpg"
    },
    {
        title: "اتفاقية مع المدرسة الوطنية للساحل",
        desc: "شراكة علمية مع المدرسة الوطنية العليا لعلوم البحر وتهيئة الساحل لدراسة التحولات البيئية في المناطق الساحلية.",
        photo: "images/Agreement_ENSSMAL.jpg"
    },
    {
        title: "اتفاقية مع جامعة أم البواقي",
        desc: "اتفاق إطاري يجمع الجمعية بجامعة العربي بن مهيدي بأم البواقي لتطوير البحوث المتعلقة بالتخطيط الإقليمي المستدام.",
        photo: "images/Agreement_OEB.jpg"
    }
];

// بيانات المكاتب الولائية
const provincialOffices = [
    {
        wilaya: "مكتب ولاية سطيف",
        head: "خيرالدين بارة",
        photo: "images/Avatar.jpg",
        phone: "+213 (0) 661 XX XX XX",
        email: "setif@anagat.dz"
    },
    {
        wilaya: "مكتب ولاية باتنة",
        head: "هارون بن أم العز",
        photo: "images/Avatar.jpg",
        phone: "+213 (0) 661 XX XX XX",
        email: "batna@anagat.dz"
    },
    {
        wilaya: "مكتب ولاية الجزائر",
        head: "ليلى بوشامة",
        photo: "images/Avatar.jpg",
        phone: "+213 (0) 555 XX XX XX",
        email: "alger@anagat.dz"
    },
    {
        wilaya: "مكتب ولاية قسنطينة",
        head: "أسامة طالب",
        photo: "images/Avatar.jpg",
        phone: "+213 (0) 770 XX XX XX",
        email: "constantine@anagat.dz"
    },
    {
        wilaya: "مكتب ولاية برج بوعريريج",
        head: " سفيان معبد",
        photo: "images/Avatar.jpg",
        phone: "+213 (0) 662 XX XX XX",
        email: "bba@anagat.dz"
    },
    {
        wilaya: "مكتب ولاية بجاية",
        head: "مراد يحياوي",
        photo: "images/Avatar.jpg",
        phone: "+213 (0) 560 XX XX XX",
        email: "bejaia@anagat.dz"
    }
];

// إحصائيات الجمعية (يمكن ربطها بـ API مستقبلاً)
const statsData = {
    members: members.length + 100, // عدد أعضاء المكتب
    experts: experts.length + 130, // عدد الخبراء
    offices: 18,
    events: projects.length + 38,
    studyDays: 12,
    meetings: 15,
    seminars: 24
};

/**
 * دالة لتحديث العدادات في الصفحة
 */
function updateStats() {
    const t = translations[currentLang];
    document.getElementById("total-members").innerText = statsData.members;
    document.getElementById("total-offices").innerText = statsData.offices;
    document.getElementById("total-events").innerText = statsData.events;

    document.getElementById("days-study").innerText = statsData.studyDays;
    document.getElementById("meetings").innerText = statsData.meetings;
    document.getElementById("seminars").innerText = statsData.seminars;

    // Update labels if needed (handled by data-i18n mostly, but good to be safe)
}

/**
 * دالة لعرض الأعضاء في الشبكة
 */
function renderMembers() {
    const membersGrid = document.getElementById("members-grid");
    if (!membersGrid) return;

    const t = translations[currentLang];
    membersGrid.innerHTML = members.map(member => `
        <div class="member-card">
            <div class="card-badge">${t.members_badge}</div>
            <img src="${member.photo}" alt="${member.name}">
            <h3>${member.name}</h3>
            <p style="color: var(--primary); font-weight: bold;">${member.title}</p>
            <p>${member.specialty}</p>
        </div>
    `).join('');
}

/**
 * دالة لعرض الخبراء في الشبكة
 */
function renderExperts() {
    const expertsGrid = document.getElementById("experts-grid");
    if (!expertsGrid) return;

    expertsGrid.innerHTML = experts.map(expert => `
        <div class="member-card expert-card">
            <img src="${expert.photo}" alt="${expert.name}">
            <h3>${expert.name}</h3>
            <p style="color: var(--primary-light); font-weight: bold;">${expert.title}</p>
            <p>${expert.specialty}</p>
        </div>
    `).join('');
}

/**
 * دالة لعرض المشاريع في الشبكة
 */
function renderProjects() {
    const projectsGrid = document.getElementById("projects-grid");
    if (!projectsGrid) return;

    projectsGrid.innerHTML = projects.map(project => `
        <div class="project-card">
            <img src="${project.photo}" alt="${project.title}" class="project-img" onerror="this.src='https://via.placeholder.com/400x250?text=Agreement+Signing'">
            <h3>${project.title}</h3>
            <p>${project.desc}</p>
        </div>
    `).join('');
}

/**
 * دالة لعرض المكاتب الولائية
 */
function renderOffices() {
    const officesGrid = document.getElementById("offices-grid");
    if (!officesGrid) return;

    const t = translations[currentLang];
    officesGrid.innerHTML = provincialOffices.map(office => `
        <div class="office-card">
            <div class="office-badge">${t.offices_badge}</div>
            <div class="office-header">
                <h3>${office.wilaya}</h3>
            </div>
            <img src="${office.photo}" alt="${office.head}" class="head-photo" onerror="this.src='https://via.placeholder.com/80?text=Logo'">
            <p class="head-name">${office.head}</p>
            <p style="font-size: 0.8rem; color: var(--accent); margin-bottom: 1rem;">${t.offices_head}</p>
            
            <div class="office-contact">
                <a href="tel:${office.phone}" class="contact-link">
                    <span>📞</span> ${office.phone}
                </a>
                <a href="mailto:${office.email}" class="contact-link">
                    <span>📧</span> ${office.email}
                </a>
            </div>
        </div>
    `).join('');
}

/**
 * تشغيل الدوال عند تحميل الصفحة
 */
document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLang);

    // ... rest of event listeners ...

    // معالجة نموذج الاتصال
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const btn = document.getElementById("submit-btn");
            const originalText = btn.innerText;

            btn.innerText = "جاري الإرسال...";
            btn.disabled = true;

            // محاكاة إرسال (يمكن ربطها بـ Service لاحقاً)
            setTimeout(() => {
                alert("شكراً لتواصلك معنا! تم استلام رسالتك بنجاح.");
                contactForm.reset();
                btn.innerText = originalText;
                btn.disabled = false;
            }, 1500);
        });
    }

    // إضافة تأثير التمرير السلس للروابط
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});