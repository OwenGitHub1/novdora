#!/usr/bin/env python3
"""One-shot README updater: v1.2.10 version row, desktop-apps section, new feature bullets."""
import re
from pathlib import Path

URL = "https://github.com/OwenGitHhub1/novdora/releases/download/v1.2.10/"
TAG = "https://github.com/OwenGitHhub1/novdora/releases/tag/v1.2.10"

APPS = {
    "en": ("## Desktop & mobile apps",
           "Native clients on the nsh runtime share the same store, themes and cloud sync as the web app.",
           "| Platform | Package |"),
    "zh-CN": ("## 桌面与移动客户端",
              "基于 nsh 运行时的原生客户端，与网页版共用同一存储、主题与云同步。",
              "| 平台 | 安装包 |"),
    "zh-TW": ("## 桌面與行動客戶端",
              "基於 nsh 运行时的原生客户端，與網頁版共用同一儲存、主題與雲同步。",
              "| 平台 | 安裝包 |"),
    "es": ("## Apps de escritorio y móvil",
           "Clientes nativos con runtime nsh que comparten almacenamiento, temas y sincronización con la web.",
           "| Plataforma | Paquete |"),
    "fr": ("## Apps bureau et mobile",
           "Clients natifs sur runtime nsh partageant stockage, thèmes et synchro cloud avec le web.",
           "| Plateforme | Paquet |"),
    "de": ("## Desktop- & Mobile-Apps",
           "Native Clients auf nsh-Runtime teilen Speicher, Themes und Cloud-Sync mit der Web-App.",
           "| Plattform | Paket |"),
    "ru": ("## Десктопные и мобильные приложения",
           "Нативные клиенты на рантайме nsh с общим хранилищем, темами и облачной синхронизацией с вебом.",
           "| Платформа | Пакет |"),
}

ROWS = {
    "en": f"| [v1.2.10]({TAG}) | Chrome / Edge / Firefox + desktop & mobile | **Explore page**: curated link collections by profession & interest (11 personas, 344 links, one-click save); **built-in blog** with multilingual articles; **native desktop & mobile clients** (macOS / Windows / Linux / Android); **AI organize & rename** with your own API key (OpenAI / DeepSeek / Gemini / custom); **workspace widgets & live weather** (member feature); calculator and expanded local tools; staggered card entrance animations and view-transition menu switches |",
    "zh-CN": f"| [v1.2.10]({TAG}) | Chrome / Edge / Firefox + 桌面与移动 | **Explore 探索页**：按职业与兴趣策划的链接合集（11 个 persona、344 链接、一键收藏）；**内置博客**（多语言文章）；**原生桌面与移动客户端**（macOS / Windows / Linux / Android）；**AI 整理与重命名**（自带 API key：OpenAI / DeepSeek / Gemini / 自定义）；**工作区小组件与实时天气**（会员功能）；计算器与本地工具扩充；卡片交错入场动画与菜单 View Transition 过渡 |",
    "zh-TW": f"| [v1.2.10]({TAG}) | Chrome / Edge / Firefox + 桌面與行動 | **Explore 探索頁**：按職業與興趣策劃的連結合集（11 個 persona、344 連結、一鍵收藏）；**內建部落格**（多語言文章）；**原生桌面與行動客戶端**（macOS / Windows / Linux / Android）；**AI 整理與重新命名**（自帶 API key：OpenAI / DeepSeek / Gemini / 自定義）；**工作區小組件與即時天氣**（會員功能）；計算機與本地工具擴充；卡片交錯入場動畫與選單 View Transition 過渡 |",
    "es": f"| [v1.2.10]({TAG}) | Chrome / Edge / Firefox + escritorio y móvil | **Página Explore**: colecciones curadas por profesión e interés (11 personas, 344 enlaces, guardado con un clic); **blog integrado** multilingüe; **clientes nativos de escritorio y móvil** (macOS / Windows / Linux / Android); **organizar y renombrar con IA** con tu propia API key; **widgets del espacio de trabajo y clima** (función de miembro); calculadora y herramientas locales ampliadas; animaciones de entrada escalonadas y transiciones de menú |",
    "fr": f"| [v1.2.10]({TAG}) | Chrome / Edge / Firefox + bureau et mobile | **Page Explore** : collections curatées par métier et intérêt (11 personas, 344 liens, enregistrement en un clic) ; **blog intégré** multilingue ; **clients natifs bureau et mobile** (macOS / Windows / Linux / Android) ; **organisation et renommage par IA** avec votre propre clé API ; **widgets et météo du workspace** (fonction membre) ; calculatrice et outils locaux étendus ; animations d'entrée échelonnées et transitions de menu |",
    "de": f"| [v1.2.10]({TAG}) | Chrome / Edge / Firefox + Desktop & Mobile | **Explore-Seite**: kuratierte Sammlungen nach Beruf & Interesse (11 Personas, 344 Links, Klick-Speichern); **eingebautes Blog** (mehrsprachige Artikel); **native Desktop- & Mobile-Clients** (macOS / Windows / Linux / Android); **KI-Organisieren & Umbenennen** mit eigenem API-Key; **Widgets & Live-Wetter** (Mitgliedsfunktion); Taschenrechner und erweiterte lokale Tools; gestaffelte Karten-Animationen und View-Transition-Menüwechsel |",
    "ru": f"| [v1.2.10]({TAG}) | Chrome / Edge / Firefox + десктоп и мобильные | **Страница Explore**: курируемые подборки по профессии и интересам (11 персон, 344 ссылки, сохранение в один клик); **встроенный блог** (многоязычные статьи); **нативные десктопные и мобильные клиенты** (macOS / Windows / Linux / Android); **ИИ-сортировка и переименование** с собственным API-ключом; **виджеты и погода** (функция участника); калькулятор и расширенные локальные инструменты; ступенчатые анимации карточек и переходы меню |",
}

