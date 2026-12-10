// Builds the CV in Illustrator, in the portfolio's style: two US Letter artboards.
//
// How to run: in Illustrator, File > Scripts > Other Script… and pick this file.
// It saves "CV Valentina Velasquez.ai" next to it. Export with
// File > Save a Copy > Adobe PDF (all artboards).
//
// Titles use Snaga, text uses Neulis. Every block is measured after it is set,
// so the layout follows the real width of the fonts; if a page runs past its
// bottom margin the script says so at the end.

#target illustrator

var HERE = File($.fileName).parent;

// ---------------------------------------------------------------- content
var NAME = "Valentina Velásquez Álvarez";
var ROLES = "Anthropologist · Illustrator · Founder of Petalosi";
var CONTACT = "Bogotá, Colombia · www.petalosi.co";
var PROFILE = "I'm an illustrator, anthropologist and founder of Petalosi, with a narrative practice that explores the relationship between women, care, power and nature, from the mysticism of witches to migration as female transformation. My training in Anthropology and fieldwork with refugee and conflict-affected communities (UNHCR, UNDP) shaped a research-driven approach to image-making. A self-taught artist, I have dedicated myself full-time to my practice for the past four years through social, feminist and environmental illustration.";

// Entry kinds: { role, date, sub, bullets } · { items: [[bold, rest], …] } · { text }
var PAGES = [
  [
    { title: "Education", entries: [
      { role: "Universidad de los Andes, Bogotá", date: "2016 – 2019",
        sub: "Bachelor's degree in Anthropology, with minors in Art and Journalism",
        bullets: ["Academic excellence scholarship (95% tuition), held throughout the degree."] }
    ] },
    { title: "Professional experience", entries: [
      { role: "Founder & Creative Director — Petalosi, Bogotá", date: "2021 – present", sub: "Full-time since 2022", bullets: [
        "Built from scratch a brand of 100+ illustrated products (stationery, apparel, accessories and home goods), leading illustration, product design, e-commerce, content and operations.",
        "9,000+ sales, 8+ collections and over COP 600 million (≈ USD 189,000) in cumulative revenue.",
        "Brand concept centered on the relationships between women, care, power and nature, developed through themed collections such as Malabar (a circus without animal exploitation), Harpías (witches as wise women) and Deriva (migration as female transformation).",
        "Illustration commissions and collaborations with World Vision, WWF, Páramo, Warner, Planeta Editorial and Profamilia.",
        "Built a digital community of 30,000+ people, used as a platform to speak about women's rights, social justice and nature."] },
      { role: "Instructor — Independent courses", date: "2024 – present", bullets: [
        "Illustration (60+ students); Creative Entrepreneurship (90+ students); Website Building for Entrepreneurs (15+ classes, 2,000+ students)."] },
      { role: "Registration Clerk — UNHCR, Colombia", date: "Jan – Sep 2022", bullets: [
        "Supported the training of regional offices in identifying asylum and protection needs of refugees and displaced persons."] },
      { role: "Information Manager, Special Jurisdiction for Peace (JEP) — UNDP, Colombia", date: "May 2021 – Jan 2022", bullets: [
        "Supported the update and consolidation of the JEP Risk Monitoring System, monitoring risk incidents against victims of the armed conflict through database management.",
        "Supported qualitative and quantitative analysis and reports that informed protection measures for victims and witnesses.",
        "Created 4,500+ monitoring records of human rights violations and risks from social media and press."] },
      { role: "Protection Intern — UNHCR, Colombia", date: "Oct 2020 – May 2021", bullets: [
        "Systematized, analyzed and visualized data on protection needs in migration and armed-conflict contexts; wrote fact sheets on Colombia's Victims Law (Law 1448 of 2011) and monthly reports on vulnerability, violence against refugees and children, and gender-based violence; edited and translated documents (Spanish–English).",
        "Built a database of 400+ armed-conflict events in Cauca (2020), used by the Ombudsman's Office and UNHCR as the main input to analyze victimizing events against children."] }
    ] }
  ],
  [
    { title: "Professional experience", entries: [
      { role: "Regional Integration Intern — Fundación Grupo Social", date: "Aug 2019 – Feb 2020", bullets: [
        "Researched social and economic development, partnership and funding scouting, and social mapping of minority populations and their access to basic services.",
        "Researched the social, environmental and economic effects of gold mining in Colombia; the foundation's presidency used it to decide its regional intervention in Buriticá, Antioquia."] }
    ] },
    { title: "Awards, grants & selections", entries: [
      { gap: 6, items: [
        ["Public grant, Bogotá District call (2024)", " — COP 38 million (≈ USD 11,300) for a 300 m² mural on a public sports court, co-designed with the community through participatory ethnography."],
        ["Selected, Salón Visual Bacánika 2026", " — one of 80 illustrations chosen from 2,000+ submissions for an illustration exhibition in Bogotá."],
        ["Selected, ARTBO TUTOR 2025", " — 90-hour program on the production, reflection and materialization of creative projects."],
        ["Speaker, Featured Entrepreneur", " — Women in Business Congress 2025, Uniandes WIB."],
        ["12+ design and entrepreneurship fairs in Bogotá", ", several with a free booth granted in recognition of the brand's trajectory."]] }
    ] },
    { title: "Volunteer & community work", entries: [
      { role: "Graphic Design & Illustration Volunteer — Poderosas Colombia", date: "Aug 2023 – Jun 2025", bullets: [
        "Created graphic pieces and illustrations for the operations of the NGO dedicated to sexual education for children and adolescents."] },
      { role: "Researcher & Content Creator — Valientes Colombia", date: "Aug 2020 – May 2021", bullets: [
        "Researched education and language for the prevention of commercial sexual exploitation of children and adolescents; built incident databases; co-authored a podcast and newsletters.",
        "Started the monthly count and analysis of victims nationwide; elected team leader of the fundraising group."] },
      { role: "Case-Reporting Volunteer — Fundación Feminicidios Colombia", date: "Sep 2020 – May 2021", bullets: [
        "Reported and tracked 500+ cases of femicide and gender-based violence in nine months."] }
    ] },
    { title: "Press", entries: [
      { gap: 6, items: [
        ["El Espectador", " — \"Ella creó una marca de papelería, moda y decoración que nace de la ilustración\" [She created a stationery, fashion and home décor brand born from illustration] (Jan 2025)"],
        ["Revista Bacánika", " — \"Cómo monetizar redes sociales siendo creativo gráfico\" [How to monetize social media as a graphic creative] (Jun 2026)"],
        ["Revista Bacánika", " — \"Los muchos pétalos de Valentina Petalosi\" [The many petals of Valentina Petalosi] (Apr 2024)"],
        ["Más Colombia", " — Feature on Petalosi"]] }
    ] },
    { title: "Certified courses (2020)", entries: [
      { gap: 2, items: [
        ["", "Gender-Sensitive Communication — Fundación Feminicidios Colombia"],
        ["", "Well-being, Equity and Human Rights — Universidad de los Andes"],
        ["", "Introduction to Gender Indicators — Bogotá District Secretariat for Women"],
        ["", "Women's Political Participation and Representation in Colombia — Bogotá District Secretariat for Women"]] }
    ] },
    { title: "Languages", entries: [
      { text: "Spanish (native) · English (C1) — TOEFL iBT 2026: 5.5/6 (≈ 110/120)" }
    ] },
    { title: "Skills", entries: [
      { gap: 2, items: [
        ["Design", " — Adobe Illustrator, Adobe Photoshop, Canva, Procreate, Adobe Fresco"],
        ["Digital marketing & e-commerce", " — Meta Ads, website building (Shopify)"],
        ["Office", " — Microsoft Excel, Microsoft Word"]] }
    ] }
  ]
];

