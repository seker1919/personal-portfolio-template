(() => {
  const STORAGE_KEY = "username_portfolio_data_v15";
  const INBOX_KEY = "username_portfolio_inbox_v1";
  const LANG_KEY = "username_portfolio_lang_v1";
  const PIN_KEY = "username_admin_pin_v1";
  const VISITORS_KEY = "username_visitors_v1";

  function getAdminPin() {
    return localStorage.getItem(PIN_KEY) || "1234";
  }

  // 7 Popüler Dil Sözlüğü (Ana Dil: Türkçe + Tüm Arayüz & Admin Çevirileri)
  const i18n = {
    tr: {
      page_label: "Ana Sayfa",
      nav_home: "Ana Sayfa",
      nav_services: "Hizmetler",
      nav_skills: "Yetenekler",
      nav_setup: "Sistem",
      nav_education: "Eğitim",
      nav_experience: "Deneyim",
      nav_contact: "İletişim",
      hero_hi: "Merhaba, Ben",
      hero_ima: "Ben bir",
      btn_hire: "İletişime Geç",
      title_services: "Sunduğum <span>Hizmetler</span>",
      sub_services: "Hikâye anlatıcılığı, web mimarisi ve görsel prodüksiyon.",
      title_skills: "Temel <span>Yetenekler</span>",
      sub_skills: "Teknik ve yaratıcı yetkinlik seviyeleri.",
      title_setup: "Bilgisayar <span>Özellikleri</span>",
      sub_setup: "İş istasyonu ve oyun donanım bileşenleri.",
      title_setup_history: "Deneyimlenen &amp; <span>Yenilenen Donanımlar</span>",
      title_education: "Eğitim <span>Geçmişi</span>",
      sub_education: "Akademik geçmiş ve sertifikalar.",
      title_experience: "İş <span>Deneyimi</span>",
      sub_experience: "Seçili roller ve yaratıcı yönetmenlik projeleri.",
      title_contact: "Bana <span>Ulaşın</span>",
      sub_contact: "Freelance projeler ve yaratıcı iş birlikleri için müsaitim.",
      lbl_discord: "Discord",
      lbl_instagram: "Instagram",
      lbl_location: "Konum",
      default_location: "Remote / Worldwide",
      ph_name: "Adınız",
      ph_email: "E-posta veya Discord Adınız",
      ph_msg: "Mesajınız",
      btn_send: "Mesaj Gönder",
      msg_sent: "Mesajınız site içi gelen kutusuna kaydedildi!",
      roles: ["Kreatif Direktör", "Web Geliştirici", "Video Editörü", "AI Uzmanı", "İçerik Üreticisi"],
      default_bio:
        "Modern web arayüzleri, sinematik Reels prodüksiyonları, marka kimliği ve yapay zekâ destekli dijital üretim süreçleri tasarlıyorum.",
      adm_title: "Admin Paneli",
      adm_hint: "İçerikleri yönetmek için PIN girin (varsayılan: <code>1234</code>)",
      adm_unlock: "Kilidi Aç",
      adm_pin_err: "Hatalı PIN.",
      adm_tab_profile: "Profil",
      adm_tab_sections: "Bölümler",
      adm_tab_media: "Medya",
      adm_tab_visitors: "Ziyaretçiler",
      adm_tab_msgs: "Mesajlar",
      adm_tab_security: "Şifre",
      adm_clear_visitors: "Kayıtları Temizle",
      adm_audio_type: "Ses Kaynağı Türü",
      adm_audio_url: "Ses / Platform Linki",
      adm_snow_toggle: "Kar Yağışı Efekti",
      adm_test_audio: "Sesi Test Et",
      opt_ambient: "Yerleşik Ambient Ses",
      opt_mp3: "MP3 / Doğrudan Ses URL",
      adm_old_pin: "Mevcut Şifre / PIN",
      adm_new_pin: "Yeni Şifre / PIN",
      adm_confirm_pin: "Yeni Şifre (Tekrar)",
      adm_change_pin: "Şifreyi Güncelle",
      adm_pin_updated: "Admin şifresi güncellendi!",
      adm_pin_mismatch: "Yeni şifreler eşleşmiyor veya mevcut şifre hatalı.",
      adm_lbl_name: "İsim",
      adm_lbl_roles: "Roller (virgülle ayırın)",
      adm_lbl_bio: "Biyografi",
      adm_save: "Kaydet",
      adm_reset: "Varsayılana Dön",
      adm_saved: "Kaydedildi!",
      adm_ph_title: "Başlık",
      adm_ph_meta: "Değer / % / Yıl",
      adm_ph_desc: "Kısa açıklama",
      adm_ph_url: "Bağlantı URL (opsiyonel, örn. Epey linki)",
      adm_add: "+ Ekle",
      adm_update: "Güncelle",
      adm_cancel: "İptal",
      adm_del: "Sil",
      adm_no_msgs: "Henüz mesaj yok.",
      opt_services: "Hizmet",
      opt_skills: "Yetenek",
      opt_setup: "Sistem",
      opt_education: "Eğitim",
      opt_experience: "Deneyim"
    },
    en: {
      page_label: "Home",
      nav_home: "Home",
      nav_services: "Services",
      nav_skills: "Skills",
      nav_setup: "Setup",
      nav_education: "Education",
      nav_experience: "Experience",
      nav_contact: "Contact",
      hero_hi: "Hi, It's",
      hero_ima: "I'm a",
      btn_hire: "Hire me",
      title_services: "My <span>Services</span>",
      sub_services: "Storytelling, web architecture and visual production.",
      title_skills: "Core <span>Skills</span>",
      sub_skills: "Technical & creative proficiency levels.",
      title_setup: "PC <span>Setup</span>",
      sub_setup: "Workstation & gaming hardware specifications.",
      title_setup_history: "Hardware <span>Upgrade History</span>",
      title_education: "My <span>Education</span>",
      sub_education: "Academic background and certifications.",
      title_experience: "Work <span>Experience</span>",
      sub_experience: "Selected roles and creative direction projects.",
      title_contact: "Contact <span>Me</span>",
      sub_contact: "Available for freelance projects and creative collaborations.",
      lbl_discord: "Discord",
      lbl_instagram: "Instagram",
      lbl_location: "Location",
      default_location: "Remote / Worldwide",
      ph_name: "Your Name",
      ph_email: "Your Email or Discord",
      ph_msg: "Your Message",
      btn_send: "Send Message",
      msg_sent: "Message saved to in-site inbox!",
      roles: ["Creative Director", "Web Developer", "Video Editor", "AI Specialist", "Content Creator"],
      default_bio:
        "Designing modern web interfaces, cinematic Reels productions, brand identity systems and AI-powered creative workflows.",
      adm_title: "Admin Panel",
      adm_hint: "Enter PIN to manage content (default: <code>1234</code>)",
      adm_unlock: "Unlock",
      adm_pin_err: "Incorrect PIN.",
      adm_tab_profile: "Profile",
      adm_tab_sections: "Sections",
      adm_tab_media: "Media",
      adm_tab_visitors: "Visitors",
      adm_tab_msgs: "Messages",
      adm_tab_security: "Security",
      adm_clear_visitors: "Clear Logs",
      adm_audio_type: "Audio Source Type",
      adm_audio_url: "Audio / Platform Link",
      adm_snow_toggle: "Snowfall Effect",
      adm_test_audio: "Test Audio",
      opt_ambient: "Built-in Ambient Sound",
      opt_mp3: "MP3 / Direct Audio URL",
      adm_old_pin: "Current Password / PIN",
      adm_new_pin: "New Password / PIN",
      adm_confirm_pin: "Confirm New Password",
      adm_change_pin: "Update Password",
      adm_pin_updated: "Admin password updated!",
      adm_pin_mismatch: "Current password is wrong or new passwords do not match.",
      adm_lbl_name: "Name",
      adm_lbl_roles: "Roles (comma separated)",
      adm_lbl_bio: "Bio",
      adm_save: "Save Changes",
      adm_reset: "Reset Default",
      adm_saved: "Saved!",
      adm_ph_title: "Title",
      adm_ph_meta: "Meta / % / Year",
      adm_ph_desc: "Short description",
      adm_ph_url: "Link URL (optional, e.g. Epey link)",
      adm_add: "+ Add Item",
      adm_update: "Update",
      adm_cancel: "Cancel",
      adm_del: "Delete",
      adm_no_msgs: "No messages yet.",
      opt_services: "Service",
      opt_skills: "Skill",
      opt_setup: "PC Setup",
      opt_education: "Education",
      opt_experience: "Experience"
    },
    de: {
      page_label: "Startseite",
      nav_home: "Startseite",
      nav_services: "Leistungen",
      nav_skills: "Fähigkeiten",
      nav_setup: "Setup",
      nav_education: "Bildung",
      nav_experience: "Erfahrung",
      nav_contact: "Kontakt",
      hero_hi: "Hallo, ich bin",
      hero_ima: "Ich bin",
      btn_hire: "Kontaktiere mich",
      title_services: "Meine <span>Leistungen</span>",
      sub_services: "Storytelling, Web-Architektur und visuelle Produktion.",
      title_skills: "Kern-<span>Fähigkeiten</span>",
      sub_skills: "Technische und kreative Kompetenzen.",
      title_setup: "PC-<span>Setup</span>",
      sub_setup: "Workstation- und Gaming-Hardware.",
      title_education: "Mein <span>Bildungsweg</span>",
      sub_education: "Akademischer Hintergrund und Zertifikate.",
      title_experience: "Berufs-<span>erfahrung</span>",
      sub_experience: "Ausgewählte Rollen und Kreativprojekte.",
      title_contact: "<span>Kontakt</span>",
      sub_contact: "Verfügbar für Freelance-Projekte und Kooperationen.",
      lbl_email: "E-Mail",
      lbl_location: "Standort",
      default_location: "Remote / Worldwide",
      ph_name: "Ihr Name",
      ph_email: "Ihre E-Mail",
      ph_msg: "Ihre Nachricht",
      btn_send: "Senden",
      msg_sent: "Nachricht erfolgreich gesendet!",
      roles: ["Drehbuchautor", "Webentwickler", "Designer", "Creator"],
      default_bio:
        "Fokussiert auf moderne Web-Erlebnisse, filmisches Storytelling und Sounddesign.",
      adm_title: "Admin-Bereich",
      adm_hint: "PIN eingeben (Standard: <code>1234</code>)",
      adm_unlock: "Entsperren",
      adm_pin_err: "Falsche PIN.",
      adm_tab_profile: "Profil",
      adm_tab_sections: "Bereiche",
      adm_tab_msgs: "Nachrichten",
      adm_lbl_name: "Name",
      adm_lbl_roles: "Rollen (kommagetrennt)",
      adm_lbl_bio: "Biografie",
      adm_save: "Speichern",
      adm_reset: "Zurücksetzen",
      adm_saved: "Gespeichert!",
      adm_ph_title: "Titel",
      adm_ph_meta: "Wert / % / Jahr",
      adm_ph_desc: "Kurze Beschreibung",
      adm_add: "+ Hinzufügen",
      adm_update: "Aktualisieren",
      adm_cancel: "Abbrechen",
      adm_del: "Löschen",
      adm_no_msgs: "Noch keine Nachrichten.",
      opt_services: "Leistung",
      opt_skills: "Fähigkeit",
      opt_setup: "Setup",
      opt_education: "Bildung",
      opt_experience: "Erfahrung"
    },
    fr: {
      page_label: "Accueil",
      nav_home: "Accueil",
      nav_services: "Services",
      nav_skills: "Compétences",
      nav_setup: "Config",
      nav_education: "Éducation",
      nav_experience: "Expérience",
      nav_contact: "Contact",
      hero_hi: "Salut, c'est",
      hero_ima: "Je suis",
      btn_hire: "Me contacter",
      title_services: "Mes <span>Services</span>",
      sub_services: "Storytelling, architecture web et production visuelle.",
      title_skills: "Mes <span>Compétences</span>",
      sub_skills: "Niveaux de maîtrise technique et créative.",
      title_setup: "Config <span>PC</span>",
      sub_setup: "Matériel de station de travail et jeu.",
      title_education: "Mon <span>Parcours</span>",
      sub_education: "Formation académique et certifications.",
      title_experience: "<span>Expérience</span>",
      sub_experience: "Postes sélectionnés et direction créative.",
      title_contact: "<span>Contact</span>",
      sub_contact: "Disponible pour des projets freelance.",
      lbl_email: "E-mail",
      lbl_location: "Localisation",
      default_location: "Istanbul / À distance",
      ph_name: "Votre nom",
      ph_email: "Votre e-mail",
      ph_msg: "Votre message",
      btn_send: "Envoyer",
      msg_sent: "Message envoyé avec succès !",
      roles: ["Scénariste", "Développeur Web", "Designer", "Créateur"],
      default_bio:
        "Passionné par les expériences web modernes, la narration cinématographique et le design sonore.",
      adm_title: "Panneau Admin",
      adm_hint: "Entrez le code PIN (par défaut : <code>1234</code>)",
      adm_unlock: "Déverrouiller",
      adm_pin_err: "PIN incorrect.",
      adm_tab_profile: "Profil",
      adm_tab_sections: "Sections",
      adm_tab_msgs: "Messages",
      adm_lbl_name: "Nom",
      adm_lbl_roles: "Rôles (séparés par des virgules)",
      adm_lbl_bio: "Bio",
      adm_save: "Enregistrer",
      adm_reset: "Réinitialiser",
      adm_saved: "Enregistré !",
      adm_ph_title: "Titre",
      adm_ph_meta: "Valeur / % / Année",
      adm_ph_desc: "Courte description",
      adm_add: "+ Ajouter",
      adm_update: "Mettre à jour",
      adm_cancel: "Annuler",
      adm_del: "Supprimer",
      adm_no_msgs: "Aucun message.",
      opt_services: "Service",
      opt_skills: "Compétence",
      opt_setup: "Config",
      opt_education: "Éducation",
      opt_experience: "Expérience"
    },
    es: {
      page_label: "Inicio",
      nav_home: "Inicio",
      nav_services: "Servicios",
      nav_skills: "Habilidades",
      nav_setup: "Equipo",
      nav_education: "Educación",
      nav_experience: "Experiencia",
      nav_contact: "Contacto",
      hero_hi: "Hola, soy",
      hero_ima: "Soy",
      btn_hire: "Contrátame",
      title_services: "Mis <span>Servicios</span>",
      sub_services: "Narrativa, arquitectura web y producción visual.",
      title_skills: "<span>Habilidades</span>",
      sub_skills: "Niveles de dominio técnico y creativo.",
      title_setup: "Mi <span>PC</span>",
      sub_setup: "Especificaciones de hardware.",
      title_education: "<span>Educación</span>",
      sub_education: "Formación académica y certificaciones.",
      title_experience: "<span>Experiencia</span>",
      sub_experience: "Proyectos de dirección creativa y desarrollo.",
      title_contact: "<span>Contacto</span>",
      sub_contact: "Disponible para proyectos freelance.",
      lbl_email: "Correo",
      lbl_location: "Ubicación",
      default_location: "Estambul / Remoto",
      ph_name: "Tu nombre",
      ph_email: "Tu correo",
      ph_msg: "Tu mensaje",
      btn_send: "Enviar",
      msg_sent: "¡Mensaje enviado con éxito!",
      roles: ["Guionista", "Desarrollador Web", "Diseñador", "Creador"],
      default_bio:
        "Enfocado en experiencias web modernas, narrativa cinematográfica y diseño de sonido.",
      adm_title: "Panel Admin",
      adm_hint: "Ingresa el PIN (por defecto: <code>1234</code>)",
      adm_unlock: "Desbloquear",
      adm_pin_err: "PIN incorrecto.",
      adm_tab_profile: "Perfil",
      adm_tab_sections: "Secciones",
      adm_tab_msgs: "Mensajes",
      adm_lbl_name: "Nombre",
      adm_lbl_roles: "Roles (separados por comas)",
      adm_lbl_bio: "Biografía",
      adm_save: "Guardar",
      adm_reset: "Restablecer",
      adm_saved: "¡Guardado!",
      adm_ph_title: "Título",
      adm_ph_meta: "Valor / % / Año",
      adm_ph_desc: "Descripción breve",
      adm_add: "+ Añadir",
      adm_update: "Actualizar",
      adm_cancel: "Cancelar",
      adm_del: "Eliminar",
      adm_no_msgs: "Sin mensajes.",
      opt_services: "Servicio",
      opt_skills: "Habilidad",
      opt_setup: "Equipo",
      opt_education: "Educación",
      opt_experience: "Experiencia"
    },
    ru: {
      page_label: "Главная",
      nav_home: "Главная",
      nav_services: "Услуги",
      nav_skills: "Навыки",
      nav_setup: "ПК",
      nav_education: "Образование",
      nav_experience: "Опыт",
      nav_contact: "Контакты",
      hero_hi: "Привет, я",
      hero_ima: "Я",
      btn_hire: "Связаться",
      title_services: "Мои <span>Услуги</span>",
      sub_services: "Сторителлинг, веб-архитектура и продакшн.",
      title_skills: "<span>Навыки</span>",
      sub_skills: "Технические и творческие компетенции.",
      title_setup: "Мой <span>ПК</span>",
      sub_setup: "Характеристики рабочей и игровой станции.",
      title_education: "<span>Образование</span>",
      sub_education: "Академическое образование и сертификаты.",
      title_experience: "<span>Опыт</span> работы",
      sub_experience: "Избранные проекты и креативное руководство.",
      title_contact: "<span>Контакты</span>",
      sub_contact: "Открыт для фриланса и сотрудничества.",
      lbl_email: "Email",
      lbl_location: "Локация",
      default_location: "Стамбул / Удалённо",
      ph_name: "Ваше имя",
      ph_email: "Ваш Email",
      ph_msg: "Сообщение",
      btn_send: "Отправить",
      msg_sent: "Сообщение успешно отправлено!",
      roles: ["Сценарист", "Веб-разработчик", "Дизайнер", "Креатор"],
      default_bio:
        "Создаю современные веб-интерфейсы, кинематографичные истории и звуковой дизайн.",
      adm_title: "Админ-панель",
      adm_hint: "Введите PIN (по умолчанию: <code>1234</code>)",
      adm_unlock: "Войти",
      adm_pin_err: "Неверный PIN.",
      adm_tab_profile: "Профиль",
      adm_tab_sections: "Разделы",
      adm_tab_msgs: "Сообщения",
      adm_lbl_name: "Имя",
      adm_lbl_roles: "Роли (через запятую)",
      adm_lbl_bio: "О себе",
      adm_save: "Сохранить",
      adm_reset: "Сбросить",
      adm_saved: "Сохранено!",
      adm_ph_title: "Заголовок",
      adm_ph_meta: "Значение / % / Год",
      adm_ph_desc: "Краткое описание",
      adm_add: "+ Добавить",
      adm_update: "Обновить",
      adm_cancel: "Отмена",
      adm_del: "Удалить",
      adm_no_msgs: "Сообщений пока нет.",
      opt_services: "Услуга",
      opt_skills: "Навык",
      opt_setup: "ПК",
      opt_education: "Образование",
      opt_experience: "Опыт"
    },
    ar: {
      page_label: "الرئيسية",
      nav_home: "الرئيسية",
      nav_services: "الخدمات",
      nav_skills: "المهارات",
      nav_setup: "الجهاز",
      nav_education: "التعليم",
      nav_experience: "الخبرة",
      nav_contact: "تواصل",
      hero_hi: "مرحباً، أنا",
      hero_ima: "أنا",
      btn_hire: "تواصل معي",
      title_services: "<span>خدماتي</span>",
      sub_services: "كتابة السيناريو، تصميم الويب والإنتاج البصري.",
      title_skills: "<span>المهارات</span>",
      sub_skills: "مستويات الكفاءة التقنية والإبداعية.",
      title_setup: "مواصفات <span>الجهاز</span>",
      sub_setup: "مكونات محطة العمل والألعاب.",
      title_education: "<span>التعليم</span>",
      sub_education: "الخلفية الأكاديمية والشهادات.",
      title_experience: "<span>الخبرة</span>",
      sub_experience: "أدوار مختارة ومشاريع إبداعية.",
      title_contact: "تواصل <span>معي</span>",
      sub_contact: "متاح للمشاريع المستقلة والتعاون الإبداعي.",
      lbl_email: "البريد",
      lbl_location: "الموقع",
      default_location: "إسطنبول / عن بُعد",
      ph_name: "الاسم",
      ph_email: "البريد الإلكتروني",
      ph_msg: "رسالتك",
      btn_send: "إرسال",
      msg_sent: "تم إرسال الرسالة بنجاح!",
      roles: ["كاتب سيناريو", "مطور ويب", "مصمم", "صانع محتوى"],
      default_bio:
        "أركز على تجارب الويب الحديثة، السرد السينمائي وهندسة الصوت.",
      adm_title: "لوحة التحكم",
      adm_hint: "أدخل رمز PIN (الافتراضي: <code>1234</code>)",
      adm_unlock: "فتح",
      adm_pin_err: "رمز غير صحيح.",
      adm_tab_profile: "الملف",
      adm_tab_sections: "الأقسام",
      adm_tab_msgs: "الرسائل",
      adm_lbl_name: "الاسم",
      adm_lbl_roles: "الأدوار (مفصولة بفاصلة)",
      adm_lbl_bio: "النبذة",
      adm_save: "حفظ",
      adm_reset: "استعادة الافتراضي",
      adm_saved: "تم الحفظ!",
      adm_ph_title: "العنوان",
      adm_ph_meta: "القيمة / % / السنة",
      adm_ph_desc: "وصف قصير",
      adm_add: "+ إضافة",
      adm_update: "تحديث",
      adm_cancel: "إلغاء",
      adm_del: "حذف",
      adm_no_msgs: "لا توجد رسائل بعد.",
      opt_services: "خدمة",
      opt_skills: "مهارة",
      opt_setup: "الجهاز",
      opt_education: "تعليم",
      opt_experience: "خبرة"
    }
  };

  // Varsayılan dinamik içerikler (TR ve EN/diğer diller için otomatik yerelleşir)
  const localizedDefaults = {
    tr: {
      services: [
        { title: "Web Tasarım & Frontend", meta: "Web", desc: "Çok dilli, animasyonlu, mobil uyumlu ve yönetim panelli modern web siteleri." },
        { title: "AI İş Akışı & Otomasyon", meta: "Yapay Zekâ", desc: "Üretken ve çok modlu yapay zekâ sistemleriyle içerik, kod ve otomasyon akışları." },
        { title: "Instagram Reels & Video Kurgu", meta: "Sosyal Medya", desc: "Yüksek izlenmeli dikey format kurgusu, ritim, renk derecelendirme ve sahne kesimi." },
        { title: "Marka Kimliği & Logo", meta: "Tasarım", desc: "Nova estetiğinde özgün vektör logolar, rozetler ve tutarlı görsel kimlik." },
        { title: "Ses Tasarımı & Miksaj", meta: "Ses", desc: "Diyalog ayrıştırma, fon müziği dengesi ve web projeleri için ambient ses atmosferi." },
        { title: "Özel Yönetim Panelleri", meta: "Sistem", desc: "Profil, donanım, sosyal medya bağlantıları ve mesajların canlı yönetildiği arayüzler." },
        { title: "Senaryo & Başlık Kurgusu", meta: "İçerik", desc: "İzleyiciyi ilk saniyede yakalayan kısa film senaryoları ve sosyal medya metinleri." },
        { title: "İş İstasyonu & Donanım", meta: "Performans", desc: "Oyun ve prodüksiyon odaklı darboğazsız sistem mimarisi ve performans optimizasyonu." }
      ],
      skills: [
        { title: "Üretken AI & Prompt Mühendisliği", meta: "96%", desc: "" },
        { title: "Çok Modlu AI Sistemleri (Omni / Vision)", meta: "92%", desc: "" },
        { title: "HTML / CSS / JavaScript", meta: "90%", desc: "" },
        { title: "UI / Web Arayüz Tasarımı", meta: "92%", desc: "" },
        { title: "Reels & Sinematik Video Kurgu", meta: "94%", desc: "" },
        { title: "Ses Tasarımı & Miksaj", meta: "88%", desc: "" },
        { title: "Marka Kimliği & Vektör Tasarım", meta: "90%", desc: "" },
        { title: "Donanım & Sistem Optimizasyonu", meta: "93%", desc: "" }
      ],
      experience: [
        { title: "Yapay Zekâ & Prompt Mühendisliği", meta: "Aktif Uzmanlık", desc: "Üretken yapay zekâ modelleriyle yüksek hızlı yazılım geliştirme, içerik üretimi ve otomasyon kurguları." },
        { title: "Çok Modlu AI & Görsel-İşitsel Akış", meta: "Sistem Entegrasyonu", desc: "Metin, ses ve görsel modelleri (Omni) tek üretim hattında birleştiren yaratıcı projeler." },
        { title: "Nova Web & Yönetim Paneli", meta: "2026", desc: "7 dil destekli, kar efektli, Epey bağlantılı sistem sayfalı ve canlı admin panelli portfolyo mimarisi." },
        { title: "Nova Marka & Logo Tasarımı", meta: "Marka Kimliği", desc: "Siyah-kırmızı yüksek çözünürlüklü vektör logo ve şeffaf marka varlıklarının oluşturulması." },
        { title: "Sinematik Instagram Reels Prodüksiyonu", meta: "Sosyal Medya", desc: "1080p sahne seçimi, ses/müzik ayrıştırma ve algoritma uyumlu dikey video paketleri." },
        { title: "AI Portre & Konsept Sanat", meta: "Görsel Prodüksiyon", desc: "Yüksek netlikte dijital karakter portreleri ve web uyumlu görsel kompozisyonlar." },
        { title: "Yüksek Performanslı İş İstasyonu", meta: "Donanım", desc: "8-Core Processor, 16GB Triple-Fan GPU ve 250 Hz monitörlü stüdyo kurulumu." }
      ],
      setup: [
        { title: "⚡ İşlemci (CPU)", meta: "Desktop Processor 8-Core", desc: "8 Çekirdek • 3D V-Cache", url: "https://www.epey.com/islemci/" },
        { title: "❄️ İşlemci Soğutucu", meta: "Dual-Tower Air Cooler", desc: "Çift Kule • Çift 120mm Fan", url: "https://www.epey.com/islemci-sogutucu/" },
        { title: "🧩 Anakart", meta: "Micro-ATX AM5 Motherboard", desc: "AM5 • DDR5 • Micro-ATX", url: "https://www.epey.com/anakart/" },
        { title: "🧠 Bellek (RAM)", meta: "32GB (2x16GB) DDR5 RAM", desc: "DDR5 • 6000MHz • CL36", url: "https://www.epey.com/bellek-ram/" },
        { title: "💾 SSD 1 (NVMe)", meta: "1TB PCIe 4.0 NVMe SSD", desc: "PCIe 4.0 NVMe M.2", url: "https://www.epey.com/sabit-disk/" },
        { title: "💿 SSD 2 (SATA)", meta: "4TB SATA 3.0 SSD", desc: "2.5\" SATA 3.0", url: "https://www.epey.com/sabit-disk/" },
        { title: "📀 SSD 3 (SATA)", meta: "1TB SATA SSD", desc: "2.5\" SATA SSD", url: "https://www.epey.com/sabit-disk/" },
        { title: "🎮 Ekran Kartı", meta: "16GB Triple-Fan GPU", desc: "16GB GDDR6 • 3 Fanlı", url: "https://www.epey.com/ekran-karti/" },
        { title: "🖥️ 1. Monitör", meta: "27-inch Curved Monitor", desc: "27\" • 250 Hz • Curved", url: "https://www.epey.com/monitor/" },
        { title: "📺 2. Monitör", meta: "27-inch 4K 160Hz Monitor", desc: "Yakında Gelecek • 27\" 4K 160 Hz (Upgrade)", url: "https://www.epey.com/monitor/" },
        { title: "⌨️ Klavye", meta: "RGB Gaming Keyboard", desc: "RGB Oyuncu Klavyesi", url: "https://www.epey.com/klavye-mouse/" },
        { title: "🎧 Kulaklık", meta: "Studio / Gaming Headset", desc: "53mm Sürücü • USB", url: "https://www.epey.com/kulaklik/" },
        { title: "🪟 İşletim Sistemi", meta: "Microsoft Windows 11 Pro", desc: "64-bit", url: "https://www.microsoft.com/tr-tr/windows/windows-11" }
      ],
      setupHistory: [
        { title: "🎮 Ekran Kartı: 8GB Çift Fanlı → 16GB Triple-Fan GPU (3 Fanlı)", meta: "Eski → Yeni", desc: "8GB bellekli karttan 16GB GDDR6 bellekli ve 3 fanlı 16GB GDDR6 3 fanlı ekran kartına geçiş." },
        { title: "🖥️ Monitör: 34-inch Ultrawide Monitor (180 Hz) → 27-inch Curved Monitor (250 Hz)", meta: "Eski → Yeni → Yakında", desc: "180 Hz Ultrawide'dan 250 Hz Curved'a geçiş; sıradaki yükseltme 27-inch 4K 160Hz Monitor (4K 160 Hz)." },
        { title: "💿 4 TB SSD: Previous SATA SSD → 4TB SATA 3.0 SSD", meta: "Eski → Yeni", desc: "Previous SATA SSD serisinden güncel 4TB SATA 3.0 SSD 2.5\" SATA arşiv diskine geçiş." },
        { title: "💾 Hızlı Depolama: Standart SATA → 1TB PCIe 4.0 NVMe SSD", meta: "Eski → Yeni", desc: "Sistem ve oyun yüklemeleri için PCIe 4.0 NVMe M.2 + 1TB SATA SSD SATA kombinasyonuna geçiş." },
        { title: "⚡ Platform: DDR4 Sistem → 8-Core Processor & 32GB DDR5", meta: "Eski → Yeni", desc: "Önceki DDR4 platformdan Desktop Processor 8-Core, Micro-ATX AM5 Motherboard ve 32GB 6000MHz DDR5'e tam yükseltme." }
      ]
    },
    en: {
      services: [
        { title: "Web Design & Frontend", meta: "Web", desc: "Multilingual, animated, responsive websites with built-in admin dashboards." },
        { title: "AI Workflow & Automation", meta: "AI Systems", desc: "Generative and multimodal AI pipelines for content, coding and automation." },
        { title: "Instagram Reels & Video Edit", meta: "Social Media", desc: "High-retention vertical editing, pacing, color grading and scene cuts." },
        { title: "Logo & Brand Identity", meta: "Design", desc: "Custom vector logos, badges (Nova) and cohesive visual branding." },
        { title: "Sound Design & Mixing", meta: "Audio", desc: "Dialogue isolation, background score balance and web ambient audio." },
        { title: "Custom Admin Dashboards", meta: "Management", desc: "Live management interfaces for profile, hardware specs, social links and inbox." },
        { title: "Script & Hook Writing", meta: "Content", desc: "High-retention hooks, short film scripts and creative copywriting." },
        { title: "Workstation & Hardware", meta: "Performance", desc: "Balanced AM5 & RTX workstation builds and system optimization." }
      ],
      skills: [
        { title: "Generative AI & Prompt Engineering", meta: "96%", desc: "" },
        { title: "Multimodal AI (Omni / Vision)", meta: "92%", desc: "" },
        { title: "HTML / CSS / JavaScript", meta: "90%", desc: "" },
        { title: "UI / Web Interface Design", meta: "92%", desc: "" },
        { title: "Reels & Cinematic Video Editing", meta: "94%", desc: "" },
        { title: "Sound Design & Mixing", meta: "88%", desc: "" },
        { title: "Brand Identity & Vector Design", meta: "90%", desc: "" },
        { title: "Hardware & System Tuning", meta: "93%", desc: "" }
      ],
      experience: [
        { title: "AI & Prompt Engineering", meta: "Active Expertise", desc: "High-speed software development, content pipelines and automation via generative AI." },
        { title: "Multimodal AI Integration", meta: "System Workflow", desc: "Combining text, voice and visual AI models (Omni) into unified production pipelines." },
        { title: "Nova Web & Admin Panel", meta: "2026", desc: "7-language portfolio with snowfall effects, direct Epey PC specs and live admin." },
        { title: "Nova Brand & Logo", meta: "Brand Identity", desc: "Designed high-resolution black & crimson vector logos and transparent badges." },
        { title: "Cinematic Instagram Reels", meta: "Social Media", desc: "1080p scene selection, stem separation and algorithm-ready vertical packages." },
        { title: "AI Portrait & Concept Art", meta: "Visual Production", desc: "High-definition digital character portraits and web-ready visual compositions." },
        { title: "High-Performance Workstation", meta: "Hardware", desc: "Configured a 8-Core Processor, 16GB Triple-Fan GPU and 250 Hz studio build." }
      ],
      setup: [
        { title: "⚡ CPU", meta: "Desktop Processor 8-Core", desc: "8-Core • 3D V-Cache", url: "https://www.epey.com/islemci/" },
        { title: "❄️ CPU Air Cooler", meta: "Dual-Tower Air Cooler", desc: "Dual-Tower • Dual 120mm Fan", url: "https://www.epey.com/islemci-sogutucu/" },
        { title: "🧩 Motherboard", meta: "Micro-ATX AM5 Motherboard", desc: "AM5 • DDR5 • Micro-ATX", url: "https://www.epey.com/anakart/" },
        { title: "🧠 Memory", meta: "32GB (2x16GB) DDR5 RAM", desc: "DDR5 • 6000MHz • CL36", url: "https://www.epey.com/bellek-ram/" },
        { title: "💾 SSD 1 (NVMe)", meta: "1TB PCIe 4.0 NVMe SSD", desc: "PCIe 4.0 NVMe M.2", url: "https://www.epey.com/sabit-disk/" },
        { title: "💿 SSD 2 (SATA)", meta: "4TB SATA 3.0 SSD", desc: "2.5\" SATA 3.0", url: "https://www.epey.com/sabit-disk/" },
        { title: "📀 SSD 3 (SATA)", meta: "1TB SATA SSD", desc: "2.5\" SATA SSD", url: "https://www.epey.com/sabit-disk/" },
        { title: "🎮 Graphics Card", meta: "16GB Triple-Fan GPU", desc: "16GB GDDR6 • Triple-Fan", url: "https://www.epey.com/ekran-karti/" },
        { title: "🖥️ 1. Monitor", meta: "27-inch Curved Monitor", desc: "27\" • 250 Hz • Curved", url: "https://www.epey.com/monitor/" },
        { title: "📺 2. Monitor", meta: "27-inch 4K 160Hz Monitor", desc: "Coming Soon • 27\" 4K 160 Hz (Upgrade)", url: "https://www.epey.com/monitor/" },
        { title: "⌨️ Keyboard", meta: "RGB Gaming Keyboard", desc: "RGB Gaming Keyboard", url: "https://www.epey.com/klavye-mouse/" },
        { title: "🎧 Headphones", meta: "Studio / Gaming Headset", desc: "53mm Drivers • USB", url: "https://www.epey.com/kulaklik/" },
        { title: "🪟 Operating System", meta: "Microsoft Windows 11 Pro", desc: "64-bit", url: "https://www.microsoft.com/en-us/windows/windows-11" }
      ],
      setupHistory: [
        { title: "🎮 GPU: 8GB Dual-Fan → 16GB Triple-Fan GPU (Triple-Fan)", meta: "Old → New", desc: "Upgraded from an 8GB dual-fan GPU to the 16GB GDDR6 triple-fan 16GB GDDR6 triple-fan GPU." },
        { title: "🖥️ Monitor: 34-inch Ultrawide Monitor (180 Hz) → 27-inch Curved Monitor (250 Hz)", meta: "Old → New → Next", desc: "Moved from 180 Hz Ultrawide to 250 Hz Curved; next upgrade: 27-inch 4K 160Hz Monitor (4K 160 Hz)." },
        { title: "💿 4 TB SSD: Previous SATA SSD → 4TB SATA 3.0 SSD", meta: "Old → New", desc: "Transitioned from Previous SATA SSD series to the 4TB SATA 3.0 SSD 2.5\" SATA archive drive." },
        { title: "💾 Fast Storage: Standard SATA → 1TB PCIe 4.0 NVMe SSD", meta: "Old → New", desc: "Upgraded OS & active storage to PCIe 4.0 NVMe M.2 paired with 1TB SATA SSD SATA." },
        { title: "⚡ Platform: DDR4 System → 8-Core Processor & 32GB DDR5", meta: "Old → New", desc: "Full platform upgrade from DDR4 to Desktop Processor 8-Core, Micro-ATX AM5 Motherboard, and 32GB 6000MHz DDR5." }
      ]
    }
  };

  function getLocalizedSection(cat) {
    if (siteData.customSections && siteData.customSections[cat]) {
      return siteData.customSections[cat];
    }
    const langPack = localizedDefaults[currentLang] || localizedDefaults.en;
    return langPack[cat] || localizedDefaults.en[cat];
  }

  function detectVisitorLanguage() {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && i18n[saved]) return saved;

    const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || "").toLowerCase();
    const tzMap = {
      "europe/istanbul": "tr",
      "asia/istanbul": "tr",
      "europe/berlin": "de",
      "europe/vienna": "de",
      "europe/zurich": "de",
      "europe/paris": "fr",
      "europe/madrid": "es",
      "europe/moscow": "ru",
      "asia/riyadh": "ar",
      "asia/dubai": "ar",
      "africa/cairo": "ar",
      "america/new_york": "en",
      "america/los_angeles": "en",
      "america/chicago": "en",
      "europe/london": "en"
    };
    if (tzMap[tz]) return tzMap[tz];

    const navLang = (navigator.language || "tr").slice(0, 2).toLowerCase();
    if (i18n[navLang]) return navLang;

    return "tr";
  }

  let currentLang = detectVisitorLanguage();

  const defaultData = {
    name: "Nova",
    customRoles: null,
    bio: "",
    discord: "username",
    discordUrl: "https://discord.com",
    location: "",
    media: {
      audioType: "ambient",
      audioUrl: "",
      snowEnabled: true
    },
    socials: {
      instagram: "https://instagram.com/username",
      youtube: "https://youtube.com",
      x: "https://x.com",
      github: "https://github.com",
      linkedin: "https://linkedin.com"
    },
    customSections: null
  };

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultData, ...JSON.parse(raw) } : structuredClone(defaultData);
    } catch {
      return structuredClone(defaultData);
    }
  }

  function saveData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function loadInbox() {
    try {
      return JSON.parse(localStorage.getItem(INBOX_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveInbox(items) {
    localStorage.setItem(INBOX_KEY, JSON.stringify(items));
  }

  let siteData = loadData();
  let inbox = loadInbox();

  const bgMedia = document.querySelector(".bg-media");
  const bgVideo = document.getElementById("bg-video");
  const bgAudio = document.getElementById("bg-audio");
  const audioToggle = document.getElementById("audio-toggle");
  const audioIconOff = document.getElementById("audio-icon-off");
  const audioIconOn = document.getElementById("audio-icon-on");
  const langSelect = document.getElementById("lang-select");

  const typedRole = document.getElementById("typed-role");
  const navLinks = document.querySelectorAll(".nav-link");
  const pages = document.querySelectorAll(".page");

  // Typing State
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let typingTimer = null;

  function resetTypingForLang() {
    if (typingTimer) clearTimeout(typingTimer);
    const roles =
      siteData.customRoles && siteData.customRoles.length
        ? siteData.customRoles
        : i18n[currentLang].roles;
    roleIdx = 0;
    const first = roles[0] || "Creator";
    charIdx = first.length;
    deleting = true;
    typedRole.textContent = first;
    typingTimer = setTimeout(tickTyping, 2200);
  }

  function tickTyping() {
    const roles =
      siteData.customRoles && siteData.customRoles.length
        ? siteData.customRoles
        : i18n[currentLang].roles;
    const current = roles[roleIdx % roles.length];
    if (!deleting) {
      charIdx++;
      typedRole.textContent = current.slice(0, charIdx);
      if (charIdx >= current.length) {
        deleting = true;
        typingTimer = setTimeout(tickTyping, 2200);
        return;
      }
      typingTimer = setTimeout(tickTyping, 85);
    } else {
      charIdx--;
      typedRole.textContent = current.slice(0, Math.max(0, charIdx));
      if (charIdx <= 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        typingTimer = setTimeout(tickTyping, 350);
        return;
      }
      typingTimer = setTimeout(tickTyping, 45);
    }
  }

  // Dil Uygula
  function applyLanguage(lang) {
    currentLang = i18n[lang] ? lang : "tr";
    const dict = i18n[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    langSelect.value = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const key = el.getAttribute("data-i18n-ph");
      if (dict[key]) el.placeholder = dict[key];
    });

    resetTypingForLang();
    renderSite();
    if (isUnlocked) {
      renderAdminItems();
      renderAdminInbox();
    }
  }

  langSelect.addEventListener("change", (e) => {
    const chosen = e.target.value;
    localStorage.setItem(LANG_KEY, chosen);
    applyLanguage(chosen);
  });

  // Ses Kontrolü (Ambient / MP3 / YouTube / Spotify)
  let isAudioPlaying = false;
  let hasExternalAudio = false;
  let audioCtx = null;
  let masterGain = null;
  const embedDock = document.getElementById("embed-player-dock");

  bgVideo.addEventListener("canplay", () => bgMedia.classList.add("is-ready"));
  bgAudio.addEventListener("canplaythrough", () => { hasExternalAudio = true; });

  function parseYouTubeId(url) {
    const m = (url || "").match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }

  function parseSpotifyEmbed(url) {
    const m = (url || "").match(/open\.spotify\.com\/(track|album|playlist|episode)\/([A-Za-z0-9]+)/);
    return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0` : null;
  }

  function startAmbientAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);
      [110, 164.81, 220, 261.63].forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        osc.type = idx % 2 === 0 ? "sine" : "triangle";
        osc.frequency.value = f;
        filter.type = "lowpass";
        filter.frequency.value = 380;
        const g = audioCtx.createGain();
        g.gain.value = 0.035 / (idx + 1);
        osc.connect(filter);
        filter.connect(g);
        g.connect(masterGain);
        osc.start();
      });
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.6, audioCtx.currentTime + 0.5);
  }

  function stopAmbientAudio() {
    if (audioCtx && masterGain) {
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.4);
    }
  }

  function stopAllAudio() {
    bgAudio.pause();
    stopAmbientAudio();
    if (embedDock) {
      embedDock.innerHTML = "";
      embedDock.classList.add("hidden");
      embedDock.classList.remove("yt-hidden");
    }
  }

  async function playConfiguredAudio(customMedia) {
    const media = customMedia || { ...defaultData.media, ...(siteData.media || {}) };
    stopAllAudio();

    if (media.audioType === "youtube") {
      const ytId = parseYouTubeId(media.audioUrl);
      if (!ytId) return { ok: false, msg: "Geçerli bir YouTube linki girin." };
      embedDock.classList.remove("hidden");
      embedDock.classList.add("yt-hidden");
      embedDock.innerHTML = `<iframe height="80" src="https://www.youtube.com/embed/${ytId}?autoplay=1&loop=1&playlist=${ytId}" allow="autoplay; encrypted-media"></iframe>`;
      return { ok: true, msg: "YouTube ses oynatıcı başlatıldı." };
    }

    if (media.audioType === "spotify") {
      const spUrl = parseSpotifyEmbed(media.audioUrl);
      if (!spUrl) return { ok: false, msg: "Geçerli bir Spotify (track/playlist/album) linki girin." };
      embedDock.classList.remove("hidden", "yt-hidden");
      embedDock.innerHTML = `<iframe height="80" src="${spUrl}" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`;
      return { ok: true, msg: "Spotify mini oynatıcı hazır." };
    }

    if (media.audioType === "mp3" && media.audioUrl) {
      bgAudio.src = media.audioUrl;
      bgAudio.volume = 0.65;
      try {
        await bgAudio.play();
        return { ok: true, msg: "MP3 / ses dosyası çalıyor." };
      } catch {
        return { ok: false, msg: "MP3 yüklenemedi veya tarayıcı oynatmayı engelledi." };
      }
    }

    if (hasExternalAudio && media.audioType === "ambient") {
      bgAudio.volume = 0.65;
      await bgAudio.play().catch(() => startAmbientAudio());
    } else {
      startAmbientAudio();
    }
    return { ok: true, msg: "Yerleşik ambient ses çalıyor." };
  }

  audioToggle.addEventListener("click", async () => {
    isAudioPlaying = !isAudioPlaying;
    audioToggle.setAttribute("aria-pressed", String(isAudioPlaying));
    audioIconOff.classList.toggle("hidden", isAudioPlaying);
    audioIconOn.classList.toggle("hidden", !isAudioPlaying);
    if (isAudioPlaying) {
      await playConfiguredAudio();
    } else {
      stopAllAudio();
    }
  });

  // Siteye girenler için sesi açık başlat (tarayıcı izin vermezse ilk etkileşimde otomatik aç)
  async function initAutoAudio() {
    isAudioPlaying = true;
    audioToggle.setAttribute("aria-pressed", "true");
    audioIconOff.classList.add("hidden");
    audioIconOn.classList.remove("hidden");

    const res = await playConfiguredAudio();
    if (!res.ok || (audioCtx && audioCtx.state === "suspended")) {
      const unlockOnInteract = async () => {
        if (isAudioPlaying) {
          await playConfiguredAudio();
        }
      };
      window.addEventListener("pointerdown", unlockOnInteract, { once: true });
      window.addEventListener("keydown", unlockOnInteract, { once: true });
    }
  }
  initAutoAudio();

  // Sayfa Geçişi + Mobil Hamburger Menü
  const navbarEl = document.getElementById("navbar");
  const menuToggle = document.getElementById("menu-toggle");

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navbarEl.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  function switchPage(pageName) {
    pages.forEach((p) => p.classList.remove("active"));
    const target = document.getElementById(`page-${pageName}`);
    if (target) target.classList.add("active");

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.page === pageName);
    });
    if (navbarEl) {
      navbarEl.classList.remove("open");
      if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      switchPage(link.dataset.page);
    });
  });

  document.getElementById("nav-logo").addEventListener("click", (e) => {
    e.preventDefault();
    switchPage("home");
  });

  document.getElementById("hire-btn").addEventListener("click", () => {
    switchPage("contact");
  });

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSite() {
    const dict = i18n[currentLang];
    const socials = { ...defaultData.socials, ...(siteData.socials || {}) };

    document.getElementById("nav-logo").textContent = siteData.name;
    document.getElementById("hero-name").textContent = siteData.name;
    document.getElementById("hero-bio").textContent = siteData.bio || dict.default_bio;
    document.getElementById("contact-location").textContent = siteData.location || dict.default_location;
    document.title = `${siteData.name} — ${dict.page_label}`;

    const contactDiscord = document.getElementById("contact-discord");
    if (contactDiscord) {
      contactDiscord.textContent = siteData.discord || "username";
      contactDiscord.href = siteData.discordUrl || "https://discord.com";
    }

    // Sosyal Linkler
    document.getElementById("link-instagram").href = socials.instagram;
    document.getElementById("link-x").href = socials.x;
    document.getElementById("link-github").href = socials.github;
    document.getElementById("link-linkedin").href = socials.linkedin;

    const contactIg = document.getElementById("contact-instagram");
    if (contactIg) {
      contactIg.href = socials.instagram;
      const handleMatch = socials.instagram.replace(/\/+$/, "").split("/").pop();
      contactIg.textContent = handleMatch ? `@${handleMatch.replace(/^@/, "")}` : "@username";
    }

    document.getElementById("services-grid").innerHTML = getLocalizedSection("services")
      .map(
        (s) => `
        <article class="service-card">
          <span class="service-tag">${escapeHtml(s.meta)}</span>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.desc)}</p>
        </article>`
      )
      .join("");

    document.getElementById("skills-list").innerHTML = getLocalizedSection("skills")
      .map((sk) => {
        const pct = parseInt(sk.meta, 10) || 80;
        return `
        <div class="skill-item">
          <div class="skill-top">
            <span>${escapeHtml(sk.title)}</span>
            <span>${escapeHtml(sk.meta)}</span>
          </div>
          <div class="skill-bar">
            <div class="skill-fill" style="width: ${Math.min(100, Math.max(10, pct))}%"></div>
          </div>
        </div>`;
      })
      .join("");

    document.getElementById("setup-grid").innerHTML = getLocalizedSection("setup")
      .map((sp) => {
        const epeyUrl = sp.url || `https://www.epey.com/ara/`;
        return `
        <a class="setup-card" href="${escapeHtml(epeyUrl)}" target="_blank" rel="noopener noreferrer" title="Epey'de incele">
          <span class="setup-label">${escapeHtml(sp.title)}</span>
          <div class="setup-value">${escapeHtml(sp.meta)}</div>
          ${sp.desc ? `<p style="font-size:0.78rem;color:rgba(255,255,255,0.58);margin-top:4px;">${escapeHtml(sp.desc)}</p>` : ""}
        </a>`;
      })
      .join("");

    document.getElementById("setup-history-list").innerHTML = getLocalizedSection("setupHistory")
      .map(
        (sh) => `
        <div class="timeline-item">
          <span class="timeline-year">${escapeHtml(sh.meta)}</span>
          <h3>${escapeHtml(sh.title)}</h3>
          <p>${escapeHtml(sh.desc)}</p>
        </div>`
      )
      .join("");

    document.getElementById("experience-list").innerHTML = getLocalizedSection("experience")
      .map(
        (ex) => `
        <div class="timeline-item">
          <span class="timeline-year">${escapeHtml(ex.meta)}</span>
          <h3>${escapeHtml(ex.title)}</h3>
          <p>${escapeHtml(ex.desc)}</p>
        </div>`
      )
      .join("");
  }

  // Contact Formu
  document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = {
      name: document.getElementById("msg-name").value.trim(),
      email: document.getElementById("msg-email").value.trim(),
      text: document.getElementById("msg-text").value.trim(),
      date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };
    inbox.unshift(msg);
    saveInbox(inbox);
    e.target.reset();
    const fb = document.getElementById("contact-feedback");
    fb.textContent = i18n[currentLang].msg_sent;
    fb.classList.remove("hidden");
    setTimeout(() => fb.classList.add("hidden"), 3000);
  });

  // ADMIN PANELİ
  const adminModal = document.getElementById("admin-modal");
  const adminOpenBtn = document.getElementById("admin-open-btn");
  const adminCloseBtn = document.getElementById("admin-close");
  const adminLoginForm = document.getElementById("admin-login-form");
  const adminDashboard = document.getElementById("admin-dashboard");
  const adminPinInput = document.getElementById("admin-pin");
  const adminLoginError = document.getElementById("admin-login-error");

  let isUnlocked = false;
  let activeAdminCat = "services";
  let editingIdx = null;

  const itemForm = document.getElementById("admin-add-item-form");
  const itemTitleInput = document.getElementById("add-title");
  const itemMetaInput = document.getElementById("add-meta");
  const itemDescInput = document.getElementById("add-desc");
  const itemUrlInput = document.getElementById("add-url");
  const itemSubmitBtn = document.getElementById("admin-item-submit");
  const itemCancelBtn = document.getElementById("admin-item-cancel");

  function normalizeUrl(val, fallback) {
    const v = (val || "").trim();
    if (!v) return fallback;
    if (/^https?:\/\//i.test(v)) return v;
    return `https://${v}`;
  }

  function resetItemEditMode() {
    editingIdx = null;
    itemForm.reset();
    itemSubmitBtn.textContent = i18n[currentLang].adm_add;
    itemCancelBtn.classList.add("hidden");
  }

  itemCancelBtn.addEventListener("click", resetItemEditMode);

  document.querySelectorAll(".admin-cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".admin-cat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeAdminCat = btn.dataset.cat;
      resetItemEditMode();
      renderAdminItems();
    });
  });

  function openAdmin() {
    adminModal.classList.remove("hidden");
    if (isUnlocked) {
      populateAdmin();
    } else {
      adminPinInput.value = "";
      adminLoginError.classList.add("hidden");
      adminPinInput.focus();
    }
  }

  adminOpenBtn.addEventListener("click", openAdmin);
  adminCloseBtn.addEventListener("click", () => adminModal.classList.add("hidden"));
  adminModal.addEventListener("click", (e) => {
    if (e.target === adminModal) adminModal.classList.add("hidden");
  });

  adminLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (adminPinInput.value.trim() === getAdminPin()) {
      isUnlocked = true;
      adminLoginForm.classList.add("hidden");
      adminDashboard.classList.remove("hidden");
      populateAdmin();
    } else {
      adminLoginError.classList.remove("hidden");
    }
  });

  document.querySelectorAll(".admin-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".admin-pane").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      const key = tab.dataset.atab;
      if (key === "profile") document.getElementById("admin-profile-form").classList.add("active");
      if (key === "items") document.getElementById("admin-items-pane").classList.add("active");
      if (key === "media") document.getElementById("admin-media-form").classList.add("active");
      if (key === "visitors") {
        document.getElementById("admin-visitors-pane").classList.add("active");
        renderVisitors();
      }
      if (key === "inbox") document.getElementById("admin-inbox-pane").classList.add("active");
      if (key === "security") document.getElementById("admin-security-form").classList.add("active");
    });
  });

  document.getElementById("admin-security-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = i18n[currentLang];
    const oldP = document.getElementById("sec-old-pin").value.trim();
    const newP = document.getElementById("sec-new-pin").value.trim();
    const confP = document.getElementById("sec-confirm-pin").value.trim();
    const okEl = document.getElementById("admin-sec-status");
    const errEl = document.getElementById("admin-sec-error");
    okEl.classList.add("hidden");
    errEl.classList.add("hidden");

    if (oldP !== getAdminPin() || !newP || newP !== confP) {
      errEl.textContent = dict.adm_pin_mismatch || "Yeni şifreler eşleşmiyor veya mevcut şifre hatalı.";
      errEl.classList.remove("hidden");
      return;
    }

    localStorage.setItem(PIN_KEY, newP);
    e.target.reset();
    okEl.textContent = dict.adm_pin_updated || "Admin şifresi güncellendi!";
    okEl.classList.remove("hidden");
    setTimeout(() => okEl.classList.add("hidden"), 2500);
  });

  function populateAdmin() {
    const socials = { ...defaultData.socials, ...(siteData.socials || {}) };
    document.getElementById("edit-name").value = siteData.name;
    document.getElementById("edit-roles").value = (siteData.customRoles || i18n[currentLang].roles).join(", ");
    document.getElementById("edit-bio").value = siteData.bio || i18n[currentLang].default_bio;
    document.getElementById("edit-discord").value = siteData.discord || "username";
    document.getElementById("edit-discord-url").value = siteData.discordUrl || "https://discord.com";
    document.getElementById("edit-location").value = siteData.location || i18n[currentLang].default_location;
    document.getElementById("edit-instagram").value = socials.instagram;
    document.getElementById("edit-youtube").value = socials.youtube;
    document.getElementById("edit-x").value = socials.x;
    document.getElementById("edit-github").value = socials.github;
    document.getElementById("edit-linkedin").value = socials.linkedin;

    const media = { ...defaultData.media, ...(siteData.media || {}) };
    document.getElementById("edit-audio-type").value = media.audioType || "ambient";
    document.getElementById("edit-audio-url").value = media.audioUrl || "";
    document.getElementById("edit-snow-enabled").checked = media.snowEnabled !== false;

    renderAdminItems();
    renderAdminInbox();
    renderVisitors();
  }

  // Ziyaretçi Analiz Sistemi (Cihaz, OS, Tarayıcı, Ekran, Ağ, Konum & Saat Dilimi)
  function loadVisitors() {
    try {
      return JSON.parse(localStorage.getItem(VISITORS_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveVisitors(list) {
    localStorage.setItem(VISITORS_KEY, JSON.stringify(list.slice(0, 50)));
  }

  function detectDeviceInfo() {
    const ua = navigator.userAgent || "";
    let deviceType = "Masaüstü";
    if (/Mobi|Android|iPhone/i.test(ua)) deviceType = "Mobil";
    else if (/iPad|Tablet/i.test(ua)) deviceType = "Tablet";

    let os = "Bilinmiyor";
    if (/Windows NT 10\.0/i.test(ua)) os = "Windows 10/11";
    else if (/Mac OS X/i.test(ua)) os = "macOS";
    else if (/Android/i.test(ua)) os = "Android";
    else if (/iPhone|iPad|iOS/i.test(ua)) os = "iOS";
    else if (/Linux/i.test(ua)) os = "Linux";

    let browser = "Diğer";
    if (/Edg\//i.test(ua)) browser = "Edge";
    else if (/OPR\//i.test(ua)) browser = "Opera";
    else if (/Chrome\//i.test(ua)) browser = "Chrome";
    else if (/Firefox\//i.test(ua)) browser = "Firefox";
    else if (/Safari\//i.test(ua)) browser = "Safari";

    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const net = conn ? (conn.effectiveType || "online").toUpperCase() : "Standart";

    return {
      deviceType,
      os,
      browser,
      screen: `${window.screen.width}×${window.screen.height} (DPR ${window.devicePixelRatio || 1})`,
      viewport: `${window.innerWidth}×${window.innerHeight}`,
      cores: navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} Çekirdek` : "-",
      ram: navigator.deviceMemory ? `${navigator.deviceMemory} GB` : "-",
      lang: navigator.language || "tr",
      tz: Intl.DateTimeFormat().resolvedOptions().timeZone || "-",
      touch: navigator.maxTouchPoints > 0 ? "Dokunmatik" : "Fare/Klavye",
      net,
      referrer: document.referrer ? document.referrer : "Doğrudan Giriş"
    };
  }

  async function recordCurrentVisit() {
    const info = detectDeviceInfo();
    const visit = {
      id: Date.now(),
      time: new Date().toLocaleString("tr-TR"),
      location: info.tz,
      ip: "Yerel / Gizli",
      isp: "-",
      ...info
    };

    const list = loadVisitors();
    list.unshift(visit);
    saveVisitors(list);

    // Dış ağ açıksa şehir/ülke/IP bilgisini sessizce zenginleştir (hata olursa yoksay)
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 2500);
      const res = await fetch("https://ipwho.is/", { signal: ctrl.signal });
      clearTimeout(timer);
      if (res.ok) {
        const geo = await res.json();
        if (geo && geo.success) {
          const updated = loadVisitors();
          const idx = updated.findIndex((v) => v.id === visit.id);
          if (idx !== -1) {
            updated[idx].location = [geo.city, geo.country].filter(Boolean).join(", ") || info.tz;
            updated[idx].ip = geo.ip || updated[idx].ip;
            updated[idx].isp = (geo.connection && geo.connection.isp) || "-";
            saveVisitors(updated);
            if (isUnlocked) renderVisitors();
          }
        }
      }
    } catch {
      // Çevrimdışı veya ağ kısıtlı ortamda saat dilimi konumu korunur
    }
  }
  recordCurrentVisit();

  function renderVisitors() {
    const list = loadVisitors();
    const countEl = document.getElementById("visitors-count");
    if (countEl) countEl.textContent = list.length;

    const sumEl = document.getElementById("visitors-summary");
    const listEl = document.getElementById("admin-visitors-list");
    if (!sumEl || !listEl) return;

    const last = list[0];
    sumEl.innerHTML = `
      <div class="v-stat"><small>Toplam Giriş</small><strong>${list.length}</strong></div>
      <div class="v-stat"><small>Son Cihaz</small><strong>${last ? escapeHtml(last.deviceType + " / " + last.os) : "-"}</strong></div>
      <div class="v-stat"><small>Son Konum</small><strong>${last ? escapeHtml(last.location) : "-"}</strong></div>
    `;

    if (!list.length) {
      listEl.innerHTML = `<p class="admin-hint">Henüz ziyaretçi kaydı yok.</p>`;
      return;
    }

    listEl.innerHTML = list
      .map(
        (v) => `
        <div class="visitor-card">
          <div class="visitor-head">
            <span>${escapeHtml(v.deviceType)} • ${escapeHtml(v.os)} • ${escapeHtml(v.browser)}</span>
            <span>${escapeHtml(v.time)}</span>
          </div>
          <div class="visitor-meta">
            <div>📍 <b>Konum:</b> ${escapeHtml(v.location)}</div>
            <div>🌐 <b>IP / Ağ:</b> ${escapeHtml(v.ip)} (${escapeHtml(v.net)})</div>
            <div>🖥️ <b>Ekran:</b> ${escapeHtml(v.screen)}</div>
            <div>⚙️ <b>Donanım:</b> ${escapeHtml(v.cores)} / ${escapeHtml(v.ram)}</div>
            <div>🗣️ <b>Dil / Saat:</b> ${escapeHtml(v.lang)} • ${escapeHtml(v.tz)}</div>
            <div>🖱️ <b>Giriş:</b> ${escapeHtml(v.touch)} • ${escapeHtml(v.referrer)}</div>
          </div>
        </div>`
      )
      .join("");
  }

  document.getElementById("clear-visitors-btn").addEventListener("click", () => {
    saveVisitors([]);
    renderVisitors();
  });

  document.getElementById("test-audio-btn").addEventListener("click", async () => {
    const okEl = document.getElementById("admin-media-status");
    const errEl = document.getElementById("admin-media-error");
    okEl.classList.add("hidden");
    errEl.classList.add("hidden");

    const testMedia = {
      audioType: document.getElementById("edit-audio-type").value,
      audioUrl: document.getElementById("edit-audio-url").value.trim()
    };
    const res = await playConfiguredAudio(testMedia);
    if (res.ok) {
      isAudioPlaying = true;
      audioToggle.setAttribute("aria-pressed", "true");
      audioIconOff.classList.add("hidden");
      audioIconOn.classList.remove("hidden");
      okEl.textContent = res.msg;
      okEl.classList.remove("hidden");
    } else {
      errEl.textContent = res.msg;
      errEl.classList.remove("hidden");
    }
  });

  document.getElementById("admin-media-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const snowOn = document.getElementById("edit-snow-enabled").checked;
    siteData.media = {
      audioType: document.getElementById("edit-audio-type").value,
      audioUrl: document.getElementById("edit-audio-url").value.trim(),
      snowEnabled: snowOn
    };
    saveData(siteData);
    applySnowState();
    const okEl = document.getElementById("admin-media-status");
    document.getElementById("admin-media-error").classList.add("hidden");
    okEl.textContent = i18n[currentLang].adm_saved || "Kaydedildi!";
    okEl.classList.remove("hidden");
    setTimeout(() => okEl.classList.add("hidden"), 2500);
  });

  document.getElementById("admin-profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    siteData.name = document.getElementById("edit-name").value.trim() || "Nova";
    siteData.customRoles = document
      .getElementById("edit-roles")
      .value.split(",")
      .map((r) => r.trim())
      .filter(Boolean);
    siteData.bio = document.getElementById("edit-bio").value.trim();
    siteData.discord = document.getElementById("edit-discord").value.trim() || "username";
    siteData.discordUrl = normalizeUrl(document.getElementById("edit-discord-url").value, "https://discord.com");
    siteData.location = document.getElementById("edit-location").value.trim();
    siteData.socials = {
      instagram: normalizeUrl(document.getElementById("edit-instagram").value, defaultData.socials.instagram),
      youtube: normalizeUrl(document.getElementById("edit-youtube").value, defaultData.socials.youtube),
      x: normalizeUrl(document.getElementById("edit-x").value, defaultData.socials.x),
      github: normalizeUrl(document.getElementById("edit-github").value, defaultData.socials.github),
      linkedin: normalizeUrl(document.getElementById("edit-linkedin").value, defaultData.socials.linkedin)
    };
    saveData(siteData);
    resetTypingForLang();
    renderSite();

    const st = document.getElementById("admin-save-status");
    st.classList.remove("hidden");
    setTimeout(() => st.classList.add("hidden"), 2000);
  });

  document.getElementById("reset-data-btn").addEventListener("click", () => {
    siteData = structuredClone(defaultData);
    saveData(siteData);
    resetTypingForLang();
    renderSite();
    populateAdmin();
  });

  function ensureCustomSections() {
    if (!siteData.customSections) {
      const base = localizedDefaults[currentLang] || localizedDefaults.en;
      siteData.customSections = structuredClone(base);
    }
  }

  itemForm.addEventListener("submit", (e) => {
    e.preventDefault();
    ensureCustomSections();
    const type = activeAdminCat;
    const rawUrl = itemUrlInput ? itemUrlInput.value.trim() : "";
    const item = {
      title: itemTitleInput.value.trim(),
      meta: itemMetaInput.value.trim(),
      desc: itemDescInput.value.trim(),
      url: rawUrl ? normalizeUrl(rawUrl, "") : ""
    };
    if (editingIdx !== null) {
      siteData.customSections[type][editingIdx] = item;
    } else {
      siteData.customSections[type].push(item);
    }
    saveData(siteData);
    renderSite();
    resetItemEditMode();
    renderAdminItems();
  });

  function renderAdminItems() {
    const dict = i18n[currentLang];
    const container = document.getElementById("admin-items-list");
    const items = getLocalizedSection(activeAdminCat);
    if (!items.length) {
      container.innerHTML = `<p class="admin-hint">${escapeHtml(dict.adm_no_msgs)}</p>`;
      return;
    }
    container.innerHTML = items
      .map(
        (item, idx) => `
        <div class="admin-item-row">
          <div class="admin-item-info">
            <strong>${escapeHtml(item.title)}</strong> <small>(${escapeHtml(item.meta)})</small>
          </div>
          <div class="row-actions">
            <button type="button" class="row-btn move-up" data-idx="${idx}" ${idx === 0 ? "disabled" : ""} title="Yukarı">↑</button>
            <button type="button" class="row-btn move-down" data-idx="${idx}" ${idx === items.length - 1 ? "disabled" : ""} title="Aşağı">↓</button>
            <button type="button" class="row-btn edit-row" data-idx="${idx}" title="Düzenle">✏️</button>
            <button type="button" class="delete-btn" data-cat="${activeAdminCat}" data-idx="${idx}">${escapeHtml(dict.adm_del)}</button>
          </div>
        </div>`
      )
      .join("");

    container.querySelectorAll(".move-up").forEach((btn) => {
      btn.addEventListener("click", () => {
        ensureCustomSections();
        const idx = Number(btn.dataset.idx);
        if (idx <= 0) return;
        const arr = siteData.customSections[activeAdminCat];
        [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
        saveData(siteData);
        renderSite();
        renderAdminItems();
      });
    });

    container.querySelectorAll(".move-down").forEach((btn) => {
      btn.addEventListener("click", () => {
        ensureCustomSections();
        const idx = Number(btn.dataset.idx);
        const arr = siteData.customSections[activeAdminCat];
        if (idx >= arr.length - 1) return;
        [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
        saveData(siteData);
        renderSite();
        renderAdminItems();
      });
    });

    container.querySelectorAll(".edit-row").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const target = getLocalizedSection(activeAdminCat)[idx];
        if (!target) return;
        editingIdx = idx;
        itemTitleInput.value = target.title;
        itemMetaInput.value = target.meta;
        itemDescInput.value = target.desc || "";
        if (itemUrlInput) itemUrlInput.value = target.url || "";
        itemSubmitBtn.textContent = i18n[currentLang].adm_update;
        itemCancelBtn.classList.remove("hidden");
        itemTitleInput.focus();
      });
    });

    container.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        ensureCustomSections();
        const cat = btn.dataset.cat;
        const idx = Number(btn.dataset.idx);
        siteData.customSections[cat].splice(idx, 1);
        if (editingIdx === idx) resetItemEditMode();
        saveData(siteData);
        renderSite();
        renderAdminItems();
      });
    });
  }

  function renderAdminInbox() {
    const dict = i18n[currentLang];
    document.getElementById("inbox-count").textContent = inbox.length;
    const container = document.getElementById("admin-inbox-list");
    if (!inbox.length) {
      container.innerHTML = `<p class="admin-hint">${escapeHtml(dict.adm_no_msgs)}</p>`;
      return;
    }
    container.innerHTML = inbox
      .map(
        (m, idx) => `
        <div class="admin-item-row">
          <div>
            <strong>${escapeHtml(m.name)}</strong> <small>${escapeHtml(m.email)} • ${escapeHtml(m.date)}</small><br/>
            <span>${escapeHtml(m.text)}</span>
          </div>
          <button type="button" class="delete-btn" data-midx="${idx}">${escapeHtml(dict.adm_del)}</button>
        </div>`
      )
      .join("");
    container.querySelectorAll("[data-midx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        inbox.splice(Number(btn.dataset.midx), 1);
        saveInbox(inbox);
        renderAdminInbox();
      });
    });
  }

  applyLanguage(currentLang);

  // Gerçekçi Kar Yağışı Efekti (#snow-canvas) + Admin Aç/Kapat Desteği
  const snowCanvas = document.getElementById("snow-canvas");
  let snowEnabled = (siteData.media ? siteData.media.snowEnabled : true) !== false;

  function applySnowState() {
    snowEnabled = (siteData.media ? siteData.media.snowEnabled : true) !== false;
    if (snowCanvas) {
      snowCanvas.classList.toggle("hidden", !snowEnabled);
    }
  }
  applySnowState();

  if (snowCanvas) {
    const sCtx = snowCanvas.getContext("2d");
    let sw = window.innerWidth;
    let sh = window.innerHeight;

    function resizeSnow() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sw = window.innerWidth;
      sh = window.innerHeight;
      snowCanvas.width = sw * dpr;
      snowCanvas.height = sh * dpr;
      sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeSnow();
    window.addEventListener("resize", resizeSnow);

    const flakes = Array.from({ length: 120 }, () => {
      const depth = Math.random();
      return {
        x: Math.random() * sw,
        y: Math.random() * sh,
        r: 1.1 + depth * 2.8,
        vy: 0.22 + depth * 0.52,
        vx: (Math.random() - 0.5) * 0.22,
        swayAmp: 0.15 + Math.random() * 0.35,
        swayFreq: 0.005 + Math.random() * 0.009,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.32 + depth * 0.58,
        crystal: depth > 0.86
      };
    });

    function drawCrystal(x, y, r, alpha) {
      sCtx.save();
      sCtx.translate(x, y);
      sCtx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
      sCtx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        sCtx.rotate(Math.PI / 3);
        sCtx.beginPath();
        sCtx.moveTo(-r * 1.35, 0);
        sCtx.lineTo(r * 1.35, 0);
        sCtx.stroke();
      }
      sCtx.restore();
    }

    let lastSnowTime = performance.now();
    function renderSnow(now) {
      const dt = Math.min((now - lastSnowTime) / 16.6667, 3);
      lastSnowTime = now;

      if (snowEnabled) {
        sCtx.clearRect(0, 0, sw, sh);
        for (const f of flakes) {
          f.phase += f.swayFreq * dt;
          f.y += f.vy * dt;
          f.x += (f.vx + Math.sin(f.phase) * f.swayAmp) * dt;

          if (f.y > sh + 10) {
            f.y = -10;
            f.x = Math.random() * sw;
          }
          if (f.x > sw + 10) f.x = -10;
          if (f.x < -10) f.x = sw + 10;

          if (f.crystal) {
            drawCrystal(f.x, f.y, f.r, f.alpha);
          } else {
            sCtx.fillStyle = `rgba(255, 255, 255, ${f.alpha.toFixed(2)})`;
            sCtx.beginPath();
            sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            sCtx.fill();
          }
        }
      }
      requestAnimationFrame(renderSnow);
    }
    requestAnimationFrame(renderSnow);
  }
})();