BULLETS = {
    "en": """- **Local tools**: built-in QR-code generation, Base64 encode / decode, calculator and more — data never leaves the device.
- **Explore**: curated link collections by profession and interest — developer, designer, AI explorer, game dev, research & study, product & ops, writing & creating, data & finance, lawyer, content creator, life & entertainment; save any collection's links to your library in one click.
- **Blog**: a built-in, multilingual blog — product notes and curated link roundups (podcast picks, bioinformatics tools, segmentation-paper summaries).
- **Native apps**: desktop & mobile clients (macOS, Windows, Linux, Android) on the nsh runtime, sharing the same store, themes and cloud sync as the web app.
- **AI organize & rename**: propose groups and clean up titles with your own API key (OpenAI, DeepSeek, Gemini or any OpenAI-compatible endpoint); requests go only to the provider you configure.""",
    "zh-CN": """- **本地工具**：内置二维码生成、Base64 编解码、计算器等本地小工具，数据不上传。
- **Explore 探索页**：按职业与兴趣策划的链接合集——开发者、设计、AI 探索、游戏、科研学习、产品运营、写作创作、数据金融、法律、内容创作、生活娱乐；任意合集一键收藏入库。
- **博客**：内置多语言博客——产品笔记与精选链接合集（播客推荐、生物信息学工具、分割论文汇总）。
- **原生客户端**：macOS / Windows / Linux / Android 桌面与移动客户端（nsh 运行时），与网页版共用同一存储、主题与云同步。
- **AI 整理与重命名**：用自己的 API key（OpenAI、DeepSeek、Gemini 或任意 OpenAI 兼容端点）提议分组与清理标题；请求只发往你配置的提供方。""",
    "zh-TW": """- **本地工具**：內建 QR Code 產生器、Base64 編解碼、計算機等本地小工具，資料不上傳。
- **Explore 探索頁**：按職業與興趣策劃的連結合集——開發者、設計、AI 探索、遊戲、科研學習、產品運營、寫作創作、數據金融、法律、內容創作、生活娛樂；任意合集一鍵收藏入庫。
- **部落格**：內建多語言部落格——產品筆記與精選連結合集（播客推薦、生物資訊學工具、分割論文彙總）。
- **原生客戶端**：macOS / Windows / Linux / Android 桌面與行動客戶端（nsh 运行时），與網頁版共用同一儲存、主題與雲同步。
- **AI 整理與重新命名**：用自己的 API key（OpenAI、DeepSeek、Gemini 或任意 OpenAI 相容端點）提議分組與清理標題；請求只發往你配置的提供方。""",
    "es": """- **Herramientas locales**: generador de códigos QR, codificación Base64, calculadora y más — los datos no salen del dispositivo.
- **Explore**: colecciones de enlaces curadas por profesión e interés — desarrollador, diseño, IA, videojuegos, investigación y estudio, producto y operaciones, escritura y creación, datos y finanzas, derecho, creadores de contenido, vida y entretenimiento; guarda los enlaces de cualquier colección con un clic.
- **Blog**: blog integrado y multilingüe — notas de producto y recopilaciones de enlaces (pódcasts recomendados, herramientas de bioinformática, resumen de papers de segmentación).
- **Apps nativas**: clientes de escritorio y móvil (macOS, Windows, Linux, Android) con runtime nsh; comparten almacenamiento, temas y sincronización con la web.
- **Organizar y renombrar con IA**: propone grupos y limpia títulos con tu propia API key (OpenAI, DeepSeek, Gemini o cualquier endpoint compatible con OpenAI); las peticiones van solo al proveedor configurado.""",
    "fr": """- **Outils locaux** : générateur de QR code, encodage Base64, calculatrice et plus — les données ne quittent pas l'appareil.
- **Explore** : collections de liens curatées par métier et centre d'intérêt — développeur, design, IA, jeux, recherche et étude, produit et ops, écriture et création, données et finance, droit, créateurs de contenu, vie et divertissement ; enregistrez les liens d'une collection en un clic.
- **Blog** : blog intégré et multilingue — notes produit et sélections de liens (podcasts recommandés, outils de bioinformatique, résumés de papers de segmentation).
- **Apps natives** : clients bureau et mobile (macOS, Windows, Linux, Android) sur runtime nsh ; partagent stockage, thèmes et synchro cloud avec le web.
- **Organiser et renommer avec l'IA** : propose des groupes et nettoie les titres avec votre propre clé API (OpenAI, DeepSeek, Gemini ou tout endpoint compatible OpenAI) ; les requêtes vont uniquement au fournisseur configuré.""",
    "de": """- **Lokale Tools**: QR-Code-Generator, Base64-Encoding/Dekodierung, Taschenrechner und mehr — Daten verlassen das Gerät nie.
- **Explore**: kuratierte Link-Sammlungen nach Beruf und Interesse — Entwickler, Design, KI, Spiele, Forschung & Studium, Produkt & Ops, Schreiben & Creator, Daten & Finanzen, Recht, Content-Creator, Life & Entertainment; Links jeder Sammlung per Klick in die Bibliothek.
- **Blog**: eingebautes, mehrsprachiges Blog — Produktnotizen und Link-Sammlungen (Podcast-Empfehlungen, Bioinformatik-Tools, Segmentierungs-Paper-Zusammenfassungen).
- **Native Apps**: Desktop- & Mobile-Clients (macOS, Windows, Linux, Android) auf nsh-Runtime; teilen Speicher, Themes und Cloud-Sync mit der Web-App.
- **KI-Organisieren & Umbenennen**: Gruppenvorschläge und Titel-Bereinigung mit dem eigenen API-Key (OpenAI, DeepSeek, Gemini oder beliebiger OpenAI-kompatibler Endpunkt); Anfragen gehen nur an den konfigurierten Anbieter.""",
    "ru": """- **Локальные инструменты**: генератор QR-кодов, кодирование Base64, калькулятор и другое — данные не покидают устройство.
- **Explore**: курируемые подборки ссылок по профессии и интересам — разработчики, дизайн, ИИ, игры, исследования и учёба, продукт и операции, тексты и создание, данные и финансы, юриспруденция, авторы контента, жизнь и развлечения; сохраняйте ссылки любой подборки в один клик.
- **Блог**: встроенный многоязычный блог — заметки о продукте и подборки ссылок (рекомендованные подкасты, инструменты биоинформатики, обзоры статей о сегментации).
- **Нативные приложения**: десктопные и мобильные клиенты (macOS, Windows, Linux, Android) на рантайме nsh; общие хранилище, темы и облачная синхронизация с вебом.
- **ИИ-сортировка и переименование**: предлагает группы и чистит заголовки с вашим API-ключом (OpenAI, DeepSeek, Gemini или любой OpenAI-совместимый эндпоинт); запросы уходят только к указанному провайдеру.""",
}