// ---------------------------------------------------------------- geometry (pt, measured down from the artboard's top-left)
var W = 612, H = 792, M = 42;
var LABEL_W = 96, COL_GAP = 18;
var CX = M + LABEL_W + COL_GAP;        // content column x
var CR = W - M;                         // content column right edge
var DATE_W = 92;
var LIMIT = H - 36;                     // lowest point text may reach
var SECTION_GAP = 15, ENTRY_GAP = 7;

// ---------------------------------------------------------------- fonts
var missing = [];
var FONTS = [];
for (var fi = 0; fi < app.textFonts.length; fi++) {
  var tfnt = app.textFonts[fi];
  FONTS.push({ family: String(tfnt.family).toLowerCase(), style: String(tfnt.style), font: tfnt });
}
function findFont(hints, styles, label, quiet) {
  for (var h = 0; h < hints.length; h++) {
    for (var s = 0; s < styles.length; s++) {
      for (var i = 0; i < FONTS.length; i++) {
        if (FONTS[i].family === hints[h].toLowerCase() && FONTS[i].style === styles[s]) return FONTS[i].font;
      }
    }
  }
  if (quiet) return null;
  for (var j = 0; j < FONTS.length; j++) {
    if (FONTS[j].family.indexOf(hints[0].toLowerCase()) !== -1) return FONTS[j].font;
  }
  missing.push(label);
  return null;
}
var NEULIS = ["Neulis Sans", "Neulis Neue", "Neulis"];
var TITLE_FONT = findFont(["Snaga"], ["Regular", "Medium", "Bold"], "Snaga");
var TEXT_FONT = findFont(NEULIS, ["Regular", "Light", "Medium"], "Neulis (regular)");
var TEXT_BOLD = findFont(NEULIS, ["SemiBold", "Semibold", "Bold", "Medium"], "Neulis (bold)");
var TEXT_ITALIC = findFont(NEULIS, ["Italic", "Regular Italic", "Light Italic"], "", true) || TEXT_FONT;