TOOLS_RE = re.compile(r"^- \*\*(Local tools|本地工具|Herramientas locales|Outils locaux|Lokale Tools|Локальные инструменты)\*\*")
FEATURE_RE = re.compile(r"^## (Features|功能|Funciones|Fonctionnalités|Funktionen|Функции)\s*$")

for name, (heading, intro, head) in APPS.items():
    path = Path({"en": "README.md", "zh-CN": "README.zh-CN.md", "zh-TW": "README.zh-TW.md"}.get(name, f"README.{name}.md"))
    text = path.read_text(encoding="utf-8")
    # 1. mechanical version bumps in the download table & notes
    text = text.replace("**v1.2.9**", "**v1.2.10**")
    text = text.replace("（v1.2.9）", "（v1.2.10）").replace("(v1.2.9)", "(v1.2.10)")
    text = text.replace("/v1.2.9/novdora-", "/v1.2.10/novdora-").replace("-1.2.9.zip)", "-1.2.10.zip)")
    text = text.replace(" v1.2.9 offline package", " v1.2.10 offline package").replace(" v1.2.9 离线包", " v1.2.10 离线包")
    # 2. version-history row before the v1.2.9 row
    lines = text.split("\n")
    out = []
    for line in lines:
        if line.startswith("| [v1.2.9]("):
            out.append(ROWS[name])
        out.append(line)
    text = "\n".join(out)
    # 3. desktop section + feature bullets before the features heading
    lines = text.split("\n")
    out = []
    for line in lines:
        if FEATURE_RE.match(line):
            out.append(heading)
            out.append("")
            out.append(intro)
            out.append("")
            out.append(head)
            out.append("|---|---|")
            out.append(f"| macOS (Apple silicon) | [Novdora-macos-1.2.10.zip]({URL}Novdora-macos-1.2.10.zip) |")
            out.append(f"| Windows | [Novdora-windows-1.2.10.zip]({URL}Novdora-windows-1.2.10.zip) |")
            out.append(f"| Linux | [Novdora-linux-1.2.10.tar.gz]({URL}Novdora-linux-1.2.10.tar.gz) |")
            out.append(f"| Android | [Novdora-android-1.2.10.apk]({URL}Novdora-android-1.2.10.apk) |")
            out.append("")
        out.append(line)
    text = "\n".join(out)
    # 4. tools bullet -> tools bullet + 4 new bullets
    lines = text.split("\n")
    out = []
    for line in lines:
        out.append(line)
        if TOOLS_RE.match(line):
            out.extend(BULLETS[name].split("\n")[1:])
    text = "\n".join(out)
    path.write_text(text, encoding="utf-8")
    print(f"updated {path.name}")