// ---------------------------------------------------------------- document
app.coordinateSystem = CoordinateSystem.DOCUMENTCOORDINATESYSTEM;
var doc = app.documents.add(DocumentColorSpace.RGB, W, H, PAGES.length, DocumentArtboardLayout.Row, 40, PAGES.length);

function swatch(name, r, g, b) {
  var col = new RGBColor();
  col.red = r; col.green = g; col.blue = b;
  var sw = doc.swatches.add();
  sw.name = name;
  sw.color = col;
  return col;
}
var IVORY = swatch("Ivory", 246, 241, 231);
var INK = swatch("Ink", 26, 24, 20);
var SOFT = swatch("Soft", 107, 101, 90);

var content = doc.layers[0];
content.name = "CV";
var bgLayer = doc.layers.add();
bgLayer.name = "Background";
bgLayer.move(content, ElementPlacement.PLACEAFTER);

function pStyle(name, font, size, leading, color) {
  var st = doc.paragraphStyles.add(name);
  var ca = st.characterAttributes;
  if (font) ca.textFont = font;
  ca.size = size;
  ca.autoLeading = false;
  ca.leading = leading;
  ca.fillColor = color || INK;
  st.paragraphAttributes.hyphenation = false;
  return st;
}
var S = {
  strip: pStyle("Strip", TEXT_BOLD, 9, 11),
  name: pStyle("Name", TITLE_FONT, 30, 32),
  roles: pStyle("Roles", TEXT_FONT, 10.5, 14),
  contact: pStyle("Contact", TEXT_FONT, 9, 13, SOFT),
  profile: pStyle("Profile", TEXT_FONT, 10, 14.5),
  section: pStyle("Section", TITLE_FONT, 12.75, 14),
  role: pStyle("Role", TEXT_BOLD, 9, 12.6),
  date: pStyle("Date", TEXT_FONT, 9, 12.6, SOFT),
  sub: pStyle("Subtitle", TEXT_ITALIC, 9, 12.6, SOFT),
  body: pStyle("Body", TEXT_FONT, 9, 12.6),
  bullet: pStyle("Bullet", TEXT_FONT, 9, 12.6)
};
S.bullet.paragraphAttributes.leftIndent = 10;
S.bullet.paragraphAttributes.firstLineIndent = -10;
S.bullet.paragraphAttributes.spaceBefore = 1;

// ---------------------------------------------------------------- helpers
var AB;
function X(x) { return AB[0] + x; }
function Y(y) { return AB[1] - y; }

// Area text from `top` between `left` and `right`; paras: [[text, style, boldChars?, align?]].
// Returns { frame, bottom } where bottom is the lowest ink, measured from the artboard top.
function block(top, left, right, paras) {
  function make(height) {
    var box = content.pathItems.rectangle(Y(top), X(left), right - left, height);
    box.stroked = false; box.filled = false;
    var tf = content.textFrames.areaText(box);
    var lines = [];
    for (var i = 0; i < paras.length; i++) lines.push(paras[i][0]);
    tf.contents = lines.join("\r");
    for (var j = 0; j < paras.length; j++) {
      var p = tf.paragraphs[j];
      paras[j][1].applyTo(p, true);
      if (paras[j][2] && TEXT_BOLD) {
        var r = p.characters[0];
        r.length = paras[j][2];
        r.characterAttributes.textFont = TEXT_BOLD;
      }
      if (paras[j][3] === "right") p.paragraphAttributes.justification = Justification.RIGHT;
      if (paras[j][3] === "center") p.paragraphAttributes.justification = Justification.CENTER;
      if (paras[j][4]) p.paragraphAttributes.spaceBefore = paras[j][4];
    }
    return tf;
  }
  var probe = make(H);
  var outline = probe.duplicate().createOutline();
  var bottom = AB[1] - outline.geometricBounds[3];
  outline.remove();
  probe.remove();
  var tf = make(Math.ceil(bottom - top) + 6);
  return { frame: tf, bottom: bottom };
}

function strip(a, b, c) {
  var w = (W - 2 * M) / 3;
  block(21, M, M + w, [[a, S.strip]]);
  block(21, M + w, M + 2 * w, [[b, S.strip, 0, "center"]]);
  block(21, M + 2 * w, W - M, [[c, S.strip, 0, "right"]]);
}

function entry(top, e) {
  var y = top, bottom = top;
  if (e.role) {
    var head = block(y, CX, CR - DATE_W - 8, [[e.role, S.role]]);
    var date = block(y, CR - DATE_W, CR, [[e.date, S.date, 0, "right"]]);
    bottom = Math.max(head.bottom, date.bottom);
    y = bottom + 2;
    var rest = [];
    if (e.sub) rest.push([e.sub, S.sub]);
    for (var b = 0; b < (e.bullets || []).length; b++) rest.push(["• " + e.bullets[b], S.bullet]);
    if (rest.length) bottom = block(y, CX, CR, rest).bottom;
  } else if (e.items) {
    var paras = [];
    for (var i = 0; i < e.items.length; i++) {
      paras.push([e.items[i][0] + e.items[i][1], S.body, e.items[i][0].length, null, i ? e.gap : 0]);
    }
    bottom = block(y, CX, CR, paras).bottom;
  } else if (e.text) {
    bottom = block(y, CX, CR, [[e.text, S.body]]).bottom;
  }
  return bottom;
}

// ---------------------------------------------------------------- pages
var overflow = [];
for (var pg = 0; pg < PAGES.length; pg++) {
  AB = doc.artboards[pg].artboardRect;
  doc.artboards[pg].name = "CV " + (pg + 1);
  var bg = bgLayer.pathItems.rectangle(Y(0), X(0), W, H);
  bg.stroked = false; bg.filled = true; bg.fillColor = IVORY;

  strip("Curriculum vitae", NAME, (pg + 1) + " / " + PAGES.length);
  var y = 64;
  if (pg === 0) {
    y = block(y, M, W - M, [[NAME, S.name]]).bottom + 10;
    y = block(y, M, W - M, [[ROLES, S.roles], [CONTACT, S.contact, 0, null, 2]]).bottom + 14;
    y = block(y, M, W - M, [[PROFILE, S.profile]]).bottom + SECTION_GAP + 4;
  }
  var sections = PAGES[pg];
  for (var s = 0; s < sections.length; s++) {
    var sec = sections[s];
    var label = block(y, M, M + LABEL_W, [[sec.title, S.section]]);
    var bottom = y;
    for (var e = 0; e < sec.entries.length; e++) {
      bottom = entry(e ? bottom + ENTRY_GAP : y, sec.entries[e]);
    }
    y = Math.max(bottom, label.bottom) + SECTION_GAP;
  }
  if (y - SECTION_GAP > LIMIT) overflow.push("page " + (pg + 1) + " by " + Math.round(y - SECTION_GAP - LIMIT) + " pt");
}

// ---------------------------------------------------------------- finish
bgLayer.locked = true;
var out = File(HERE.fsName + "/CV Valentina Velasquez.ai");
doc.saveAs(out);

var msg = "CV built: " + PAGES.length + " artboards.\nSaved as " + out.fsName;
if (overflow.length) msg += "\n\nText runs past the bottom margin on " + overflow.join(", ") +
  ". Lower the Body/Bullet size in the paragraph styles or move an entry to the next page.";
if (missing.length) msg += "\n\nFonts not found: " + missing.join(", ") +
  ".\nActivate them in Adobe Fonts, then set them in the paragraph styles.";
alert(msg);
