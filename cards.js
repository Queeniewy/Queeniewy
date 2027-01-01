/* Pocket DSE card data. Update this file to add cards. */
window.PD_VERSION = "2026-11-15 (Bio, English, Chinese, reading notes)";
window.PD_CARDS = [
{id:"chem-001",s:"chem",ch:"Alkanes",q:"Alkane + Cl₂ or Br₂: type of reaction and condition needed?",
 a:"<b>Substitution</b> reaction<br>Needs <b>UV light</b> (or heat)<br>With Br₂: orange → colourless <b>gradually</b>",
 marks:["Substitution","UV light (or diffused sunlight / heat)"],
 miss:["Calling it addition: alkanes have no C=C","Leaving out UV light"],
 why:"Alkanes are saturated, so a halogen atom can only replace an H atom. UV light splits X₂ into free radicals, which start a chain reaction."},
{id:"chem-002",s:"chem",ch:"Alkanes",q:"CH₄ + Cl₂: main product with excess Cl₂, and with excess CH₄?",
 a:"Excess Cl₂: <span class=\"f\">CH₄ + 4Cl₂ → CCl₄ + 4HCl</span><br>Excess CH₄: <span class=\"f\">CH₄ + Cl₂ → CH₃Cl + HCl</span>",
 marks:["CCl₄ with excess Cl₂","CH₃Cl with excess CH₄","HCl as the other product"],
 miss:["Forgetting HCl","Not balancing 4Cl₂ and 4HCl"],
 why:"With plenty of Cl₂, every H is replaced in turn. With plenty of CH₄, a Cl radical is more likely to hit a fresh CH₄ molecule, so mostly one H is replaced."},
{id:"chem-003",s:"chem",ch:"Alkanes",q:"Why are alkanes generally unreactive?",
 a:"All their bonds are <b>strong C–C and C–H covalent bonds</b>, and C–H bonds are almost non-polar",
 marks:["Strong C–C and C–H covalent bonds","Do not react with H⁺, OH⁻, dehydrating, oxidizing or reducing agents"],
 miss:["Writing \"alkanes are stable\" without naming the bonds"],
 why:"Most reagents attack polar or weak bonds. Alkanes mainly just burn, crack, or react with halogens under UV light."},
{id:"chem-004",s:"chem",ch:"Alkenes",q:"Alkene + Br₂: reagent, condition and observation?",
 a:"Br₂ <b>in an organic solvent</b>, room conditions<br>Orange → <b>colourless</b> quickly<br>This is the test for unsaturation",
 marks:["Br₂ in organic solvent","Orange to colourless"],
 miss:["Writing \"decolourised\" without the starting colour","Adding UV light: that is for alkanes"],
 why:"Br₂ adds across the C=C to give a colourless dibromo compound, so the colour goes at once, with no UV light needed. The organic solvent is used to dilute the halogen."},
{id:"chem-005",s:"chem",ch:"Alkenes",q:"Why is I₂ not used to test for unsaturation?",
 a:"I₂ reacts <b>very slowly</b>, so purple → colourless is too slow to see clearly",
 marks:["Reaction is very slow"],miss:[],
 why:"Halogen reactivity with alkenes: F₂ > Cl₂ > Br₂ > I₂. F₂ reacts explosively; Br₂ is fast enough to see clearly."},
{id:"chem-006",s:"chem",ch:"Alkenes",q:"Alkene + cold, dilute acidified KMnO₄: observation and product?",
 a:"Purple → <b>colourless</b><br>Product is a <b>diol</b>, e.g. propene → propane-1,2-diol",
 marks:["Purple to colourless","Diol formed"],
 miss:["Leaving out \"acidified\"","Saying K₂Cr₂O₇ works too: alkenes do not react with it"],
 why:"MnO₄⁻ is a strong oxidizing agent. It adds an OH group to each carbon of the C=C."},
{id:"chem-007",s:"chem",ch:"Alkenes",q:"Addition polymerization: conditions?",
 a:"<b>Suitable catalyst</b>, <b>high temperature</b> and <b>high pressure</b>",
 marks:["Catalyst","High temperature","High pressure"],
 miss:["Writing only \"heat\""],
 why:"For DSE these three conditions are enough. You do not need to name the catalyst."},
{id:"chem-008",s:"chem",ch:"Alkenes",q:"Addition polymerization: after the C=C opens, what joins on? Are H atoms added?",
 a:"The next <b>monomer</b> joins on. <b>No</b> atoms are added or lost.<br><span class=\"f\">n CH₂=CH₂ → –(CH₂–CH₂)ₙ–</span>",
 marks:["C=C becomes C–C","Monomers join into a long chain","Polymer is saturated"],
 miss:["Thinking 2 H atoms are added: that is hydrogenation"],
 why:"The repeating unit has exactly the same atoms as the monomer, so they share the same empirical formula."},
{id:"chem-009",s:"chem",ch:"Alkenes",q:"Does polyethene decolourise Br₂ in organic solvent?",
 a:"<b>No.</b> Polyethene is <b>saturated</b> (no C=C), so it stays orange",
 marks:["No observable change","Saturated, no C=C"],miss:[],
 why:"This is how a test question tells ethene (monomer) apart from polyethene (polymer)."},
{id:"chem-010",s:"chem",ch:"Alkenes",q:"Catalytic hydrogenation: reagent and catalyst?",
 a:"<b>H₂(g)</b> with a <b>Pt, Ni or Pd</b> catalyst<br>Alkene → alkane",
 marks:["H₂","Pt / Ni / Pd catalyst"],
 miss:["Writing ZnCl₂ or Al₂O₃ as the catalyst"],
 why:"One H atom adds to each carbon of the C=C, so the degree of unsaturation decreases."},
{id:"chem-011",s:"chem",ch:"Alkenes",q:"Hydrohalogenation of an alkene: HX gas or HX(aq)?",
 a:"<b>HX gas</b> (HF, HBr, HCl, HI), room conditions<br>Not HCl(aq)",
 marks:["HX(g)"],
 miss:["Writing HCl(aq): conc. HCl(aq) is for alcohols"],
 why:"All hydrogen halides are gases at room temperature and pressure."},
{id:"chem-012",s:"chem",ch:"Alkenes",q:"State Markovnikov's rule.",
 a:"When HX adds to an alkene, the <b>H atom</b> goes to the C=C carbon that <b>already has more H atoms</b>",
 marks:["H adds to the carbon that already has more H atoms"],
 miss:["Saying the halogen goes to the carbon with more H atoms"],
 why:"The rule picks out the major product when the alkene is not symmetrical."},
{id:"chem-013",s:"chem",ch:"Alkenes",q:"Propene + HBr: major product?",
 a:"<b>2-bromopropane</b> (major)<br>1-bromopropane (minor)",
 marks:["2-bromopropane as the major product"],
 miss:["Not labelling which is major and which is minor"],
 why:"In CH₃–CH=CH₂, the end carbon has 2 H and the middle one has 1 H. H goes to the end carbon, so Br goes to the middle."},
{id:"chem-014",s:"chem",ch:"Haloalkanes",q:"Haloalkane → alcohol: reagent and condition?",
 a:"<b>NaOH(aq)</b>, <b>heat under reflux</b><br>Type: substitution",
 marks:["NaOH(aq)","Heat under reflux"],
 miss:["Writing NaOH without (aq)"],
 why:"OH⁻ replaces the halogen atom. At first a two-layer mixture forms, because the haloalkane does not mix with water."},
{id:"chem-015",s:"chem",ch:"Haloalkanes",q:"Why heat under reflux?",
 a:"Reactants and products are <b>volatile</b>. The reflux condenser turns the vapour back into liquid, <b>preventing loss</b>",
 marks:["Volatile reactants / products","Prevents their loss"],miss:[],
 why:"Heating speeds up a slow reaction; reflux lets you heat for a long time without boiling everything away."},
{id:"chem-016",s:"chem",ch:"Alcohols",q:"Primary alcohol → chloroalkane: reagent and conditions?",
 a:"<b>Conc. HCl</b> with <b>ZnCl₂</b> as catalyst, <b>heat under reflux</b>",
 marks:["Conc. HCl","ZnCl₂ (catalyst)","Heat under reflux"],
 miss:["Leaving out \"conc.\"","Leaving out ZnCl₂"],
 why:"HCl reacts slowly with primary alcohols, so ZnCl₂ is needed to speed it up."},
{id:"chem-017",s:"chem",ch:"Alcohols",q:"Tertiary alcohol + HCl: is ZnCl₂ needed?",
 a:"<b>No.</b> Conc. HCl reacts quickly at <b>room temperature</b>",
 marks:["No ZnCl₂","Room temperature"],
 miss:["Mixing it up with oxidation: tertiary alcohols resist oxidation but react fast with HCl"],
 why:"Reactivity with HX: tertiary > secondary > primary."},
{id:"chem-018",s:"chem",ch:"Alcohols",q:"Alcohol + hydrogen halide: order of reactivity?",
 a:"Alcohols: <b>tertiary > secondary > primary</b><br>Hydrogen halides: <b>HI > HBr > HCl</b>",
 marks:["tertiary > secondary > primary","HI > HBr > HCl"],miss:[],
 why:"This is why only HCl with primary or secondary alcohols needs ZnCl₂."},
{id:"chem-019",s:"chem",ch:"Alcohols",q:"Primary alcohol + HBr: is ZnCl₂ needed?",
 a:"<b>No.</b> HBr is reactive enough.<br>HBr is often made in the flask from <b>NaBr + conc. H₂SO₄</b>; heat under reflux",
 marks:["No catalyst needed","Heat under reflux"],
 miss:["Adding ZnCl₂ out of habit: it only goes with HCl"],why:""},
{id:"chem-020",s:"chem",ch:"Alcohols",q:"Alcohol + PCl₃: equation and condition?",
 a:"<span class=\"f\">3ROH + PCl₃ → 3RCl + H₃PO₃</span><br>No catalyst; heat under reflux",
 marks:["Mole ratio 3 : 1","H₃PO₃ (phosphorous acid) formed"],
 miss:["Writing H₃PO₄","Using a 1 : 1 ratio"],
 why:"One PCl₃ has three P–Cl bonds, so it converts three alcohol molecules. PBr₃ works the same way."},
{id:"chem-021",s:"chem",ch:"Alcohols",q:"How is the haloalkane separated from the reaction mixture?",
 a:"A <b>two-layer mixture</b> forms. Separate the layers with a <b>separating funnel</b> (not distillation)",
 marks:["Separating funnel"],
 miss:["Writing distillation"],
 why:"The haloalkane does not mix with the aqueous layer, so the layers can be run off one by one."},
{id:"chem-022",s:"chem",ch:"Alcohols",q:"Dehydration of an alcohol: reagent and condition?",
 a:"<b>Conc. H₂SO₄</b>, heat (about 170 °C for ethanol)<br>or pass alcohol vapour over <b>heated Al₂O₃</b><br>Product: alkene + H₂O",
 marks:["Conc. H₂SO₄ and heat, or heated Al₂O₃","Alkene formed"],
 miss:["Writing dilute H₂SO₄","Writing HCl instead of H₂SO₄"],
 why:"An H and an OH are removed from neighbouring carbon atoms as H₂O, forming a C=C."},
{id:"chem-023",s:"chem",ch:"Alcohols",q:"Dehydration: role of conc. H₂SO₄ and of Al₂O₃?",
 a:"Conc. H₂SO₄: <b>dehydrating agent</b><br>Al₂O₃: <b>catalyst</b>",
 marks:["Conc. H₂SO₄ is a dehydrating agent","Al₂O₃ is a catalyst"],
 miss:["Calling Al₂O₃ a dehydrating agent"],
 why:"Conc. H₂SO₄ takes up the water itself. Al₂O₃ only speeds the reaction up and is not used up."},
{id:"chem-024",s:"chem",ch:"Alcohols",q:"Al₂O₃ set-up: which part is heated strongly, and which only occasionally?",
 a:"Al₂O₃: heated <b>strongly</b> all the time<br>Ceramic wool soaked with alcohol: heated <b>occasionally</b>, to vaporize the alcohol",
 marks:["Al₂O₃ heated strongly","Alcohol heated gently / occasionally"],miss:[],
 why:"The catalyst must stay hot; the alcohol only needs to turn into vapour and pass over it."},
{id:"chem-025",s:"chem",ch:"Alcohols",q:"End of the Al₂O₃ experiment: how do you prevent suck-back?",
 a:"<b>Remove the delivery tube from the water first</b>, then stop heating",
 marks:["Remove delivery tube before stopping heating"],
 miss:["Stopping heating first"],
 why:"If heating stops first, the gas inside cools and contracts, and cold water is sucked back into the hot tube, which may crack."},
{id:"chem-026",s:"chem",ch:"General",q:"Define addition reaction.",
 a:"Two or more molecules react to give a <b>single molecule only</b>",
 marks:["Single molecule","Only (no other product)"],
 miss:["Writing \"simple molecule\" instead of \"single molecule\""],why:""},
{id:"chem-027",s:"chem",ch:"General",q:"Hydrogenation vs addition polymerization: what is the difference?",
 a:"Hydrogenation: C=C opens and joins to <b>H atoms</b> → alkane<br>Polymerization: C=C opens and joins to <b>other monomers</b> → polymer",
 marks:[],miss:[],
 why:"Both open the C=C. The difference is what joins on to the carbons."}
];

window.PD_MC = [
{id:"chem-m01",s:"chem",ch:"Alkenes",q:"Which reagent is used for hydrohalogenation of an alkene?",o:["HCl(g)","HCl(aq)","Conc. HCl + ZnCl₂","NaCl(aq)"],why:"Hydrogen halides are added as gases. Conc. HCl(aq) is for alcohols."},
{id:"chem-m02",s:"chem",ch:"Alcohols",q:"Which catalyst is used with conc. HCl to turn a primary alcohol into a chloroalkane?",o:["ZnCl₂","Ni","Al₂O₃","UV light"],why:"ZnCl₂ goes with HCl, for primary and secondary alcohols."},
{id:"chem-m03",s:"chem",ch:"Alcohols",q:"Which type of alcohol reacts quickly with conc. HCl at room temperature?",o:["Tertiary","Secondary","Primary","None of them"],why:"Reactivity with HX: tertiary > secondary > primary."},
{id:"chem-m04",s:"chem",ch:"Alkenes",q:"The product of addition polymerization is:",o:["Saturated, with the same number of H atoms","Unsaturated, still with C=C","Saturated, with 2 extra H per monomer","Unsaturated, with H₂O lost"],why:"The C=C opens and joins to other monomers. No atoms are added."},
{id:"chem-m05",s:"chem",ch:"Alkenes",q:"Major product of propene + HBr?",o:["2-bromopropane","1-bromopropane","1,2-dibromopropane","Propan-2-ol"],why:"Markovnikov's rule: H goes to the carbon that already has more H atoms."},
{id:"chem-m06",s:"chem",ch:"Alcohols",q:"Role of Al₂O₃ in the dehydration of an alcohol?",o:["Catalyst","Dehydrating agent","Oxidizing agent","Reducing agent"],why:"Conc. H₂SO₄ is the dehydrating agent; Al₂O₃ is a catalyst."},
{id:"chem-m07",s:"chem",ch:"Alcohols",q:"3ROH + PCl₃ → 3RCl + ?",o:["H₃PO₃","H₃PO₄","HCl","POCl₃"],why:"PCl₃ gives phosphorous acid, H₃PO₃."},
{id:"chem-m08",s:"chem",ch:"Haloalkanes",q:"Reagent to turn a haloalkane into an alcohol?",o:["NaOH(aq)","Conc. H₂SO₄","Acidified KMnO₄","H₂ with Ni"],why:"NaOH(aq), heat under reflux. OH⁻ replaces the halogen."},
{id:"chem-m09",s:"chem",ch:"Alkenes",q:"Why is I₂ not used to test for unsaturation?",o:["It reacts too slowly","It reacts too fast","It shows no colour change","It is explosive"],why:"I₂ goes from purple to colourless very slowly."},
{id:"chem-m10",s:"chem",ch:"Alkenes",q:"Catalyst for catalytic hydrogenation?",o:["Pt, Ni or Pd","ZnCl₂","Al₂O₃","Conc. H₂SO₄"],why:"H₂ with a Pt, Ni or Pd catalyst."},
{id:"chem-m11",s:"chem",ch:"Alkenes",q:"Product of an alkene + cold, dilute acidified KMnO₄?",o:["A diol","An alkane","A haloalkane","An ester"],why:"An OH group adds to each carbon of the C=C, e.g. propane-1,2-diol."},
{id:"chem-m12",s:"chem",ch:"Alcohols",q:"How is the haloalkane separated from the aqueous layer?",o:["Separating funnel","Distillation","Filtration","Crystallization"],why:"The two liquids do not mix, so a separating funnel is used."},
{id:"chem-m13",s:"chem",ch:"Alcohols",q:"At the end of the Al₂O₃ experiment, what should you do first?",o:["Remove the delivery tube from the water","Stop heating","Add cold water","Take out the Al₂O₃"],why:"This prevents suck-back of cold water into the hot tube."},
{id:"chem-m14",s:"chem",ch:"Alkanes",q:"Condition needed for an alkane to react with Br₂?",o:["UV light","ZnCl₂","High pressure","Darkness at room temperature"],why:"Substitution of alkanes needs UV light (or heat)."},
{id:"chem-m15",s:"chem",ch:"Alcohols",q:"Primary alcohol + HBr: is ZnCl₂ needed?",o:["No","Yes","Only when heated","Use Al₂O₃ instead"],why:"HBr is reactive enough. ZnCl₂ only goes with HCl."}
];

/* ---------- Biology: Ch12 & Ch13 (from your exam-oriented notes + practice paper) ---------- */
window.PD_CARDS.push(
{id:"bio-001",s:"bio",ch:"Ch12 Asexual vs sexual",q:"Asexual vs sexual reproduction: type of cell division and genetic make-up of offspring?",
 a:"Asexual: <b>mitotic</b> division only → offspring <b>genetically identical</b> to the parent<br>Sexual: <b>meiosis</b> forms gametes, gametes <b>fuse</b> → offspring <b>genetically different</b>",
 marks:["Asexual: mitosis, no fusion of gametes, identical offspring","Sexual: meiosis forms gametes, fusion of gametes, offspring show variation"],
 miss:["Saying self-pollination is asexual: it is sexual, with only one parent (DSE 2025 IA Q16)"],why:"",src:"Your Ch12 notes"},
{id:"bio-002",s:"bio",ch:"Ch12 Asexual vs sexual",q:"Binary fission: formula for the number of bacteria. Try 2 000 bacteria dividing every 20 min, after 2 h.",
 a:"<span class=\"f\">N = N₀ × 2^(time ÷ division time)</span><br>2 h ÷ 20 min = 6 divisions → 2 000 × 2⁶ = <b>128 000</b>",
 marks:["Number doubles at each division"],miss:["Multiplying by 6 instead of 2⁶"],
 why:"Each parent cell splits into 2 genetically identical daughter cells by mitosis, so growth is exponential.",src:"Your Ch12 notes · DSE 2014 IA Q4"},
{id:"bio-003",s:"bio",ch:"Ch12 Vegetative propagation",q:"Name the storage organ: potato, onion, gladiolus / taro, ginger, sweet potato.",
 a:"Potato: <b>stem tuber</b><br>Onion: <b>bulb</b> (food in fleshy scale leaves)<br>Gladiolus / taro: <b>corm</b><br>Ginger: <b>rhizome</b><br>Sweet potato: <b>root tuber</b> (a root, NOT a stem)",
 marks:[],miss:["Calling sweet potato a stem tuber"],why:"",src:"Your Ch12 notes · DSE 2015 IA Q19, 2018 IA Q15"},
{id:"bio-004",s:"bio",ch:"Ch12 Vegetative propagation",q:"Describe how a new plant / new bulb develops from a storage organ. (4)",
 a:"In winter the aerial part dies; storage organ stays <b>dormant</b> underground → when favourable, a <b>bud</b> grows into a shoot using <b>stored food</b> → <b>adventitious roots</b> absorb water and minerals; leaves <b>photosynthesise</b> → food is stored in the <b>new storage organ</b>; the old one shrivels",
 marks:["Aerial part dies; storage organ dormant underground","Bud develops into aerial shoot using stored food","Adventitious roots absorb water and minerals; green leaves photosynthesise","Food transported to and stored in new storage organ; old one shrivels"],
 miss:["Forgetting to name the cell division: mitotic"],why:"Type of cell division involved: mitotic cell division (1 mark).",src:"Your Ch12 notes · CE89 Q4"},
{id:"bio-005",s:"bio",ch:"Ch12 Vegetative propagation",q:"Why do farmers grow potatoes by vegetative propagation?",
 a:"It takes a <b>shorter time</b> to reproduce",marks:["Shorter reproductive cycle"],
 miss:["\"It produces tubers for harvesting\": that is a result, not the reason"],
 why:"Lots of stored food and no external agents needed, so many plants are produced quickly.",src:"DSE 2018 IA Q17"},
{id:"bio-006",s:"bio",ch:"Ch12 Vegetative propagation",q:"Potato famine: why did vegetative propagation make the crop highly vulnerable? (2)",
 a:"Offspring have the <b>same genetic make-up</b> as the parent → if that genotype is <b>susceptible</b> to the pathogen, the <b>whole population</b> is infected / wiped out",
 marks:["Offspring genetically identical to the parent","If susceptible, the whole population is susceptible / wiped out"],miss:[],why:"",src:"DSE 2019 IB Q6(e)"},
{id:"bio-007",s:"bio",ch:"Ch12 Vegetative propagation",q:"Advantages of sexual reproduction (by seeds) for a plant?",
 a:"<b>Genetic variation</b> → higher chance some offspring survive when the environment changes<br>Seeds stay <b>dormant</b> through adverse conditions<br><b>Dispersal</b> → less competition, colonise new areas",
 marks:[],miss:[],why:"Disadvantages: favourable features may not be inherited; longer cycle; needs agents for pollination and dispersal.",src:"Your Ch12 notes · DSE 2020 IA Q21"},
{id:"bio-008",s:"bio",ch:"Ch12 Flower",q:"In which floral structures does meiosis take place?",
 a:"The <b>anther</b> and the <b>ovule</b>",marks:["Anther and ovule"],miss:[],why:"Meiosis forms the pollen grains in the anther and the ovum in the ovule.",src:"DSE 2019 IB Q3(a)"},
{id:"bio-009",s:"bio",ch:"Ch12 Flower",q:"Spot the traps: pollen grains, ovules, seed coat.",
 a:"Pollen grains <b>carry</b> the male gametes (they are not gametes)<br>The ovule <b>contains</b> the ovum<br>The <b>integuments</b> form the seed coat (not the ovary)<br>The ovule forms the <b>seed</b>",
 marks:[],miss:["\"Pollen grains are male gametes\"","\"The ovary forms seed coats\""],why:"",src:"DSE 2012 IA Q24, 2020 IA Q25"},
{id:"bio-010",s:"bio",ch:"Ch12 Pollination",q:"Wind-pollinated flower: features of petals, anthers, pollen and stigma?",
 a:"Petals: <b>small, dull</b>, no scent, no nectary<br>Anthers: <b>hang outside</b>, loosely attached<br>Pollen: <b>numerous, small, light, smooth</b><br>Stigma: <b>long, feathery</b>, hangs outside",
 marks:[],miss:[],why:"Insect-pollinated flowers are the opposite: large coloured scented petals, nectary, enclosed anthers and sticky stigma, fewer larger sticky pollen grains.",src:"Your Ch12 notes · CE08 Q24"},
{id:"bio-011",s:"bio",ch:"Ch12 Pollination",q:"A photo shows a flower with large coloured petals and dark lines; anthers and stigma deep inside. Insect- or wind-pollinated? Support it. (3)",
 a:"<b>Insect-pollinated</b><br>Petals <b>large / conspicuous</b><br>Anthers and stigma <b>enclosed inside the corolla</b> / <b>nectar guides</b> on petals",
 marks:["Insect-pollinated","Large, conspicuous petals","Anthers and stigma enclosed / nectar guides"],
 miss:["Writing scent, sticky pollen or nectar when they cannot be seen in the photo"],why:"Answers must be observable.",src:"DSE 2014 IB Q8(a)"},
{id:"bio-012",s:"bio",ch:"Ch12 Pollination",q:"Why is cross-pollination better than self-pollination in terms of evolution? (2)",
 a:"Greater <b>genetic variation among the offspring</b> → when the environment changes, higher chance some offspring have <b>favourable traits</b> and <b>survive natural selection</b>",
 marks:["Greater genetic variation among the offspring","Higher chance some survive natural selection when environment changes"],
 miss:["Saying self-pollination gives identical offspring","Writing \"variation helps offspring adapt\": the environment selects individuals"],why:"",src:"DSE 2017 IB Q3(c) · HKEAA exam report 2017"},
{id:"bio-013",s:"bio",ch:"Ch12 Pollination",q:"Give features that encourage cross-pollination.",
 a:"Male and female flowers on <b>separate plants</b> (papaya)<br>Stigma and anthers <b>mature at different times</b><br>Stigma and anthers at <b>different positions</b> in two flower types (primrose)<br><b>Self-sterile</b> pollen (apple)",
 marks:[],miss:["Large coloured petals do NOT by themselves encourage cross-pollination"],why:"",src:"DSE 2014 IB Q8(b)"},
{id:"bio-014",s:"bio",ch:"Ch12 Fertilization",q:"Describe the events leading to fertilization after pollination. (4)",
 a:"Pollen grain lands on stigma of <b>same species</b>; sugary solution stimulates it to form a <b>pollen tube</b> → tube <b>secretes enzymes</b> to digest the style and grows to the ovary carrying the <b>male gamete</b> → enters ovule through the <b>micropyle</b>; tip bursts → male gamete <b>fuses with the ovum</b> → zygote",
 marks:["Germination on stigma, pollen tube forms","Tube secretes enzymes, grows down style carrying male gamete","Enters ovule via micropyle, releases male gamete","Male gamete fuses with ovum → zygote"],
 miss:["\"Pollen grains go down the style\": the pollen tube does","Saying pollen grain fuses with ovum"],why:"",src:"DSE 2017 IB Q3(b)"},
{id:"bio-015",s:"bio",ch:"Ch12 Fertilization",q:"Pollen placed in sucrose solution: why? And why might a pod have empty spaces?",
 a:"Sucrose <b>stimulates germination</b> (mimics the sugary solution on the stigma)<br>Empty space: that <b>ovum was not fertilized</b> / zygote failed to develop",
 marks:[],miss:[],why:"Each ovule needs its own male gamete.",src:"Your Ch12 notes · CE01 Q4(c)(ii)"},
{id:"bio-016",s:"bio",ch:"Ch12 Fruit and seed",q:"What does each part become? Ovary, ovary wall, ovule, integuments, zygote.",
 a:"Ovary → <b>fruit</b><br>Ovary wall → <b>fruit wall</b><br>Ovule → <b>seed</b><br>Integuments → <b>seed coat</b><br>Zygote → <b>embryo</b>",
 marks:[],miss:["Choosing the ovule for the fruit wall"],
 why:"Sepals, petals, stamens, stigma and style wither. Apple and pear are false fruits: the fleshy part comes from the receptacle.",src:"DSE 2015 IA Q24, 2016 IA Q31, 2022 IA Q32, 2026 IA Q23"},
{id:"bio-017",s:"bio",ch:"Ch12 Fruit and seed",q:"Compare the genetic make-up of fruit wall X and the embryo in seed Y. (3)",
 a:"<b>Different</b><br>X develops from the <b>ovary wall of the mother plant</b> by <b>mitotic</b> division<br>The embryo develops from a <b>zygote</b> formed by fusion of male and female gametes, with genetic material from <b>both parents</b>",
 marks:["Different","X from mother's ovary wall by mitosis","Embryo from zygote with genetic material from both parents"],miss:[],
 why:"Golden rule: parts made from mother-plant cells by mitosis are the same as the mother. Embryos of seeds in the same fruit are different from each other.",src:"DSE 2018 IA Q16, 2022 IA Q33"},
{id:"bio-018",s:"bio",ch:"Ch12 Fruit and seed",q:"Same or different genetic make-up? Petals of one plant; embryos in one pod; maize grains on one cob.",
 a:"Petals of one plant: <b>same</b><br>Embryos in one pod: <b>different</b><br>Maize grains on one cob: <b>different</b> (they are seeds)",
 marks:[],miss:["Thinking maize grains are identical"],why:"Embryos come from different zygotes, made from gametes formed by meiosis.",src:"DSE 2013 IA Q14 · Quiz 4 MC4"},
{id:"bio-019",s:"bio",ch:"Ch12 Dispersal",q:"State the significance of seed dispersal. (any 2)",
 a:"Reduces <b>overcrowding</b> and competition for light, water and minerals<br>Lets the species <b>colonise new areas</b><br>Offspring <b>escape pests and diseases</b> of the parent",
 marks:["Less overcrowding / competition","Colonise new areas","Escape pests and diseases"],
 miss:["Saying dispersal increases genetic variation"],why:"",src:"Your Ch12 notes · CE91 MC36"},
{id:"bio-020",s:"bio",ch:"Ch12 Dispersal",q:"How does a fleshy fruit (e.g. orange, peach) help animal dispersal? (2)",
 a:"Fruit wall is <b>fleshy, juicy, brightly coloured</b> → attracts animals to eat it<br><b>Hard seed coat</b> resists digestive enzymes → seeds passed out in <b>faeces</b> far away",
 marks:["Fleshy / coloured fruit attracts animals to eat it","Seed coat resists digestion; seeds passed out in faeces far away"],
 miss:["Saying the fruit wall feeds the germinating seed"],why:"",src:"DSE 2016 IA Q32, 2022 IA Q34"},
{id:"bio-021",s:"bio",ch:"Ch12 Dispersal",q:"How does stress-induced flowering increase the chance of survival? (3)",
 a:"Flowering forms <b>fruits and seeds</b><br>They are <b>dispersal units</b> → offspring escape the adverse conditions<br>Seeds stay <b>dormant</b> and germinate when conditions are favourable",
 marks:["Fruits and seeds formed","Dispersed away from adverse conditions","Seeds dormant until favourable"],miss:[],why:"",src:"DSE 2021 IB Q7(a)"},
{id:"bio-022",s:"bio",ch:"Ch12 Artificial pollination",q:"Artificial cross-pollination: steps and reasons.",
 a:"<b>Remove anthers</b> before they mature → prevent self-pollination<br>Brush pollen from the chosen plant onto the stigma<br><b>Cover with a plastic bag</b> → stop unwanted pollen (wind / insects)<br>Label and wait for seeds",
 marks:["Remove anthers: prevent self-pollination","Cover flower: prevent unwanted pollen"],miss:[],why:"",src:"Your Ch12 notes · CE98 Q12"},
{id:"bio-023",s:"bio",ch:"Ch12 Artificial pollination",q:"A plant grown from a cutting has the same flower colour as its parent. Explain. (3)",
 a:"<b>Same colour</b> as the parent<br>Formed by <b>mitotic</b> cell division<br>→ <b>genetically identical</b> to the parent",
 marks:["Same colour","Mitotic cell division","Genetically identical"],miss:[],
 why:"With a cross (red × yellow), meiosis and fusion of gametes from two parents give some offspring the yellow parent's genes.",src:"Your Ch12 notes"},
{id:"bio-024",s:"bio",ch:"Ch13 Male system",q:"Functions of seminal fluid?",
 a:"<b>Medium</b> for sperms to swim in<br><b>Fructose</b> as an energy source<br><b>Mucus</b> for lubrication<br><b>Alkaline</b>: neutralises acidic urine and vaginal secretion",
 marks:[],miss:[],why:"Made by the seminal vesicles, prostate gland and Cowper's glands (exocrine glands).",src:"Your Ch13 notes"},
{id:"bio-025",s:"bio",ch:"Ch13 Male system",q:"Route of sperms from the testis to the ovum?",
 a:"Testis → <b>epididymis</b> → <b>vas deferens</b> → <b>urethra</b> → vagina → cervix → uterus → <b>oviduct</b>",
 marks:[],miss:["Putting the urethra before the vas deferens"],why:"",src:"DSE 2013 IA Q35"},
{id:"bio-026",s:"bio",ch:"Ch13 Male system",q:"Why is the scrotum outside the body? What does the epididymis do?",
 a:"Scrotum: keeps testes <b>2–3 °C below body temperature</b>, optimal for sperm development<br>Epididymis: <b>stores</b> sperms; they <b>mature and gain motility</b>",
 marks:[],miss:[],why:"",src:"Your Ch13 notes"},
{id:"bio-027",s:"bio",ch:"Ch13 Gametes",q:"Significance of the many mitochondria in the sperm's midpiece? (2)",
 a:"Carry out <b>aerobic respiration</b> to release <b>energy</b><br>for the <b>beating of the tail</b> / swimming",
 marks:["Aerobic respiration releases energy","For tail movement / swimming"],miss:[],why:"",src:"DSE 2020 IB Q10(b)"},
{id:"bio-028",s:"bio",ch:"Ch13 Gametes",q:"A man's sperms have no acrosome. Why is he infertile? (2)",
 a:"The acrosome contains <b>enzymes to digest the jelly coat</b> of the ovum<br>Without it, the sperm <b>cannot penetrate</b> the ovum → no fertilisation",
 marks:["Acrosome enzymes digest jelly coat","Cannot penetrate ovum → no fertilisation"],miss:[],why:"",src:"Quiz 3 Q6(b)"},
{id:"bio-029",s:"bio",ch:"Ch13 Gametes",q:"Why does the sperm contribute no mitochondria to the zygote?",
 a:"Only the <b>head (nucleus)</b> enters the ovum; the <b>midpiece</b> with mitochondria is left outside",
 marks:["Only the head enters; midpiece stays outside"],miss:[],
 why:"Three-parent baby: nuclear DNA from the couple, mitochondrial DNA from the donor.",src:"DSE 2018 IB Q9(c)"},
{id:"bio-030",s:"bio",ch:"Ch13 Gametes",q:"Why is the ovum much larger than a sperm? (2)",
 a:"It has a large amount of <b>food reserves</b><br>to <b>nourish the early embryo</b> before implantation",
 marks:["Large food reserves","Nourish early embryo"],miss:["Saying ova have no mitochondria: both gametes have them"],why:"",src:"Your Ch13 notes · CE95 Q10"},
{id:"bio-031",s:"bio",ch:"Ch13 Gametes",q:"Significance of gametes having the haploid chromosome number. (2)",
 a:"Meiosis <b>halves</b> the chromosome number → gametes have <b>23</b><br>Fusion <b>restores the diploid number (46)</b> → chromosome number kept <b>constant</b> between generations",
 marks:["Halved by meiosis","Fusion restores diploid number; constant across generations"],miss:[],why:"",src:"DSE 2020 IB Q10(c)(i)"},
{id:"bio-032",s:"bio",ch:"Ch13 Gametes",q:"Actual size: an ovum is 45 mm in a photo; a 15 mm scale bar = 0.03 mm. Actual diameter in µm?",
 a:"45 ÷ 15 × 0.03 = 0.09 mm = <b>90 µm</b>",
 marks:["Correct working","Correct unit conversion (× 1000)"],miss:["Forgetting to convert mm to µm"],
 why:"Actual size = measured length ÷ measured scale bar × scale value.",src:"Practice paper B6(a)"},
{id:"bio-033",s:"bio",ch:"Ch13 Menstrual cycle",q:"Reading the cycle: when is ovulation, and when is the fertile period?",
 a:"Ovulation ≈ <b>14 days BEFORE the next menstruation</b> (not always day 14)<br>Fertile period ≈ <b>3 days before to 1–2 days after</b> ovulation",
 marks:[],miss:["Always answering day 14"],
 why:"Day 1 = first day of menstruation. A small sudden rise in body temperature means ovulation has just happened.",src:"DSE 2012 IA Q25, 2014 IA Q28"},
{id:"bio-034",s:"bio",ch:"Ch13 Menstrual cycle",q:"Why does the uterine lining stay thick after ovulation? (3)",
 a:"The ruptured follicle becomes the <b>yellow body</b><br>which secretes <b>oestrogen and progesterone</b> into the <b>blood</b> to the uterus<br>They <b>maintain the thickness</b> and blood supply of the lining",
 marks:["Ruptured follicle → yellow body","Secretes oestrogen and progesterone into blood","Maintains thickness of lining"],miss:[],
 why:"Menstruation: the yellow body degenerates, hormone levels drop, the lining breaks down.",src:"Your Ch13 notes · CE93 Q2(v)"},
{id:"bio-035",s:"bio",ch:"Ch13 Menstrual cycle",q:"The lining keeps thickening and does not break down. Explain. (3)",
 a:"<b>Fertilisation</b> and <b>implantation</b> occurred<br>The embryo secretes a hormone (<b>hCG</b>) → yellow body <b>does not degenerate</b><br>It keeps secreting oestrogen and progesterone; later the <b>placenta</b> takes over",
 marks:["Fertilisation and implantation","Embryo hormone keeps yellow body","Hormones maintain lining; later placenta"],miss:[],why:"",src:"Your Ch13 notes · Quiz 3 Q8"},
{id:"bio-036",s:"bio",ch:"Ch13 Fertilisation",q:"Describe the process of fertilisation. (4)",
 a:"Sperms swim to the <b>upper oviduct</b><br><b>Acrosome</b> releases enzymes to digest the <b>jelly coat</b><br>One sperm head enters; jelly coat changes to <b>stop other sperms</b><br>Sperm nucleus <b>fuses</b> with ovum nucleus → <b>zygote</b>",
 marks:["Sperms reach upper oviduct","Acrosome enzymes digest jelly coat","Only one sperm enters; others blocked","Nuclei fuse → zygote"],miss:["Saying fertilisation happens in the uterus"],why:"Fertilisation site: oviduct. Implantation site: uterus.",src:"DSE 2017 IA Q19, 2020 IB Q10(a)"},
{id:"bio-037",s:"bio",ch:"Ch13 Fertilisation",q:"Why are millions of sperms released?",
 a:"Many are <b>trapped by mucus</b>, <b>killed by vaginal acidity</b>, harmed by body temperature, or <b>defective</b> → only a few hundred reach the oviduct",
 marks:[],miss:[],why:"A large number increases the chance of fertilisation.",src:"Your Ch13 notes"},
{id:"bio-038",s:"bio",ch:"Ch13 Pregnancy",q:"Functions of amniotic fluid: before birth and during birth.",
 a:"Before: <b>absorbs shocks</b>; prevents <b>desiccation</b>; keeps a <b>constant environment</b>; lets the foetus <b>move freely</b><br>During birth: <b>lubricant</b> for passage through cervix and vagina",
 marks:["Any two before birth","Lubricant during birth"],miss:["Saying it provides nutrients: that is the placenta"],why:"",src:"DSE 2016 IB Q2(a)"},
{id:"bio-039",s:"bio",ch:"Ch13 Pregnancy",q:"Umbilical vein vs umbilical arteries: which way, and which has more O₂?",
 a:"Vein: <b>placenta → foetus</b>, <b>more O₂ and nutrients</b><br>Arteries: <b>foetus → placenta</b>, more CO₂ and urea",
 marks:[],miss:["Assuming arteries always carry oxygenated blood"],why:"",src:"Your Ch13 notes · CE10 MC33"},
{id:"bio-040",s:"bio",ch:"Ch13 Pregnancy",q:"Adaptive features of the placenta for exchange. (3)",
 a:"Many <b>finger-like villi</b> → large surface area<br>Very <b>thin walls</b> → short diffusion distance<br><b>Rich blood supply</b> → steep concentration gradient",
 marks:["Villi: large surface area","Thin walls: short distance","Rich blood supply: steep gradient"],miss:[],why:"",src:"DSE 2016 IB Q2(b)"},
{id:"bio-041",s:"bio",ch:"Ch13 Pregnancy",q:"Why must foetal blood be kept separate from maternal blood? (2)",
 a:"Maternal <b>blood pressure is higher</b> → would damage delicate foetal vessels<br><b>Blood groups</b> may be incompatible → clumping<br>Keeps out some <b>pathogens / toxins</b>",
 marks:["Higher maternal pressure","Incompatible blood groups"],miss:[],why:"",src:"DSE 2016 IB Q2(c)"},
{id:"bio-042",s:"bio",ch:"Ch13 Pregnancy",q:"How may identical twins arise after fertilisation? (2)",
 a:"The zygote divides by <b>mitosis</b> into an early embryo<br>The embryo <b>splits into two</b>, each developing into an individual with <b>identical genetic make-up</b>",
 marks:["Zygote divides by mitosis","Embryo splits into two, genetically identical"],miss:["Saying two ova are released: that gives fraternal twins"],why:"",src:"DSE 2020 IB Q10(c)(ii)"},
{id:"bio-043",s:"bio",ch:"Ch13 Pregnancy",q:"Why may smoking during pregnancy lead to low birth weight?",
 a:"<b>Carbon monoxide</b> crosses the placenta and <b>binds haemoglobin</b> → <b>less O₂</b> reaches the foetus → less respiration and growth",
 marks:["CO binds haemoglobin","Less oxygen to foetus"],miss:[],why:"Nicotine also crosses the placenta.",src:"Your Ch13 notes"},
{id:"bio-044",s:"bio",ch:"Ch13 Birth control",q:"Birth control: one method for each principle.",
 a:"Prevent ovulation: <b>contraceptive pill</b><br>Prevent sperms meeting ovum: <b>condom, diaphragm, rhythm method, vasectomy / tubal ligation</b><br>Prevent implantation: <b>IUD</b>, morning-after pill",
 marks:[],miss:[],why:"Diaphragm works on the same principle as a condom. Some object to the IUD because they see it as early abortion.",src:"DSE 2012 IA Q27"},
{id:"bio-045",s:"bio",ch:"Ch13 Birth control",q:"Why is the rhythm method unreliable, especially for teenagers? (2)",
 a:"Cycle length is <b>not fixed</b><br>The day of <b>ovulation varies</b> → fertile period <b>cannot be predicted</b> accurately",
 marks:["Cycle length not fixed","Ovulation day varies, fertile period unpredictable"],miss:[],why:"",src:"Your Ch13 notes · CE99 Q14"},
{id:"bio-046",s:"bio",ch:"Ch13 Birth control",q:"After a vasectomy, why do secondary sexual characteristics remain? (3)",
 a:"Only the <b>vas deferens</b> is cut; testes are <b>not damaged</b><br>Testes still produce <b>testosterone</b><br>Hormones travel in the <b>blood</b> to target organs, not through the ducts",
 marks:["Only ducts cut, testes intact","Still produce sex hormones","Hormones carried by blood, not ducts"],miss:["Forgetting the blood point: it is the key mark"],why:"Sperms are still produced; semen just has no sperms.",src:"DSE 2013 IA Q36, 2014 IA Q20"},
{id:"bio-047",s:"bio",ch:"Ch13 Humans vs plants",q:"Match the function: produce male gametes; deliver male gamete; site of fertilisation.",
 a:"Produce male gametes: <b>testis ↔ anther</b><br>Deliver male gamete: <b>penis ↔ pollen tube</b><br>Site of fertilisation: <b>oviduct ↔ ovule</b>",
 marks:[],miss:[],why:"Embryo develops in the uterus ↔ seed.",src:"DSE 2012 IA Q28, 2015 IA Q25, 2021 IA Q22"},
{id:"bio-048",s:"bio",ch:"Ch13 Humans vs plants",q:"How do male gametes avoid desiccation in humans and in flowering plants? (4)",
 a:"Humans: <b>internal fertilisation</b>; sperms in <b>seminal fluid</b><br>Plants: male gametes inside the <b>pollen grain</b> (tough wall), then carried in the <b>pollen tube</b> to the ovule",
 marks:["Internal fertilisation","Seminal fluid medium","Enclosed in pollen grain","Carried in pollen tube"],miss:[],why:"",src:"Quiz 4 Q10(d)"},
{id:"bio-049",s:"bio",ch:"Ch13 Traps",q:"Endocrine or exocrine? Yellow body, testes (hormones), placenta, prostate gland, seminal vesicle.",
 a:"Endocrine (into blood): <b>yellow body, testes, placenta</b><br>Exocrine (through ducts): <b>prostate gland, seminal vesicle</b>",
 marks:[],miss:[],why:"",src:"Quiz 3 MC5"}
);
window.PD_MC.push(
{id:"bio-m01",s:"bio",ch:"Ch12 Fruit and seed",q:"A pea pod: pod wall X, peas Y, dry thread Z at the tip. They developed from:",o:["X ovary wall, Y ovule, Z style","X ovary, Y ovum, Z filament","X ovary wall, Y ovary, Z stamen","X receptacle, Y ovule, Z sepal"],why:"Ovary wall → fruit wall; ovule → seed; the style remains as a thread."},
{id:"bio-m02",s:"bio",ch:"Ch12 Fruit and seed",q:"Which pairs have the same genetic make-up? (1) seed coat and fruit wall of one fruit (2) embryos of two seeds in one pod (3) a leaf and a petal of one plant",o:["(1) and (3) only","(1) and (2) only","(2) and (3) only","(1), (2) and (3)"],why:"Mother-plant tissues are identical; embryos come from different zygotes."},
{id:"bio-m03",s:"bio",ch:"Ch12 Flower",q:"Which statement about pollen is correct?",o:["The pollen tube carries the male gamete to the ovule","Pollen grains are the male gametes","Wind-pollinated pollen is larger and stickier","A pollen grain digests the style directly"],why:"Pollen grains carry, not are, the male gametes."},
{id:"bio-m04",s:"bio",ch:"Ch12 Vegetative propagation",q:"Ginger farmers plant rhizome pieces instead of seeds mainly because this:",o:["Retains the desirable features of the parent","Produces rhizomes for harvesting","Increases genetic variation","Lets daughter plants escape diseases"],why:"No variation, so desirable features are kept."},
{id:"bio-m05",s:"bio",ch:"Ch12 Pollination",q:"I: Self-pollination gives genetically different offspring. II: The gametes are made by meiosis.",o:["Both correct, II explains I","Both correct, II does not explain I","I correct, II incorrect","I incorrect, II correct"],why:"Meiosis makes genetically different gametes, so the offspring differ."},
{id:"bio-m06",s:"bio",ch:"Ch12 Asexual vs sexual",q:"2 000 bacteria divide every 20 min. Number after 2 hours?",o:["128 000","12 000","24 000","64 000"],why:"6 divisions: 2 000 × 2⁶."},
{id:"bio-m07",s:"bio",ch:"Ch12 Pollination",q:"Which encourage cross-pollination? (1) anthers mature before stigma (2) large bright petals (3) male and female flowers on separate plants",o:["(1) and (3) only","(2) only","(2) and (3) only","(1), (2) and (3)"],why:"Petals only attract insects."},
{id:"bio-m08",s:"bio",ch:"Ch12 Dispersal",q:"Which is NOT a significance of seed dispersal?",o:["Increases genetic variation","Reduces competition with the parent","Colonises new areas","Escapes pests of the parent"],why:"Dispersal does not change genes."},
{id:"bio-m09",s:"bio",ch:"Ch13 Male system",q:"Route of sperms after leaving the testis?",o:["Epididymis → vas deferens → urethra","Urethra → vas deferens → epididymis","Vas deferens → epididymis → urethra","Epididymis → urethra → vas deferens"],why:""},
{id:"bio-m10",s:"bio",ch:"Ch13 Menstrual cycle",q:"Menstruation started 3 May; the next on 2 June. Ovulation most likely on:",o:["19 May","9 May","16 May","23 May"],why:"2 June − 14 days."},
{id:"bio-m11",s:"bio",ch:"Ch13 Birth control",q:"After a vasectomy: (1) sterile (2) no sperms produced (3) secondary sexual characteristics remain",o:["(1) and (3) only","(1) and (2) only","(2) and (3) only","(1), (2) and (3)"],why:"Sperms are still produced; hormones travel in blood."},
{id:"bio-m12",s:"bio",ch:"Ch13 Pregnancy",q:"Compared with the umbilical arteries, blood in the umbilical vein has:",o:["More glucose","Less oxygen","More urea","More carbon dioxide"],why:"The vein carries blood from the placenta to the foetus."},
{id:"bio-m13",s:"bio",ch:"Ch13 Birth control",q:"Which method works on the same principle as the diaphragm?",o:["Condom","IUD","Contraceptive pill","Morning-after pill"],why:"Both stop sperms meeting the ovum."},
{id:"bio-m14",s:"bio",ch:"Ch13 Pregnancy",q:"Identical twins: (1) from one zygote (2) always same sex (3) two ova released together",o:["(1) and (2) only","(1) only","(2) and (3) only","(1), (2) and (3)"],why:"(3) describes fraternal twins."},
{id:"bio-m15",s:"bio",ch:"Ch13 Pregnancy",q:"Which is NOT a function of amniotic fluid?",o:["Providing nutrients","Protecting from mechanical shock","Preventing desiccation","Lubricating the birth canal"],why:"Nutrients come through the placenta."},
{id:"bio-m16",s:"bio",ch:"Ch13 Humans vs plants",q:"Which human structure has a function like the pollen tube?",o:["Penis","Oviduct","Epididymis","Cervix"],why:"Both deliver the male gamete to the female part."},
{id:"bio-m17",s:"bio",ch:"Ch13 Traps",q:"Which secrete hormones into the blood? (1) yellow body (2) seminal vesicle (3) placenta",o:["(1) and (3) only","(1) and (2) only","(2) and (3) only","(1), (2) and (3)"],why:"The seminal vesicle is an exocrine gland."}
);

/* ---------- English: vocabulary from your writing notes ---------- */
window.PD_CARDS.push(
{id:"eng-001",s:"eng",ch:"Plastic surgery",q:"Give 3 other ways to say \"undergo plastic (cosmetic) surgery\".",
 a:"<b>get a head-to-toe makeover</b><br><b>go under the knife</b><br><b>get a nip and tuck</b>",marks:[],miss:[],
 why:"Using a different phrase each time avoids repeating \"plastic surgery\" in your essay.",src:"Your English notes"},
{id:"eng-002",s:"eng",ch:"Plastic surgery",q:"Upgrade this: \"What was <u>previously</u> considered the <u>best example</u> of beauty may now be seen as average.\"",
 a:"previously → <b>once / formerly</b><br>best example → <b>epitome / embodiment</b> (v. embody)",marks:[],miss:[],
 why:"Over the years, beauty standards have changed dramatically. What was once considered the epitome of beauty may now be seen as average or undesirable.",src:"Your English notes"},
{id:"eng-003",s:"eng",ch:"Plastic surgery",q:"Synonyms for \"appearance\"? Why is \"outlook\" wrong?",
 a:"<b>external beauty</b>, <b>outward appearance</b><br>✗ <b>outlook</b> = attitude to life (人生觀)",marks:[],miss:["Using \"outlook\" to mean looks"],
 why:"e.g. He has a negative outlook on life. But one thing that has <b>stood the test of time</b> is people's obsession with their appearance.",src:"Your English notes"},
{id:"eng-004",s:"eng",ch:"Plastic surgery",q:"\"Plastic surgery is no longer the <u>right</u> of celebrities.\" Two stronger words for \"right\"?",
 a:"<b>privilege</b>, <b>prerogative</b>",marks:[],miss:[],
 why:"Plastic surgery has gained popularity: it is no longer the prerogative of celebrities, as people from <b>all walks of life</b>, regardless of age, have jumped on the bandwagon.",src:"Your English notes"},
{id:"eng-005",s:"eng",ch:"Plastic surgery",q:"Media and beauty: fill in. \"The media ___ (延續) unattainable beauty standards by ___ celebrities with superb ___ (body shape).\"",
 a:"<b>perpetuates</b> · <b>mythologizing / glorifying</b> · <b>physiques</b>",marks:[],miss:[],
 why:"In today's society, the way you look is everything.",src:"Your English notes"},
{id:"eng-006",s:"eng",ch:"Plastic surgery",q:"Cosmetic surgery may give \"___ confidence and ___ (認可)\", but it can cause \"___ damage\".",
 a:"<b>newfound</b> confidence and <b>validation</b><br><b>irreparable = irreversible</b> damage",marks:[],miss:[],
 why:"Even though cosmetic surgery may give patients newfound confidence and validation, it can also cause irreparable damage to their physical and emotional well-being.",src:"Your English notes"},
{id:"eng-007",s:"eng",ch:"Plastic surgery",q:"\"Many people may not fully understand the seriousness of surgery.\" Upgrade it.",
 a:"<b>fully grasp the gravity of</b> surgical procedures",marks:[],miss:[],
 why:"...before throwing themselves into the process.",src:"Your English notes"},
{id:"eng-008",s:"eng",ch:"Plastic surgery",q:"\"Plastic surgery can result in <u>a wide range of</u> complications.\" Upgrade it and add a range.",
 a:"<b>a full spectrum of</b> complications (併發症), <b>ranging from</b> minor scars <b>to</b> life-threatening infections",marks:[],miss:[],
 why:"Many things <b>can go awry</b> (出錯) even at the hands of a <b>veteran</b> (= experienced) surgeon.",src:"Your English notes"},
{id:"eng-009",s:"eng",ch:"Plastic surgery",q:"Words for surgical risks: 毀容, 割傷 (v), 癱瘓?",
 a:"<b>disfigurement</b> · <b>nicks or cuts</b> nerves · <b>paralysis</b>",marks:[],miss:[],
 why:"Swelling, disfigurement and implant rejection are just some of the risks patients may have to assume on the operating table.",src:"Your English notes"},
{id:"eng-010",s:"eng",ch:"Plastic surgery",q:"Talking about cost: very expensive (adj, 2 words); to pay a lot (phrasal verb).",
 a:"<b>hefty</b> price · <b>prohibitive</b> follow-up costs<br><b>shell out</b> tens of thousands of dollars",marks:[],miss:[],
 why:"Making alterations to one's facial features comes at a hefty price.",src:"Your English notes"},
{id:"eng-011",s:"eng",ch:"Plastic surgery",q:"一陣陣的抑鬱; 懷恨在心; 絕不 — in English?",
 a:"<b>bouts of depression</b> · <b>hold a grudge against</b> · <b>by no means</b>",marks:[],miss:[],
 why:"After all, <b>beauty is only skin deep</b>: it is by no means a reliable measure of a person's ability, kindness and success.",src:"Your English notes"},
{id:"eng-012",s:"eng",ch:"Plastic surgery",q:"Synonyms for \"fully understand\" (5).",
 a:"<b>acquaint themselves with</b><br><b>be well-informed about</b><br><b>be acquainted with</b><br><b>be familiar with</b>",marks:[],miss:[],
 why:"Interested parties should always <b>verify the credentials</b> of their <b>prospective</b> doctors and fully understand the surgical risks before going under the knife.",src:"Your English notes"},
{id:"eng-013",s:"eng",ch:"Scams",q:"\"Become a victim of phone scams.\" Give 4 other ways.",
 a:"<b>fall victim to</b> · <b>fall prey to</b> · <b>succumb to</b> · <b>fall for</b><br>phone scams → <b>phone fraud / deception / fraudulent calls</b>",marks:[],miss:[],
 why:"被騙: be taken in by / be duped by / be deceived by. 遭受: be subjected to.",src:"Your English notes"},
{id:"eng-014",s:"eng",ch:"Online behaviour",q:"Stronger words for \"offensive\" remarks; 破口大罵?",
 a:"<b>insulting / hurtful / abusive / derogatory / disparaging / scathing</b><br><b>hurl insults at</b> sb<br>insult = <b>disparage / denigrate / demean</b>",marks:[],miss:[],
 why:"Netizens who make offensive remarks about others online often underestimate the lasting damage they inflict.",src:"Your English notes"},
{id:"eng-015",s:"eng",ch:"Adverbs",q:"Synonyms: bizarrely (奇怪地); bafflingly; ironically; absurdly (荒唐地).",
 a:"bizarrely = <b>strangely, weirdly, oddly, peculiarly, eccentrically</b><br>bafflingly = <b>puzzlingly</b><br>ironically = <b>paradoxically</b>",marks:[],miss:[],why:"",src:"Your English notes"},
{id:"eng-016",s:"eng",ch:"Sex education",q:"\"Time to <u>change</u> sex education in <u>HK</u>.\" Upgrade both words.",
 a:"change → <b>modernize / reform / overhaul</b><br>HK → <b>the city / the territory</b>",marks:[],miss:[],
 why:"Use \"the city\" or \"the territory\" so you don't repeat Hong Kong.",src:"Your English notes"},
{id:"eng-017",s:"eng",ch:"Sex education",q:"Two ways to start: \"When it comes to the word 'sex'...\"",
 a:"<b>At the mention of</b> / <b>At the thought of</b> the word 'sex', many youngsters <b>cringe in sheer embarrassment</b>",marks:[],miss:[],
 why:"Perhaps because sex is <b>a taboo</b> (n) / a taboo subject / taboo (adj).",src:"Your English notes"},
{id:"eng-018",s:"eng",ch:"Sex education",q:"過時的; 忽略 (2 ways); 冷淡的態度.",
 a:"<b>antiquated</b> · <b>glossed over / ignored / disregarded</b> · <b>lukewarm / indifferent approach</b>",marks:[],miss:[],
 why:"The city's sex education remains antiquated and is often glossed over in schools.",src:"Your English notes"},
{id:"eng-019",s:"eng",ch:"Sex education",q:"Strong ways to say \"bad results for teenagers\".",
 a:"<b>have dire / adverse consequences for</b><br><b>take a heavy toll on</b>",marks:[],miss:[],
 why:"Not teaching teenagers about sex can have dire consequences for them.",src:"Your English notes"},
{id:"eng-020",s:"eng",ch:"Sex education",q:"Ignorance could \"leave teenagers ___ to\" danger. Give 3 words.",
 a:"<b>vulnerable to</b> · <b>susceptible to</b> · <b>prone to</b><br>(n) <b>vulnerability / susceptibility</b>",marks:[],miss:[],
 why:"Ignorance about sex could leave teenagers vulnerable to sexually transmitted diseases.",src:"Your English notes"},
{id:"eng-021",s:"eng",ch:"Sex education",q:"\"We should not avoid the issue.\" Give 4 verbs for \"avoid\".",
 a:"<b>gloss over · sidestep · shirk · dodge / bypass</b>",marks:[],miss:[],
 why:"All these should serve as a <b>grim reminder</b> of why we should not gloss over sex education.",src:"Your English notes"},
{id:"eng-022",s:"eng",ch:"Sex education",q:"A belief held for a long time: 3 adjectives + \"misconception\".",
 a:"<b>deep-rooted / deep-seated / long-standing misconception</b> (= mistaken notion)",marks:[],miss:[],
 why:"The deep-rooted misconception that sex education is only about sexual intercourse is another problem.",src:"Your English notes"},
{id:"eng-023",s:"eng",ch:"Sex education",q:"\"...are openly and completely discussed.\" 4 stronger adverbs for \"completely\".",
 a:"<b>comprehensively · thoroughly · exhaustively · meticulously</b> (徹底地)",marks:[],miss:[],
 why:"...where reproductive health, sexual orientation and body image are openly and comprehensively discussed.",src:"Your English notes"},
{id:"eng-024",s:"eng",ch:"Sex education",q:"Fix the grammar: \"It is time we modernize sex education.\"",
 a:"It is time (that) we <b>modernized</b> sex education",marks:["It is time + S + past tense"],miss:["Using the present tense after \"It is time\""],
 why:"Concession openers: <b>True / Granted / Undoubtedly</b>, sex is an uncomfortable subject, but it is one that can potentially save lives.",src:"Your English notes"},
{id:"eng-025",s:"eng",ch:"Sex education",q:"\"Seriously affect\" — 3 other adverbs. And a phrase for 更糟的是.",
 a:"<b>severely / badly / adversely</b> affect<br><b>To make matters worse</b>, ...",marks:[],miss:[],
 why:"To make matters worse, most teachers have adopted an indifferent approach to education about sex.",src:"Your English notes"},
{id:"eng-026",s:"eng",ch:"Sex education",q:"撥款; 受困擾; 戒除; 人手不足; 適時的 — in English?",
 a:"<b>allocate funds</b> · <b>is plagued by</b> · <b>abstain from</b> · <b>understaffed</b> · <b>timely</b>",marks:[],miss:[],
 why:"Hong Kong's sex education is plagued by the lack of standardized teaching guidelines for teachers.",src:"Your English notes"},
{id:"eng-027",s:"eng",ch:"Sex education",q:"\"This trend <u>shows</u> the weaknesses of sex education.\" Upgrade it. Also: deprive sb of sth = ?",
 a:"This trend <b>speaks to the inadequacies of</b> the city's sex education<br>deprive sb of sth = <b>deny sb sth</b>",marks:[],miss:[],why:"",src:"Your English notes"},
{id:"eng-028",s:"eng",ch:"Teenage stress",q:"一連串的 (2 ways); 蒙上陰影; strongly criticise (4 ways).",
 a:"<b>a rash of / the unrelenting tide of</b><br><b>cast a shadow over</b><br><b>slam / slate / lash out at / take aim at</b>",marks:[],miss:[],
 why:"A rash of student tragedies cast a shadow over Hong Kong and prompted many to slam the city's education system.",src:"Your English notes"},
{id:"eng-029",s:"eng",ch:"Teenage stress",q:"Describe a harsh \"spoon-feeding\" education system: 4 adjectives.",
 a:"<b>oppressive · suffocating · pressure-cooker · high-stakes</b>",marks:[],miss:[],why:"",src:"Your English notes"},
{id:"eng-030",s:"eng",ch:"Teenage stress",q:"\"Could not handle the pressure\" — 3 phrases. And 令人震驚地?",
 a:"<b>yielded to / succumbed to / buckled under</b> pressure<br><b>Staggeringly</b>, ...",marks:[],miss:[],
 why:"Succumb to can also mean die of, e.g. succumbed to cancer.",src:"Your English notes"},
{id:"eng-031",s:"eng",ch:"Teenage stress",q:"\"The rate has not fallen.\" Upgrade it. Then 4 adjectives for a worrying trend.",
 a:"has <b>shown no signs of waning</b><br>a <b>worrying / distressing / disconcerting / unsettling</b> trend",marks:[],miss:[],
 why:"Such a disconcerting trend <b>bears witness to</b> the academic stress and mental <b>anguish / distress / trauma</b> teenagers experience these days.",src:"Your English notes"},
{id:"eng-032",s:"eng",ch:"Teenage stress",q:"惡化 (2 verbs); 遏止; 難怪; 擱置問題.",
 a:"<b>exacerbating / aggravating</b><br><b>stemming the tide of</b><br><b>It is little wonder that</b> ...<br><b>brush the issue aside / put it on the back burner</b>",marks:[],miss:[],
 why:"With 20 schools sharing only one clinical psychologist, it is little wonder that such tragedies persist.",src:"Your English notes"},
{id:"eng-033",s:"eng",ch:"Teenage stress",q:"Feelings: 焦慮, 絕望, 無力感; 現狀; 消散.",
 a:"<b>angst · despair · resignation</b> · <b>status quo</b> · <b>dissipate</b>",marks:[],miss:[],
 why:"...the angst, despair and resignation we feel towards the status quo may never dissipate.",src:"Your English notes"},
{id:"eng-034",s:"eng",ch:"Essay phrases",q:"\"The debate over ... never ___ down.\" Fill in and give other ways.",
 a:"never <b>dies down</b> / <b>subsides</b> / <b>abates</b><br>= <b>shows no signs of dying down</b><br>= <b>rages on / rumbles on</b>",marks:[],miss:[],
 why:"debate = controversy / argument / dispute / row / wrangle (over / about). e.g. The debate over whether homework does more harm than good never dies down.",src:"Your English notes · 2020 DSE P2 Q6 sample"},
{id:"eng-035",s:"eng",ch:"Essay phrases",q:"\"be destined to fail\": synonyms, and which ones are negative?",
 a:"<b>is bound to / is fated to</b> (注定)<br><b>is doomed to</b> (−ve only)<br><b>will invariably fail</b>; <b>looks set to / is set to</b> (很大機會)",marks:[],miss:[],
 why:"Positive: are destined for rewarding careers. Without the support of parents, any education reform is destined to fail.",src:"Your English notes"},
{id:"eng-036",s:"eng",ch:"Essay phrases",q:"\"be injurious to\": give 5 synonyms.",
 a:"<b>harmful / detrimental / damaging / deleterious / hazardous / inimical</b> to<br>does <b>irreparable / irreversible / untold</b> harm to",marks:[],miss:[],
 why:"A <b>sedentary lifestyle</b> (= inactive, desk-bound, couch-potato) is injurious to young people's health.",src:"Your English notes"},
{id:"eng-037",s:"eng",ch:"Essay phrases",q:"\"a prerequisite for\": give other ways.",
 a:"<b>a precondition for</b> · <b>a key to</b> · <b>a recipe for</b><br><b>a springboard / stepping stone / gateway / passport / ladder / avenue to</b>",marks:[],miss:[],
 why:"Self-discipline is a prerequisite for academic success.",src:"Your English notes"},
{id:"eng-038",s:"eng",ch:"Essay phrases",q:"\"be alerted to\": give other ways.",
 a:"<b>be awakened to · be made aware of · be warned of / about · be informed of · be cognisant of · be wary of · awake to</b>",marks:[],miss:[],
 why:"Teenagers must be alerted to the dangers lurking on social media, from online scams to deadly viral challenges.",src:"Your English notes"},
{id:"eng-039",s:"eng",ch:"Essay phrases",q:"\"not to mention\" vs \"let alone\": what follows each?",
 a:"<b>not to mention / to say nothing of / not to speak of</b> + noun / v-ing<br><b>let alone / much less / still less</b> + same form as before (parallel)",marks:[],miss:[],
 why:"Many married couples cannot afford a home, not to mention raising a child. → ...cannot afford a home, let alone raise a child.",src:"Your English notes"},
{id:"eng-040",s:"eng",ch:"Essay phrases",q:"Food labels essay: 普遍的看法; 說易行難; 不加思考; 顯而易見.",
 a:"<b>a widely held belief</b> · <b>is always easier said than done</b> · <b>give little thought to</b> · <b>plain to see</b>",marks:[],miss:[],
 why:"It is a widely held belief that health is wealth. Yet the debate over whether food warning labels can help never dies down.",src:"Your English notes · 2020 DSE P2 Q6 sample"}
);
window.PD_MC.push(
{id:"eng-m01",s:"eng",ch:"Teenage stress",q:"Which word means \"make a problem worse\"?",o:["Exacerbate","Alleviate","Abate","Dissipate"],why:"Aggravate also works. Alleviate means make better."},
{id:"eng-m02",s:"eng",ch:"Essay phrases",q:"Many teenagers lead a ___ lifestyle.",o:["sedentary","sedimentary","sedative","stationery"],why:"Sedentary = sitting a lot (久坐)."},
{id:"eng-m03",s:"eng",ch:"Sex education",q:"It is time we ___ sex education in Hong Kong.",o:["modernized","modernize","modernizing","will modernize"],why:"It is time + subject + past tense."},
{id:"eng-m04",s:"eng",ch:"Online behaviour",q:"Which is NOT a synonym of \"offensive\"?",o:["Complimentary","Derogatory","Disparaging","Scathing"],why:"Complimentary means praising."},
{id:"eng-m05",s:"eng",ch:"Essay phrases",q:"Many couples cannot afford a home, let alone ___ a child.",o:["raise","raising","to raise","raised"],why:"Let alone keeps the same form as before: afford → raise."},
{id:"eng-m06",s:"eng",ch:"Scams",q:"Elderly people often fall ___ to phone scams.",o:["prey","pray","pry","play"],why:"Fall prey to = fall victim to."},
{id:"eng-m07",s:"eng",ch:"Essay phrases",q:"Which phrase is used ONLY for negative outcomes?",o:["is doomed to","is destined for","is set to","is bound to"],why:"Doomed to always suggests a bad result."},
{id:"eng-m08",s:"eng",ch:"Plastic surgery",q:"\"Outlook\" means:",o:["Attitude to life","Physical appearance","External beauty","Facial features"],why:"He has a negative outlook on life."}
);

/* ---------- 中文：作文卷（好句、論據、技法）＋ 12 篇範文文言字詞 ---------- */
window.PD_CARDS.push(
{id:"chi-001",s:"chi",ch:"作文·古語",q:"寫「交友、互相切磋」，可以引用哪句古語？",
 a:"「<b>獨學而無友，則孤陋而寡聞</b>。」<br>——《禮記‧學記》",marks:[],miss:[],
 why:"語譯：學習時缺乏朋友互相切磋，就會知識狹隘、見識淺薄。可用於論「朋友的價值」「閉門造車的局限」。",src:"你本書卷四語錄 2"},
{id:"chi-002",s:"chi",ch:"作文·古語",q:"寫「環境對人的影響」，可以引用哪句古語？",
 a:"「<b>近朱者赤，近墨者黑</b>；聲和則響清，形正則影直。」<br>——傅玄《太子少傅箴》",marks:[],miss:[],
 why:"語譯：靠近朱砂會染紅，靠近墨會染黑；聲音和諧回響就清亮，形體端正影子就筆直。指環境對人影響很大。",src:"你本書卷四語錄 3"},
{id:"chi-003",s:"chi",ch:"作文·古語",q:"寫「急功近利、欲速則不達」，可以引用哪句？",
 a:"「無欲速，無見小利。<b>欲速，則不達；見小利，則大事不成</b>。」<br>——《論語‧子路》",marks:[],miss:[],
 why:"語譯：不要急於求成，不要貪圖小利。求快反而達不到目標；貪小利就做不成大事。",src:"你本書卷四語錄 7"},
{id:"chi-004",s:"chi",ch:"作文·古語",q:"寫「淡泊、寧靜、修身」，可以引用哪句？",
 a:"「夫君子之行，靜以修身，儉以養德，<b>非澹泊無以明志，非寧靜無以致遠</b>。」<br>——諸葛亮《誡子書》",marks:[],miss:[],
 why:"語譯：君子以靜思反省修養自己，以儉樸培養品德。不清心寡欲就不能明確志向，不安定清靜就不能實現遠大理想。",src:"你本書卷四語錄 4"},
{id:"chi-005",s:"chi",ch:"作文·古語",q:"寫「學習要持之以恆」，可以引用哪句？",
 a:"「<b>學如逆水行舟，不進則退</b>。」",marks:[],miss:["出處說法不一（你本書標陳獨秀），考場可寫「古人云」較穩陣"],
 why:"語譯：學習像逆流行船，不努力向前就會後退。",src:"你本書卷四語錄 8"},
{id:"chi-006",s:"chi",ch:"作文·古語",q:"寫「貪婪、不知足」，可以引用哪句？",
 a:"「<b>人心不足蛇吞象</b>。」<br>——《冤家債主‧楔子》（元）",marks:[],miss:[],why:"語譯：人心貪婪不知足，就像蛇妄想吞下大象。",src:"你本書卷四語錄 9"},
{id:"chi-007",s:"chi",ch:"作文·古語",q:"寫「旁觀與當局、需要他人意見」，可以引用哪句？",
 a:"「<b>當局者迷，旁觀者清</b>。」<br>——《舊唐書‧元行沖傳》",marks:[],miss:[],why:"語譯：當事人往往看不清，旁觀者反而看得清楚。可配合「聆聽別人意見」的立意。",src:"你本書卷四語錄 5"},
{id:"chi-008",s:"chi",ch:"作文·古語",q:"寫「賞罰公正、一視同仁」，可以引用哪句？",
 a:"「宮中府中，俱為一體，<b>陟罰臧否，不宜異同</b>。」<br>——諸葛亮《出師表》",marks:[],miss:[],why:"語譯：宮中和府中的官員是一個整體，提拔、處分、褒揚、批評，不應有不同標準。",src:"你本書卷四語錄 1"},
{id:"chi-009",s:"chi",ch:"作文·古語",q:"寫「知己、友情的閒適」，可以引用哪句？",
 a:"「<b>高山流水琴三弄，明月清風酒一樽</b>。」<br>——牟融《寫意二首》",marks:[],miss:[],why:"語譯：趁着明月清風，與知己好友撫琴飲酒。",src:"你本書卷四語錄 6"},
{id:"chi-010",s:"chi",ch:"作文·句式",q:"「否定＋肯定」句式點寫？舉例。",
 a:"不是 A，<b>而是</b> B<br>例：堅持<b>不是蠻幹，而是在調整中守住方向</b>。",marks:[],miss:[],why:"最適合議論文分論點句，一句就見思辨。",src:"你嘅 DSE 中文寫作筆記 4.2"},
{id:"chi-011",s:"chi",ch:"作文·句式",q:"「讓步轉折」句式點寫？舉例。",
 a:"A <b>固然</b>……，<b>但</b>……<br>例：天賦固然重要，但決定走多遠的，是<b>天賦用盡之後的那份耐性</b>。",marks:[],miss:[],why:"先承認對方，再推進自己觀點，考官最想見嘅思辨。",src:"你嘅 DSE 中文寫作筆記 4.2"},
{id:"chi-012",s:"chi",ch:"作文·句式",q:"「擇優句式」同「對仗短句」點寫？",
 a:"<b>與其</b> A，<b>不如</b> B：與其仰望他人的星光，不如活成自己的太陽。<br><b>以</b> A <b>為</b> B，<b>以</b> C <b>為</b> D：以理想為帆，以信念為舵。",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 4.2"},
{id:"chi-013",s:"chi",ch:"作文·句式",q:"「真理句式」同「宣言句式」點寫？",
 a:"真理：原來最 X 的 Y，<b>從不在……而在……</b><br>宣言：<b>所有……終將敗給……</b> / 所有看似徒勞的堅持，終將在時光裏長成參天的回擊。",marks:[],miss:[],why:"用嚟揭示本質或升華主題，一篇用一兩次就夠。",src:"你嘅 DSE 中文寫作筆記 4.2"},
{id:"chi-014",s:"chi",ch:"作文·好句",q:"寫「行動勝於空談」，可用哪句好句？",
 a:"它<b>不是一時的熱血衝動，而是日復一日的堅守與克制</b>；不是空泛的口號標榜，而是<b>腳踏實地的躬身踐行</b>。",marks:[],miss:[],why:"適合議論文分論點句或段末小結。",src:"你嘅 DSE 中文寫作筆記 4.1"},
{id:"chi-015",s:"chi",ch:"作文·好句",q:"寫「理想要靠行動實現」，可用哪句好句？",
 a:"理想的宏圖，<b>永遠銘刻在堅實的足印裏，而非縹緲的雲端</b>。空談的泡沫終將破滅，唯有行動能賦予夢想以血肉與骨骼。",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 4.1"},
{id:"chi-016",s:"chi",ch:"作文·好句",q:"寫「成功要長期努力」，用一個比喻句。",
 a:"偉大的事業從來<b>不是百米衝刺，而是一場需要耗盡心血與時光的馬拉松</b>。",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 4.1"},
{id:"chi-017",s:"chi",ch:"作文·好句",q:"寫「平凡也有價值」，可用哪句好句？",
 a:"<b>苔花雖微</b>，執着綻放便是對春天最莊嚴的禮讚；<b>螢火雖弱</b>，奮力閃爍亦能撕破一方沉重的夜幕。",marks:[],miss:[],why:"可配袁枚〈苔〉「苔花如米小，也學牡丹開」。",src:"你嘅 DSE 中文寫作筆記 4.1"},
{id:"chi-018",s:"chi",ch:"作文·好句",q:"寫「淡泊」：點樣講佢唔係消極？",
 a:"淡泊<b>不是消極退避</b>，而是將全部心力<b>聚焦於更高價值目標的主動選擇</b>。",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 4.1"},
{id:"chi-019",s:"chi",ch:"作文·好句",q:"寫「母愛」，用一句「不是……而是……」。",
 a:"母愛<b>不是密不透風的盾牌</b>，而是<b>允許你淋濕，卻永遠為你備着陽光</b>的智慧。",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 4.3"},
{id:"chi-020",s:"chi",ch:"作文·好句",q:"寫「真正的友誼」，可用哪句好句？",
 a:"真正的友誼，絕非春日宴上的觥籌交錯，而是<b>泥濘中伸來的那隻手，暗夜裏不滅的那盞燈</b>。",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 4.3"},
{id:"chi-021",s:"chi",ch:"作文·好句",q:"寫「友情經歷誤會後更深」，用一個比喻。",
 a:"真摯的情誼<b>如蚌育珠</b>，唯有經歷誤解沙礫的磨礪，方能孕育出更加瑩潤的光華。",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 4.3"},
{id:"chi-022",s:"chi",ch:"作文·名句",q:"寫「理想、逆境」，引用哪句詩？",
 a:"「<b>長風破浪會有時，直掛雲帆濟滄海</b>。」<br>——李白〈行路難〉",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 4.5"},
{id:"chi-023",s:"chi",ch:"作文·名句",q:"寫「堅持、磨練」，引用哪句詩？",
 a:"「<b>千淘萬漉雖辛苦，吹盡狂沙始到金</b>。」<br>——劉禹錫〈浪淘沙〉",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 4.5"},
{id:"chi-024",s:"chi",ch:"作文·名句",q:"寫「堅毅不屈」，引用哪句詩？",
 a:"「<b>千磨萬擊還堅勁，任爾東西南北風</b>。」<br>——鄭燮〈竹石〉",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 4.5"},
{id:"chi-025",s:"chi",ch:"作文·名句",q:"寫「豁達、看淡得失」，引用哪句詞？",
 a:"「<b>回首向來蕭瑟處，歸去，也無風雨也無晴</b>。」<br>——蘇軾〈定風波〉",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 4.5"},
{id:"chi-026",s:"chi",ch:"作文·名句",q:"寫「奉獻、傳承」，引用哪句詩？",
 a:"「<b>落紅不是無情物，化作春泥更護花</b>。」<br>——龔自珍〈己亥雜詩〉",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 4.5"},
{id:"chi-027",s:"chi",ch:"作文·名句",q:"寫「新陳代謝、樂觀向前」，引用哪句詩？",
 a:"「<b>沉舟側畔千帆過，病樹前頭萬木春</b>。」<br>——劉禹錫",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 4.5"},
{id:"chi-028",s:"chi",ch:"作文·名句",q:"寫「珍惜光陰、及早勤學」，引用哪句詩？",
 a:"「<b>黑髮不知勤學早，白首方悔讀書遲</b>。」<br>——顏真卿〈勸學〉",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 4.5"},
{id:"chi-029",s:"chi",ch:"作文·名句",q:"寫「不屈」，引用哪句外國名言？",
 a:"「<b>一個人可以被毀滅，但不能被打敗</b>。」<br>——海明威《老人與海》",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 4.5"},
{id:"chi-030",s:"chi",ch:"作文·技法",q:"甚麼是「通感」？舉一個例。",
 a:"把一種感覺<b>轉成另一種感覺</b><br>例：「微風過處，送來縷縷清香，彷彿遠處高樓上渺茫的歌聲似的。」（朱自清〈荷塘月色〉，<b>嗅覺 → 聽覺</b>）",marks:[],miss:[],
 why:"自己寫：熱水袋的溫度，從腳踝一直暖到心尖（觸覺 → 情感）。",src:"你嘅 DSE 中文寫作筆記 3.2"},
{id:"chi-031",s:"chi",ch:"作文·技法",q:"甚麼是「矛盾修辭」？舉一個例。",
 a:"把<b>兩個相反的概念並置</b>，製造張力<br>例：「<b>貧窮時光裏最富有的愛</b>」「在深淵裏放一顆糖」",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 3.2"},
{id:"chi-032",s:"chi",ch:"作文·技法",q:"「意象替代」：試卷如山、錯題集，點寫得新鮮？",
 a:"試卷如山 → <b>稿紙疊嶂</b><br>考場如戰場 → <b>筆尖破空如箭嘯</b><br>錯題集 → <b>錯題集是礪羽石</b>",marks:[],miss:[],
 why:"修辭係調味料：一段一個主要修辭，比喻最好由文章本身嘅物件延伸出嚟。",src:"你嘅 DSE 中文寫作筆記 3.2"},
{id:"chi-033",s:"chi",ch:"作文·技法",q:"「月光三落法」點寫？",
 a:"由遠到近、由物到心：<br>皎潔的月光，<b>灑在</b>臥室的窗上，<b>灑在</b>明淨的書桌上，<b>灑在</b>我無限遐想的心房上。",marks:[],miss:[],
 why:"第三「落」帶出回憶或心事。可換成陽光、雨點、燈光三落。",src:"你嘅 DSE 中文寫作筆記 3.3"},
{id:"chi-034",s:"chi",ch:"作文·技法",q:"DSE 記敘文最穩陣嘅開頭方法係？舉例。",
 a:"<b>細節／場景式</b>：一開始就有畫面<br>例：墨汁彷彿浸入了指紋深處，指尖的黑色半月洗了又洗，依然頑固。",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 3.4"},
{id:"chi-035",s:"chi",ch:"作文·技法",q:"最含蓄、最高級嘅結尾方法係？",
 a:"<b>細節呼應</b>：用開頭出現過的物件收結，唔喊口號",marks:[],miss:["用網上流傳嘅萬能結尾句，考官好可能見過好多次"],
 why:"首尾呼應例：開頭「我期待一次無聲的花開。」→ 結尾「我期待的也<b>不僅</b>是那一次無聲的花開。」",src:"你嘅 DSE 中文寫作筆記 3.5"},
{id:"chi-036",s:"chi",ch:"作文·技法",q:"議論文分論點有咩三種設計，令思路有推進？",
 a:"<b>遞進式</b>：是甚麼 → 為甚麼重要 → 怎樣做到<br><b>辯證式</b>：肯定 → 但要警惕過猶不及 → 所以真正的 X 是……<br><b>層面式</b>：對個人 → 對人際 → 對社會",marks:[],miss:["兩個分論點並列，只係堆例子"],
 why:"每段四步：論點句 → 論據 → 分析（比例子長）→ 小結扣題。",src:"你嘅 DSE 中文寫作筆記 2.1"},
{id:"chi-037",s:"chi",ch:"作文·技法",q:"托物言志最常見嘅兩個問題同解決方法？",
 a:"<b>物與志「兩張皮」</b>：每寫一個特徵，就即時插入聯想<br><b>細節空洞</b>：用五感＋數字",marks:[],miss:[],
 why:"三步法：選熟不選生、找特不找通、聯己不聯空。",src:"你嘅 DSE 中文寫作筆記 2.4"},
{id:"chi-038",s:"chi",ch:"作文·技法",q:"審題兩招？",
 a:"<b>抽象詞具體化</b>：「珍惜當下」→ 眼前的人、事、景<br><b>半命題填具體細小的詞</b>：「我為＿＿自豪」→「爺爺的修車鋪」，慎填「國家」「人生」",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 2.5"},
{id:"chi-039",s:"chi",ch:"作文·素材",q:"論據：黃旭華可以點用？",
 a:"中國第一代<b>核潛艇總設計師</b>；為保密<b>隱姓埋名約三十年</b>；1988 年親自隨艇深潛<br>立意：<b>奉獻、忠孝取捨、淡泊名利</b>",marks:[],miss:[],
 why:"名句：「對國家的忠，就是對父母最大的孝。」只寫核心事實，唔好自己加數字細節。",src:"你嘅 DSE 中文寫作筆記 5.1"},
{id:"chi-040",s:"chi",ch:"作文·素材",q:"論據：樊錦詩可以點用？",
 a:"1963 年北大畢業赴<b>敦煌</b>，守護莫高窟<b>逾半世紀</b>；推動「<b>數字敦煌</b>」<br>立意：<b>堅守、傳承與創新並重</b>",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 5.1"},
{id:"chi-041",s:"chi",ch:"作文·素材",q:"論據：屠呦呦可以點用？",
 a:"從葛洪《肘後備急方》得到啟發，提取<b>青蒿素</b>治瘧疾；<b>2015 年</b>獲諾貝爾生理學或醫學獎<br>立意：<b>傳統與科學、堅持、淡泊</b>",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 5.1"},
{id:"chi-042",s:"chi",ch:"作文·素材",q:"論據：蘇炳添可以點用？",
 a:"2021 年東京奧運 100 米準決賽跑出 <b>9 秒 83</b>，首位晉身該項奧運決賽的中國運動員；職業後期<b>改換起跑腳</b><br>立意：<b>突破、年齡不是限制、敢於推倒重來</b>",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 5.1"},
{id:"chi-043",s:"chi",ch:"作文·素材",q:"論據：雷海為可以點用？",
 a:"<b>外賣員</b>，利用送餐空隙背誦詩詞，2018 年奪《中國詩詞大會》冠軍<br>立意：<b>熱愛、平凡中的詩意</b>",marks:[],miss:[],why:"",src:"你嘅 DSE 中文寫作筆記 5.1"},
{id:"chi-044",s:"chi",ch:"作文·素材",q:"同一個人物點樣「正反用」？以羽生結弦為例。",
 a:"賽前熱身受傷仍<b>帶傷完成比賽</b><br>正用：<b>熱愛</b><br>反用（更見思辨）：<b>拼搏是否要以健康為代價</b>",marks:[],miss:[],
 why:"一個例子講透，好過三個例子點名：困境 → 選擇 → 點樣證明你的論點。",src:"你嘅 DSE 中文寫作筆記 5.1"},
{id:"chi-045",s:"chi",ch:"範文字詞",q:"《勸學》「君子曰：學不可以<b>已</b>」——已？",a:"<b>停止</b>",marks:[],miss:[],why:"《魚我所欲也》「是亦不可以已乎」的已，同樣解停止。",src:"範文字詞 · 請對照課本"},
{id:"chi-046",s:"chi",ch:"範文字詞",q:"《勸學》「木直<b>中</b>繩，<b>輮</b>以為輪」——中、輮？",a:"中：<b>合乎</b><br>輮：通「煣」，<b>以火烘木使其彎曲</b>",marks:[],miss:[],why:"",src:"範文字詞 · 請對照課本"},
{id:"chi-047",s:"chi",ch:"範文字詞",q:"《勸學》「<b>假</b>輿馬者，非利足也，而<b>致</b>千里」——假、致？",a:"假：<b>借助</b><br>致：<b>到達</b>",marks:[],miss:[],why:"",src:"範文字詞 · 請對照課本"},
{id:"chi-048",s:"chi",ch:"範文字詞",q:"《勸學》「<b>鍥</b>而<b>舍</b>之，朽木不折」——鍥、舍？",a:"鍥：<b>刻</b><br>舍：<b>放棄、停止</b>",marks:[],miss:[],why:"對比「鍥而不舍，金石可鏤」。",src:"範文字詞 · 請對照課本"},
{id:"chi-049",s:"chi",ch:"範文字詞",q:"《勸學》「君子博學而日<b>參省</b>乎己」——參省？",a:"參：<b>檢驗</b>；省：<b>反省</b><br>即每日檢查反省自己",marks:[],miss:[],why:"",src:"範文字詞 · 請對照課本"},
{id:"chi-050",s:"chi",ch:"範文字詞",q:"《出師表》「中道<b>崩殂</b>」「此誠危急存亡之<b>秋</b>也」——崩殂、秋？",a:"崩殂：<b>帝王死亡</b><br>秋：<b>時候、時期</b>",marks:[],miss:[],why:"",src:"範文字詞 · 請對照課本"},
{id:"chi-051",s:"chi",ch:"範文字詞",q:"《出師表》「不宜妄自<b>菲薄</b>」「先帝不以臣<b>卑鄙</b>」——菲薄、卑鄙？",a:"菲薄：<b>輕視、看輕</b><br>卑鄙：<b>身份低微、見識淺陋</b>（古今異義）",marks:[],miss:["將「卑鄙」解作品格惡劣"],why:"",src:"範文字詞 · 請對照課本"},
{id:"chi-052",s:"chi",ch:"範文字詞",q:"《出師表》「<b>陟</b>罰<b>臧否</b>」「三<b>顧</b>臣於草廬之中」——陟、臧否、顧？",a:"陟：<b>提拔、升遷</b><br>臧否：<b>褒揚與批評（好壞）</b><br>顧：<b>拜訪</b>",marks:[],miss:[],why:"",src:"範文字詞 · 請對照課本"},
{id:"chi-053",s:"chi",ch:"範文字詞",q:"《師說》「師者，<b>所以</b>傳道<b>受</b>業解惑也」——所以、受？",a:"所以：<b>用來……的</b><br>受：通「授」，<b>傳授</b>",marks:[],miss:["將「所以」解作因此"],why:"",src:"範文字詞 · 請對照課本"},
{id:"chi-054",s:"chi",ch:"範文字詞",q:"《師說》「<b>句讀</b>之不知」「夫<b>庸</b>知其年之先後生於吾乎」——句讀、庸？",a:"句讀：<b>文章的斷句</b><br>庸：<b>豈、哪裏</b>",marks:[],miss:[],why:"",src:"範文字詞 · 請對照課本"},
{id:"chi-055",s:"chi",ch:"範文字詞",q:"《岳陽樓記》「<b>越</b>明年，政通人和，百廢<b>具</b>興」——越、具？",a:"越：<b>到了</b><br>具：通「俱」，<b>全、都</b>",marks:[],miss:[],why:"",src:"範文字詞 · 請對照課本"},
{id:"chi-056",s:"chi",ch:"範文字詞",q:"《岳陽樓記》「<b>微</b>斯人，吾誰與歸」——微？",a:"<b>如果沒有</b>",marks:[],miss:[],why:"全句：如果沒有這種人，我跟誰一道呢？",src:"範文字詞 · 請對照課本"},
{id:"chi-057",s:"chi",ch:"範文字詞",q:"《六國論》「弊在<b>賂</b>秦」「無使為積威之所<b>劫</b>哉」——賂、劫？",a:"賂：<b>賄賂（割地給秦）</b><br>劫：<b>脅迫</b>",marks:[],miss:[],why:"名句：以地事秦，猶抱薪救火，薪不盡，火不滅。",src:"範文字詞 · 請對照課本"},
{id:"chi-058",s:"chi",ch:"範文字詞",q:"《廉頗藺相如列傳》「<b>奉</b>璧往使」「不欲與廉頗爭<b>列</b>」「<b>肉袒</b>負荊」——奉、列、肉袒？",a:"奉：<b>捧着</b><br>列：<b>位次、地位高低</b><br>肉袒：<b>脫去上衣，露出身體</b>",marks:[],miss:[],why:"",src:"範文字詞 · 請對照課本"},
{id:"chi-059",s:"chi",ch:"範文字詞",q:"《魚我所欲也》「二者不可得<b>兼</b>」「萬鍾則不<b>辯</b>禮義而受之」——兼、辯？",a:"兼：<b>同時得到</b><br>辯：通「辨」，<b>分辨</b>",marks:[],miss:[],why:"萬鍾：優厚的俸祿。",src:"範文字詞 · 請對照課本"},
{id:"chi-060",s:"chi",ch:"範文字詞",q:"《魚我所欲也》「<b>鄉</b>為身死而不受」——鄉？",a:"通「嚮」，<b>從前</b>",marks:[],miss:[],why:"",src:"範文字詞 · 請對照課本"},
{id:"chi-061",s:"chi",ch:"範文字詞",q:"《逍遙遊》「北<b>冥</b>有魚」「<b>怒</b>而飛」「彼且<b>惡</b>乎待哉」——冥、怒、惡？",a:"冥：通「溟」，<b>海</b><br>怒：<b>奮力</b><br>惡：<b>何、甚麼</b>",marks:[],miss:["將「怒」解作憤怒"],why:"名句：至人無己，神人無功，聖人無名。",src:"範文字詞 · 請對照課本"},
{id:"chi-062",s:"chi",ch:"範文字詞",q:"《論語》「巧言令色，<b>鮮</b>矣仁」「<b>色</b>難」——鮮、色？",a:"鮮：<b>少</b><br>色：<b>和顏悅色的態度</b>（論孝：對父母保持和悅臉色最難）",marks:[],miss:[],why:"",src:"範文字詞 · 請對照課本"},
{id:"chi-063",s:"chi",ch:"範文字詞",q:"《論語》「君子坦蕩蕩，小人長<b>戚戚</b>」「君子<b>周</b>而不<b>比</b>」——戚戚、周、比？",a:"戚戚：<b>憂懼不安</b><br>周：<b>團結（以道義相合）</b><br>比：<b>勾結</b>",marks:[],miss:[],why:"",src:"範文字詞 · 請對照課本"},
{id:"chi-064",s:"chi",ch:"範文字詞",q:"《始得西山宴遊記》「自余為<b>僇人</b>」「<b>施施</b>而行」「不與<b>培塿</b>為類」——僇人、施施、培塿？",a:"僇人：<b>罪人</b>（僇通「戮」）<br>施施：<b>緩慢行走的樣子</b><br>培塿：<b>小土丘</b>",marks:[],miss:[],why:"名句：心凝形釋，與萬化冥合（物我兩忘）。",src:"範文字詞 · 請對照課本"},
{id:"chi-065",s:"chi",ch:"範文字詞",q:"〈念奴嬌‧赤壁懷古〉「一尊還<b>酹</b>江月」；〈青玉案‧元夕〉「燈火<b>闌珊</b>處」——酹、闌珊？",a:"酹：<b>以酒灑地祭奠</b><br>闌珊：<b>零落、將盡</b>",marks:[],miss:[],why:"",src:"範文字詞 · 請對照課本"},
{id:"chi-066",s:"chi",ch:"範文字詞",q:"〈山居秋暝〉「隨意春芳<b>歇</b>，王孫自可留」——歇？",a:"<b>消散、凋謝</b>",marks:[],miss:[],why:"任由春天的花草凋謝，秋景依然可以留人。",src:"範文字詞 · 請對照課本"}
);
window.PD_MC.push(
{id:"chi-m01",s:"chi",ch:"範文字詞",q:"「學不可以已」中「已」的意思是：",o:["停止","已經","以後","自己"],why:"《勸學》首句。"},
{id:"chi-m02",s:"chi",ch:"範文字詞",q:"「先帝不以臣卑鄙」中「卑鄙」的意思是：",o:["身份低微、見識淺陋","品格惡劣","態度謙卑","行為鄙俗"],why:"古今異義。"},
{id:"chi-m03",s:"chi",ch:"範文字詞",q:"「微斯人，吾誰與歸」中「微」的意思是：",o:["如果沒有","微小","稍微","隱蔽"],why:"《岳陽樓記》結句。"},
{id:"chi-m04",s:"chi",ch:"範文字詞",q:"「此誠危急存亡之秋也」中「秋」的意思是：",o:["時候","秋天","收成","一年"],why:"《出師表》。"},
{id:"chi-m05",s:"chi",ch:"範文字詞",q:"「師者，所以傳道受業解惑也」中「所以」的意思是：",o:["用來……的","因此","原因","所有"],why:"《師說》。"},
{id:"chi-m06",s:"chi",ch:"作文·古語",q:"寫「環境影響人」最適合引用：",o:["近朱者赤，近墨者黑","人心不足蛇吞象","當局者迷，旁觀者清","學如逆水行舟，不進則退"],why:"傅玄《太子少傅箴》。"},
{id:"chi-m07",s:"chi",ch:"作文·技法",q:"「微風過處，送來縷縷清香，彷彿遠處高樓上渺茫的歌聲似的」用了哪種修辭？",o:["通感","矛盾修辭","排比","設問"],why:"嗅覺轉為聽覺。"}
);

/* ---------- Reading notes (Read tab) ---------- */
window.PD_NOTES = [
{id:"n-eng-patterns",s:"eng",kind:"Patterns",title:"Sentence patterns for essays",src:"Collected from your English notes",
 html:`<p class="lead">Patterns that make an essay sound more advanced. Each one has a model sentence from your notes.</p>
<div class="pat"><h3>1. Opening with a common belief, then turning</h3><p class="formula">It is a widely held belief that … Yet, the debate over … never dies down.</p><p>It is a <mark>widely held belief</mark> that health is wealth. Yet, <mark>the debate over</mark> whether food warning labels can help improve our eating habits <mark>never dies down</mark>.</p><p class="alt">never dies down = subsides / abates / shows no signs of dying down / rages on</p></div>
<div class="pat"><h3>2. Conceding before arguing</h3><p class="formula">As much as we do not want to …, … is just plain to see.</p><p><mark>As much as</mark> we do not want to underrate the effectiveness of food warning labelling, its inefficacy is just <mark>plain to see</mark>.</p><p class="formula">True / Granted / Undoubtedly, …, but …</p><p><mark>Granted</mark>, sex is an uncomfortable subject, but it is one that can potentially save lives.</p></div>
<div class="pat"><h3>3. Inversion to open a new point</h3><p class="formula">Also + adjective / -ing + is + noun</p><p><mark>Also worsening the phenomenon is</mark> the government's inadequate mental health support for students.</p><p><mark>Also worrying is that</mark> many mistakenly believe sex education is only about sexual intercourse.</p><p class="formula">Under no circumstances should we + verb</p><p><mark>Under no circumstances should we overlook</mark> the fact that the small coverage of the policy is also responsible for its inefficacy.</p></div>
<div class="pat"><h3>4. Cleft sentence for emphasis</h3><p class="formula">Simply put, it is … that …</p><p><mark>Simply put, it is</mark> people's low awareness of the labels <mark>that</mark> would render the policy ineffective.</p></div>
<div class="pat"><h3>5. A clause as the subject</h3><p class="formula">That + clause + verb …</p><p><mark>That citizens are not obliged to buy healthy food</mark>, however, makes the policy dysfunctional.</p></div>
<div class="pat"><h3>6. Showing a trend</h3><p class="formula">Recent years have seen … , and this trend speaks to …</p><p><mark>Recent years have seen</mark> a rising number of Hong Kong teenagers infected with HIV, and this trend <mark>speaks to the inadequacies of</mark> the city's sex education.</p></div>
<div class="pat"><h3>7. Drawing a conclusion</h3><p class="formula">With …, it is little wonder that …</p><p>With 20 schools sharing only one clinical psychologist, <mark>it is little wonder that</mark> such tragedies persist.</p><p class="formula">It is time (that) + subject + past tense</p><p><mark>It is time we modernized</mark> sex education in Hong Kong.</p></div>
<div class="pat"><h3>8. Adding a worse point</h3><p class="formula">To make matters worse, … / Worse still, …</p><p><mark>To make matters worse</mark>, most teachers have adopted an indifferent approach to education about sex.</p></div>
<div class="pat"><h3>9. Condition with \"be to\"</h3><p class="formula">If + subject + are to + verb, it is essential for …</p><p><mark>If teenagers are to</mark> navigate and transition smoothly into adulthood, <mark>it is essential for them</mark> to be informed about these issues.</p></div>
<div class="pat"><h3>10. Predicting failure or harm</h3><p class="formula">… is destined to fail / is injurious to …</p><p>Without the support of parents, any education reform <mark>is destined to fail</mark>.</p><p>A sedentary lifestyle <mark>is injurious to</mark> young people's health.</p><p class="alt">destined to = bound to / fated to / doomed to (−ve) · injurious to = detrimental / deleterious / inimical to</p></div>
<div class="pat"><h3>11. Adding an extreme example</h3><p class="formula">…, not to mention + n / v-ing · …, let alone + same form</p><p>Many married couples cannot afford a home, <mark>not to mention raising</mark> a child.</p><p>Many married couples cannot afford a home, <mark>let alone raise</mark> a child.</p></div>
<div class="pat"><h3>12. Ending with emotion</h3><p class="formula">While …, the … we feel towards … may never dissipate.</p><p><mark>While</mark> the names of those gone may escape us, the angst, despair and resignation we feel towards the status quo <mark>may never dissipate</mark>.</p></div>`},

{id:"n-eng-food",s:"eng",kind:"Essay",title:"Food Warning Labels Will Never Work",src:"Your sample essay · 2020 DSE Paper 2 Q6",
 html:`<p class="lead">Question: Some countries legally require food manufacturers to put warning labels on foods high in sugar, saturated fat and salt. Argue for or against the effectiveness of food warning labels in changing people's eating habits.</p>
<p>It is <mark>a widely held belief</mark> that health is wealth. Yet, <mark>the debate over</mark> whether food warning labels can help improve our eating habits <mark>never dies down</mark>. <mark>As much as</mark> we do not want to underrate the effectiveness of food warning labelling, its <mark>inefficacy</mark> is just <mark>plain to see</mark>. To be specific, it can be seen from individuals' awareness and the policy's coverage.</p>
<p>The reasons why food warning labels are almost <mark>destined to</mark> fail are various. The primary one is simple enough: citizens' low awareness. We all understand that eating food which is high in sugar, saturated fat and salt <mark>is injurious to</mark> our health, leading to problems such as hypertension and cardiovascular disease. However, avoiding such food <mark>is always easier said than done</mark>. Most would just ignore the risks and <mark>give little thought to</mark> the consequences of eating these foods.</p>
<p>Of course, manufacturers may be required to display warning labels. <mark>That citizens are not obliged to buy healthy food</mark>, however, makes the policy dysfunctional. How many of us will carefully read the labels before we decide what to buy and eat? Even if we do read these labels, how many of us will choose not to buy the food just because we know the food is high in sugar content? <mark>Simply put, it is</mark> people's low awareness of the labels <mark>that</mark> would <mark>render</mark> the policy ineffective.</p>
<p>Apart from the point regarding individuals, <mark>under no circumstances should we overlook</mark> the fact that the small coverage of the policy is also responsible for its inefficacy. In countries where food warning labels are compulsory, the law only requires food manufacturers to stick labels on packaged foods. Nevertheless, people not only consume packaged foods …</p>
<p class="alt">Your notes stop here.</p>`},

{id:"n-eng-plastic",s:"eng",kind:"Passage",title:"Plastic Surgery",src:"Your English notes",
 html:`<p>Over the years, beauty standards have changed dramatically. What was <mark>once</mark> <span class="alt">(previously / formerly)</span> considered the <mark>epitome</mark> <span class="alt">(embodiment)</span> of beauty may now be seen as average or undesirable. But one thing that has <mark>stood the test of time</mark> is people's obsession with their <mark>appearance</mark> <span class="alt">(external beauty / outward appearance)</span>.</p>
<p>Thanks to technological advances and advertisements that promote the latest <mark>age-defying</mark> interventions, plastic surgery has <mark>gained popularity</mark> in recent years. <mark>Getting a head-to-toe makeover</mark> <span class="alt">(undergoing plastic surgery / going under the knife / getting a nip and tuck)</span> is no longer the <mark>prerogative</mark> <span class="alt">(right / privilege)</span> of celebrities, as people from all walks of life, regardless of age, have <mark>jumped on the bandwagon</mark>. In South Korea alone, one in every five women has undergone cosmetic surgery, often to achieve the rounded eyes and <mark>prominent cheekbones</mark> of K-pop idols.</p>
<p>Those <mark>balking at</mark> the cost of different cosmetic surgery procedures, such as face lifts, tummy tucks and breast augmentation, may <mark>fall prey to</mark> unlicensed practitioners who offer to operate on them at a generous discount. Interested parties should therefore always <mark>verify the credentials</mark> of their <mark>prospective</mark> doctors and <mark>fully understand</mark> <span class="alt">(acquaint themselves with / be well-informed about / be familiar with)</span> the surgical risks before going under the knife.</p>`},

{id:"n-eng-plastic-ins",s:"eng",kind:"Sentences",title:"Illuminating Insights: Plastic Surgery",src:"Your English notes",
 html:`<ol class="ins">
<li>In today's society, the way you look is everything. The mainstream media <mark>perpetuates</mark> unattainable beauty standards by <mark>mythologizing</mark> <span class="alt">(glorifying)</span> celebrities and fashion models with flawless skin, superb <mark>physiques</mark> <span class="alt">(body shape)</span>, and pearly white teeth.</li>
<li>While plastic surgery <mark>presents</mark> <span class="alt">(offers)</span> individuals dissatisfied with their physical appearance with an option to improve it, some others undergo treatments for <mark>non-aesthetic reasons</mark>, such as face reconstruction or correction of a health condition.</li>
<li>It is human nature to feel wanted and seek acceptance from other people.</li>
<li>Even though cosmetic surgery may give patients <mark>newfound confidence</mark> and <mark>validation</mark>, it can also cause <mark>irreparable</mark> <span class="alt">(irreversible)</span> damage to their physical and emotional well-being.</li>
<li>Psychologists and surgeons fear that many people may not <mark>fully grasp the gravity of</mark> surgical procedures like <mark>liposuction</mark>, <mark>cheek enhancement</mark>, and eye bag removal before throwing themselves into the process.</li>
<li>Plastic surgery can result in <mark>a full spectrum of</mark> <span class="alt">(a wide range of)</span> complications <mark>ranging from minor scars to life-threatening infections</mark>, especially during operations on the face and the neck. Many things <mark>can go awry</mark> even at the hands of a <mark>veteran</mark> <span class="alt">(experienced)</span> surgeon.</li>
<li>Swelling, <mark>disfigurement</mark>, and implant rejection are just some of the risks patients may have to assume on the operating table. In some serious cases, permanent nerve damage can take place when a surgeon accidentally <mark>nicks or cuts</mark> nerves, leading to partial or total <mark>paralysis</mark>.</li>
<li>Aside from unintended physical side effects, making alterations to one's facial features comes at a <mark>hefty</mark> price. Some women <mark>shell out tens of thousands of dollars</mark> just for one single procedure, not to mention the <mark>prohibitive follow-up costs</mark> they may not be fully prepared for.</li>
<li>Patients who are disappointed at the results of the surgery may go in for additional work; others may experience <mark>bouts of depression</mark> or <mark>hold a grudge against</mark> their doctors.</li>
<li>Psychological counselling and pre-screening should be conducted by plastic surgeons so as to ensure that the individual is mentally fit for the procedure.</li>
<li>After all, <mark>beauty is only skin deep</mark>: it is <mark>by no means</mark> a reliable measure of a person's ability, kindness and success. The public should attach greater importance to their inner beauty instead.</li>
</ol>`},

{id:"n-eng-sexed",s:"eng",kind:"Passage",title:"Time to Modernize Sex Education in Hong Kong",src:"Your English notes",
 html:`<p><mark>When it comes to</mark> <span class="alt">(At the mention of / At the thought of)</span> the word 'sex', many Hong Kong youngsters <mark>cringe in sheer embarrassment</mark>. Perhaps because sex is <mark>a taboo</mark>, the city's sex education remains <mark>antiquated</mark> and is often <mark>glossed over</mark> <span class="alt">(ignored / disregarded)</span> in schools.</p>
<p>Nevertheless, this <mark>lukewarm approach</mark> to teaching about sex can <mark>have dire consequences for</mark> <span class="alt">(adverse consequences / can take a heavy toll on)</span> teenagers. Ignorance about sex could <mark>leave teenagers vulnerable to</mark> <span class="alt">(susceptible to / prone to)</span> rape, teenage pregnancy, and <mark>sexually transmitted diseases</mark>. All these should <mark>serve as a grim reminder</mark> of why we should not <mark>gloss over</mark> <span class="alt">(sidestep / shirk / dodge / bypass)</span> sex education.</p>
<p>The <mark>deep-rooted misconception</mark> <span class="alt">(deep-seated / long-standing; mistaken notion)</span> that sex education is only about sexual intercourse is another problem when it comes to sex education in Hong Kong. Sex education should go far <mark>beyond</mark> sex itself, as is the case with many Western countries, where a wide range of issues, such as reproductive health, sexual orientation and body image, are openly and <mark>comprehensively</mark> <span class="alt">(thoroughly / exhaustively / meticulously)</span> discussed.</p>
<p>If teenagers are to navigate and transition smoothly into adulthood, it is essential for them to be informed about these issues. <mark>True</mark> <span class="alt">(Granted / Undoubtedly)</span>, sex is an uncomfortable subject, but it is one that can potentially save lives. <mark>It is time we modernized</mark> sex education in Hong Kong.</p>
<h3>Shorter version</h3>
<p>To many Hong Kong youngsters, sex is one of the greatest taboos. <mark>To make matters worse</mark>, most teachers have adopted <mark>an indifferent approach</mark> to education about sex. But glossing over this sensitive subject can <mark>seriously</mark> <span class="alt">(severely / badly / adversely)</span> affect the youth, as this would increase their <mark>vulnerability</mark> <span class="alt">(susceptibility)</span> to rape and sexually transmitted diseases. Also worrying is that many mistakenly believe sex education is only about sexual intercourse. Change to sex education in Hong Kong is therefore urgently needed. One of the most important steps is for a large variety of topics, from sexual orientation to body image, to be discussed <mark>in detail</mark> <span class="alt">(comprehensively)</span>.</p>`},

{id:"n-eng-sexed-ins",s:"eng",kind:"Sentences",title:"Illuminating Insights: Sex Education",src:"Your English notes",
 html:`<ol class="ins">
<li>In an attempt to modernize sex education, a non-profit organization has launched an app aimed at providing teenagers with <mark>timely</mark> information about reproductive health.</li>
<li>To encourage open dialogue about sex among teenagers, the government should <mark>allocate funds</mark> to experimental, peer-led sex education workshops across secondary schools.</li>
<li>Hong Kong's sex education <mark>is plagued by</mark> the lack of standardized teaching guidelines for teachers.</li>
<li>Merely teaching teenagers to <mark>abstain from</mark> sex until marriage may prove ineffective in protecting them from sexually transmitted diseases.</li>
<li>Many schools are <mark>understaffed</mark>, and teachers are <mark>too overburdened</mark> to prepare <mark>comprehensive</mark> <span class="alt">(exhaustive / wholesome)</span> learning materials on sex education.</li>
<li>Sex is often inaccurately <mark>portrayed in</mark> pornography, and constant exposure to it may give rise to a generation of youngsters with <mark>a twisted and idealized view of</mark> sex.</li>
<li>In the absence of an all-round sex education, children may <mark>turn to</mark> the Internet for knowledge about sex.</li>
<li>Recent years have seen a rising number of Hong Kong teenagers infected with HIV, and this trend <mark>speaks to</mark> the <mark>inadequacies</mark> of the city's sex education.</li>
</ol>`},

{id:"n-eng-stress",s:"eng",kind:"Passage",title:"The Unrelenting Tide of Teenage Suicide",src:"Your English notes",
 html:`<p><mark>A rash of</mark> student suicides in 2017 <mark>cast a shadow over</mark> Hong Kong and has <mark>prompted</mark> many to <mark>severely criticize</mark> <span class="alt">(slam / slate / lash out at / take aim at)</span> the city's <mark>spoon-feeding</mark> <span class="alt">(oppressive / suffocating / pressure-cooker / high-stakes)</span> education system.</p>
<p><mark>Staggeringly</mark>, there were over 70 students who had <mark>yielded to pressure</mark> <span class="alt">(succumbed to / buckled under pressure)</span> and taken their lives from 2015 to 2017. And most worryingly, the youth suicide rate has <mark>shown no signs of waning</mark>. Such a <mark>worrying</mark> <span class="alt">(distressing / disconcerting / unsettling)</span> trend <mark>bears witness to</mark> the academic stress and mental <mark>suffering</mark> <span class="alt">(distress / anguish / trauma)</span> teenagers experience these days.</p>
<p><mark>Also worsening</mark> <span class="alt">(exacerbating / aggravating)</span> the phenomenon is the government's inadequate mental health support for students. Schools <mark>are severely lacking in</mark> mental health professionals, who play a crucial role in counselling students and <mark>stemming the tide of</mark> suicide. With 20 schools sharing only one clinical psychologist currently, <mark>it is little wonder that</mark> such tragedies persist.</p>
<p><mark>Worse still</mark>, the government has been <mark>ignoring the issue</mark> <span class="alt">(brushing the issue aside / putting the issue on the back burner)</span>. While the names of those gone may escape us, the <mark>angst</mark>, <mark>despair</mark> and <mark>resignation</mark> we feel towards the <mark>status quo</mark> may never <mark>dissipate</mark>.</p>`}
];

/* ---------- 中文閱讀頁 ---------- */
window.PD_NOTES.push(
{id:"n-chi-rain",s:"chi",kind:"示範段落",title:"雨夜溫書（環境＋心理描寫）",src:"Claude 撰寫的示範，技巧取自你嘅寫作筆記",
 html:`<p class="lead">示範：用雨聲貫穿全文，情感轉折處加景物，結尾留白。</p>
<div class="zh"><p>窗外的雨下了整整一個黃昏。雨點先是零零落落地敲在冷氣機頂上，後來連成一片，<mark>像有人在遠處不停地翻書</mark>。書桌上的檯燈只照得亮一小圈，圈內是攤開的化學筆記，圈外是我不想面對的一疊試卷。</p>
<p>我盯着那條方程式看了十分鐘，箭咀兩邊的字母<mark>像隔着一層水汽</mark>，怎樣也對不上。筆在指間轉了一圈又一圈，最後「啪」的一聲掉在地上。我沒有去撿，只是把額頭抵在冰涼的桌面上，<mark>聽雨聲一下一下落進心裏</mark>。</p>
<p>不知過了多久，門縫透進一線光。媽媽沒有說話，只把一杯熱牛奶放在檯燈照不到的地方，又輕輕掩上門。杯口的熱氣慢慢升起來，在燈下打了個轉，散開了。</p>
<p>我撿起那支筆，重新寫下第一個化學式。<mark>雨還在下，卻好像沒那麼吵了。</mark></p></div>
<div class="pat"><h3>可以學甚麼</h3><ol class="ins"><li><b>意象貫穿</b>：雨聲出現三次，由吵到靜，跟心情同步。</li><li><b>以物代情</b>：媽媽一句話都沒說，靠「熱牛奶」「掩門」表達關心。</li><li><b>結尾留白</b>：不寫「我明白了母愛」，只寫雨聲變了。</li></ol></div>`},
{id:"n-chi-bike",s:"chi",kind:"示範段落",title:"修單車（動作細節＋無言的愛）",src:"Claude 撰寫的示範，素材取自你筆記 5.2「與父親修單車」",
 html:`<p class="lead">示範：重點段放慢寫，連續動作＋一句符合身份的對白。</p>
<div class="zh"><p>父親蹲在單車旁，袖子捲到手肘，手背沾着黑色的機油。「<mark>記住，逆時針是鬆。</mark>」他握着我的手腕，引導我把扳手套上螺絲。我用力一扭，扳手卻滑開了，指節撞在鏈條上，火辣辣地痛。我正想把扳手扔開，他<mark>寬厚的手掌已經覆了上來</mark>，不輕不重地按住我的手：「慢慢來，螺絲不會跑。」</p>
<p>那個下午，我們一個螺絲一個螺絲地拆，又一個一個地裝回去。夕陽從樓宇的縫隙斜斜照進來，<mark>把我們的影子拉得很長，疊在地上，分不清哪一個是他，哪一個是我</mark>。</p>
<p>修好之後，我們並排騎出屋苑。風從耳邊掠過，鏈條不再發出喀喀的怪聲。我回頭看他，他沒有看我，嘴角卻微微向上。原來有些話他不必說出口，<mark>都擰進了那顆鬆了又緊的螺絲裏</mark>。</p></div>
<div class="pat"><h3>可以學甚麼</h3><ol class="ins"><li><b>動詞準確</b>：蹲、捲、握、套、扭、覆、按。</li><li><b>比喻由文章物件延伸</b>：結尾用「螺絲」作喻，不用星星月亮。</li><li><b>景物烘托</b>：夕陽和影子出現在情感最暖的位置。</li></ol></div>`},
{id:"n-chi-button",s:"chi",kind:"示範段落",title:"外婆的盤扣（睹物思人＋角色互換）",src:"Claude 撰寫的示範，素材取自你筆記 5.2「外婆教縫盤扣」",
 html:`<p class="lead">示範：用一件小物串起三代人，結尾角色互換。</p>
<div class="zh"><p>外婆的針線盒放在衣櫃最高一層，鐵盒蓋上的牡丹早已褪成淡粉色。那天她說要教我縫盤扣，戴上老花鏡，眯着眼把線頭往針孔裏送，送了三次都偏了。我接過針，一下就穿了過去。外婆愣了愣，笑着說：「<mark>從前都是我替你媽媽穿針的。</mark>」</p>
<p>她的手指不再靈活，卻記得每一個步驟：先把布條捲成細繩，再一繞、一穿、一拉，一朵小小的花便在指尖成形。「這花樣，跟你媽媽當年嫁衣上的一模一樣。」她說這話時沒有抬頭，<mark>聲音輕得像怕驚動了甚麼</mark>。</p>
<p>我低頭看那朵盤扣，針腳有點歪，卻緊緊地扣在一起。<mark>原來手藝會老，記憶卻會一針一線地傳下去</mark>。這一次，輪到我替外婆穿針了。</p></div>
<div class="pat"><h3>可以學甚麼</h3><ol class="ins"><li><b>開頭有畫面</b>：由針線盒、褪色牡丹入題。</li><li><b>對白少而準</b>：兩句話就帶出三代人。</li><li><b>首尾呼應</b>：開頭外婆穿不到針，結尾「輪到我替外婆穿針」。</li></ol></div>`},
{id:"n-chi-bamboo",s:"chi",kind:"示範段落",title:"樓下的竹（托物言志：小眾立意）",src:"Claude 撰寫的示範，立意取自你筆記 5.3「竹：緩慢是沉澱」",
 html:`<p class="lead">示範：避開「風雨中堅韌」套路，寫「看不見的進步」。</p>
<div class="zh"><p>樓下花圃種了一叢竹。搬來的頭兩年，它幾乎沒有長高，只是稀稀落落地立着幾枝，葉子偶爾發黃，我一度以為它快要死了。第三年春天，它卻像忽然醒過來似的，接連冒出好幾根新筍，不到兩個月便高過了二樓的窗台。</p>
<p>後來我才知道，那兩年它並沒有停下來，而是把力氣都花在泥土下面，讓根一寸一寸地蔓延開去。<mark>地面上看不見的日子，正是它最用力的時候。</mark></p>
<p>我想起自己的英文默書。背了一個月的生字，分數仍舊不上不下，我差點以為努力是白費的。可是到了某次寫作，那些曾經死記的詞語竟一個接一個跑到筆尖。<mark>原來進步有時像竹根，在看不見的地方悄悄生長</mark>；我要做的，只是在它冒出地面之前，不要先放棄自己。</p></div>
<div class="pat"><h3>可以學甚麼</h3><ol class="ins"><li><b>物與志不脫節</b>：寫完竹根，立即連到自己背生字。</li><li><b>轉折有過程</b>：由「以為它快死」到「後來才知道」，不是一眼頓悟。</li><li><b>感悟具體</b>：落到「不要先放棄」這個行動，不喊口號。</li></ol></div>`},
{id:"n-chi-persist",s:"chi",kind:"示範段落",title:"論堅持（議論文辯證式論點組）",src:"Claude 撰寫的示範，論點組取自你筆記 2.1",
 html:`<p class="lead">示範：三個分論點有轉折，每段「論點 → 論據 → 分析 → 扣題」。</p>
<div class="zh"><p><mark>堅持的價值，在於讓微小的努力隨時間累積。</mark>徐夢桃四度出戰冬奧，期間屢受膝傷、多次手術，曾一度與獎牌無緣；然而她沒有離開賽場，終在二〇二二年北京冬奧奪得自由式滑雪女子空中技巧金牌。可見成功從不是一次衝刺，而是無數次跌倒後仍願意站起來的累積。</p>
<p><mark>然而，堅持不等於固執。</mark>方向錯了，愈是硬撐，只會走得愈遠。季羨林筆下的絲瓜，細秧沒有硬扛懸空的重量，而是讓大瓜平躺在窗台上。這不是退縮，而是懂得調整的智慧：真正有力量的堅持，懂得因時制宜。</p>
<p><mark>所以，真正的堅持，是在調整中守住初心。</mark>方法可以變，目標卻不輕易放棄。正如溫書時，一種方法行不通便換另一種，但「把這一課弄懂」的決心不變，這才是堅持最成熟的模樣。</p></div>
<div class="pat"><h3>可以學甚麼</h3><ol class="ins"><li><b>辯證式</b>：肯定 → 然而 → 所以，考官最想見的思辨。</li><li><b>一個例子講透</b>：每段只用一個論據，分析比例子長。</li><li><b>結論回到自身</b>：以溫書作結，不喊口號。</li></ol></div>`},
{id:"n-chi-lines",s:"chi",kind:"好句集",title:"描寫與開頭結尾好句",src:"你嘅 DSE 中文寫作筆記 第三章",
 html:`<h3>細節描寫</h3><ol class="ins">
<li><b>神態</b>：老師用朱砂筆在我最得意的「捺」上<mark>畫了一個圈</mark>。</li>
<li><b>心理</b>：台下對手嘴角若有若無的冷笑<mark>像針一樣刺來</mark>。</li>
<li><b>五感</b>：新葉嫩黃綠，邊緣<mark>裹着一層透明薄衣</mark>；葉面光滑得像塗了一層蠟；聞起來有淡淡清香，像剛洗過的衣服。</li>
<li><b>量化</b>：每週都向外伸展十多厘米，比上週多了三片新葉。</li></ol>
<h3>通感</h3><ol class="ins">
<li>細雨輕拂過城市的每一條脈絡，<mark>宛如指尖在鋼琴鍵上跳躍而出的樂章</mark>。（觸覺 → 聽覺）</li>
<li>數學的苦，<mark>被一顆薄荷糖中和了</mark>。（味覺 → 精神）</li>
<li>熱水袋的溫度，<mark>從腳踝一直暖到心尖</mark>。（觸覺 → 情感）</li></ol>
<h3>開頭</h3><ol class="ins">
<li><b>細節／場景式</b>：墨汁彷彿浸入了指紋深處，<mark>指尖的黑色半月洗了又洗，依然頑固</mark>。</li>
<li><b>比喻式</b>：青春是一劑繞人心弦的香。前調是酸澀的檸檬清香，中調是苦澀的濃茶醇香，尾調是甜蜜的莓果芳香。</li>
<li><b>開門見山</b>：牆角那株曾經枯萎卻再度盛開的小花告訴我，這段旅程還不是終點，請微笑，繼續前行。</li></ol>
<h3>結尾</h3><ol class="ins">
<li><b>細節呼應</b>：現在每次經過石縫，我都會輕輕碰一碰牽牛花的卷鬚，<mark>它還是會緊緊纏上來</mark>，就像它當初抓住欄杆那樣，牢牢抓住屬於自己的希望。</li>
<li><b>首尾呼應</b>：「我期待一次無聲的花開。」→「我期待的也<mark>不僅</mark>是那一次無聲的花開。」</li>
<li><b>反問收束</b>：誰的青春不迷茫？誰的青春裏沒下過雨？<mark>與其仰望他人的星光，不如活成自己的太陽。</mark></li></ol>`},
{id:"n-chi-themes",s:"chi",kind:"素材",title:"生活素材與托物言志物象",src:"你嘅 DSE 中文寫作筆記 5.2、5.3",
 html:`<p class="lead">每個素材記住一個打動人的細節，再預備兩個立意。</p>
<h3>生活素材</h3><ol class="ins">
<li><b>苦練書法</b>：指尖洗不掉的黑色半月；比賽時窗外麻雀歪頭，心靜下來 → <mark>磨練精進／那一刻豁然開朗</mark></li>
<li><b>烘焙焦蛋糕</b>：母親切掉焦殼：「嗯，底味不錯！」 → <mark>失敗中的親情鼓勵</mark></li>
<li><b>陪母親輸液</b>：把熱奶茶塞進她沒打針的手 → <mark>角色轉換；看見親人的脆弱</mark></li>
<li><b>誤會好友偷筆</b>：筆原來夾在字典裏；她遞來桂花糕 → <mark>輕率猜疑的代價；寬容</mark></li>
<li><b>陶器燒裂</b>：老師傅把濕陶泥揉進裂紋：「裂痕是陶器的年輪」 → <mark>殘缺之美</mark></li>
<li><b>街角早餐攤</b>：敞開的零錢盒讓客人自己找贖 → <mark>信任；市井的溫度</mark></li>
<li><b>暴雨中的外賣員</b>：雨衣裹着保溫箱，自己卻濕透 → <mark>平凡人的光</mark></li>
<li><b>母親手寫食譜</b>：「一塊掌心大小的牛油」「火候要心靜」 → <mark>愛的「量詞」</mark></li></ol>
<h3>托物言志：小眾立意</h3><ol class="ins">
<li><b>殘荷</b>：葉枯莖挺，根在淤泥積蓄力量 → <mark>接納不完美</mark></li>
<li><b>竹</b>：根先在地下蔓延，之後快速長高 → <mark>緩慢是沉澱</mark></li>
<li><b>苔蘚</b>：個體極小，成片時保持水土 → <mark>微小不等於無用</mark></li>
<li><b>曇花</b>：漫長等待，只開數小時 → <mark>等待是主動的積蓄</mark></li>
<li><b>蒲公英</b>：種子等合適的風 → <mark>把握時機，不盲動</mark></li>
<li><b>石縫草</b>：壓住它的碎石反成了樓梯 → <mark>困境可以轉化為階梯</mark></li></ol>
<p class="alt">考場作文 ＝ 三成素材 ＋ 七成立意。</p>`},
{id:"n-chi-imagery",s:"chi",kind:"速查",title:"古詩詞意象速查",src:"你嘅 DSE 中文寫作筆記 第六章",
 html:`<ol class="ins">
<li><b>酒</b>：豪情、愁悶 —— <mark>抽刀斷水水更流，舉杯消愁愁更愁</mark>。（李白）</li>
<li><b>柳</b>：離別（諧音「留」）—— 此夜曲中聞折柳，何人不起故園情。（李白）</li>
<li><b>月</b>：思鄉、念親 —— <mark>明月幾時有，把酒問青天</mark>。（蘇軾）</li>
<li><b>流水</b>：時光流逝 —— 逝者如斯夫，不捨晝夜。（《論語》）</li>
<li><b>斜陽</b>：淒涼、蒼茫 —— 大漠孤煙直，長河落日圓。（王維）</li>
<li><b>浮雲</b>：漂泊的遊子 —— 浮雲遊子意，落日故人情。（李白）</li>
<li><b>落花</b>：青春易逝／奉獻 —— 無可奈何花落去，似曾相識燕歸來。（晏殊）</li>
<li><b>舟</b>：離情、愁苦 —— <mark>只恐雙溪舴艋舟，載不動許多愁</mark>。（李清照）</li>
<li><b>鴻雁</b>：書信、思鄉 —— 鄉書何處達？歸雁洛陽邊。（王灣）</li></ol>`},
{id:"n-chi-check",s:"chi",kind:"清單",title:"避坑清單＋考場檢查表",src:"你嘅 DSE 中文寫作筆記 第七章",
 html:`<h3>最常見失分位</h3><ol class="ins">
<li><mark>辭藻堆砌</mark>：一段三個排比加五個比喻，內容反而空洞。</li>
<li><mark>口號式結尾</mark>：「作為新時代青少年……」改成具體反思。</li>
<li><mark>頓悟太快</mark>：見到一棵草就明白人生道理，要有觀察和心理過程。</li>
<li><mark>例子只點名不分析</mark>：一個例子講透。</li>
<li><mark>結尾加入新特質</mark>：正文寫「認真」，結尾不要變成「認真又謙虛」。</li>
<li><mark>素材失實</mark>：不要自己作數字、作對白。</li></ol>
<h3>交卷前檢查</h3><ol class="ins">
<li>題目關鍵字在開頭及結尾都出現？中心一句話講得出？</li>
<li>分論點之間有遞進或轉折？每個例子之後有分析？</li>
<li>重點段放慢寫，有神態、動作、語言、心理細節？</li>
<li>情感轉折處有景物烘托或關鍵物件？</li>
<li>「亮句」只有 2 至 3 處？</li>
<li>結尾獨立成段，用細節呼應開頭，沒有加入新內容？</li></ol>`}
);

/* ---------- TED Talks (Read tab, English) ---------- */
(function(){
function T(id,slug,title,speaker,themes,summary,vocab,use){
  return {id:id,s:"eng",kind:"TED Talk",ted:slug,title:title,src:speaker+" · "+themes,
   html:`<h3>What it's about</h3><p>${summary}</p>
<h3>Useful words for this topic</h3><ol class="ins">${vocab.map(v=>`<li><mark>${v[0]}</mark>: ${v[1]}</li>`).join("")}</ol>
<h3>Use it in DSE</h3><ol class="ins">${use.map(u=>`<li>${u}</li>`).join("")}</ol>
<div class="pat"><h3>How to listen</h3><ol class="ins"><li>First time: just listen for the main idea.</li><li>Second time: turn on English subtitles and pause to note 3 new phrases.</li><li>Shadowing: replay one minute and say it together with the speaker, copying the stress and pauses.</li></ol></div>`};
}
window.PD_NOTES.push(
T("ted-robinson","sir_ken_robinson_do_schools_kill_creativity","Do schools kill creativity?","Ken Robinson","Education",
 "Robinson argues that schools rank subjects in a strict order, with maths and languages at the top and the arts at the bottom, and that this teaches children to fear being wrong. He believes creativity should be treated as seriously as literacy, and that many talented people are written off because their gifts do not fit the exam system.",
 [["stigmatize mistakes","treat mistakes as shameful"],["a hierarchy of subjects","a ranking of school subjects by importance"],["educate people out of their creative capacities","make them lose creativity through schooling"],["squander talent","waste ability"],["rethink the fundamental principles","change the basic ideas"]],
 ["Writing: \"Hong Kong's exam-oriented system stifles creativity.\" Discuss.","Speaking: Should arts subjects be compulsory in senior secondary school?","Link to your notes: spoon-feeding, pressure-cooker, high-stakes education system."]),
T("ted-duckworth","angela_lee_duckworth_grit_the_power_of_passion_and_perseverance","Grit: the power of passion and perseverance","Angela Lee Duckworth","Success, motivation",
 "After teaching maths, Duckworth noticed that the most successful students were not always the most talented. Her research suggests that grit, meaning passion and perseverance for long-term goals, predicts success better than talent alone, and she points to a growth mindset as one way to build it.",
 [["grit","passion and perseverance for long-term goals"],["stamina","the ability to keep going for a long time"],["a marathon, not a sprint","a long effort, not a short one"],["persevere","keep trying despite difficulty"],["setbacks","problems that delay progress"]],
 ["Writing: Is talent or hard work more important for success?","Chinese writing link: 堅持 (徐夢桃) works as an argument in both languages.","Speaking: How can schools help students cope with failure?"]),
T("ted-mcgonigal","kelly_mcgonigal_how_to_make_stress_your_friend","How to make stress your friend","Kelly McGonigal","Stress, mental health",
 "McGonigal, a health psychologist, explains that how we think about stress changes how our body reacts to it. People who see their racing heart as preparing them for a challenge cope better, and reaching out to others when stressed builds resilience.",
 [["resilience","the ability to recover from difficulty"],["a stress response","the body's reaction to pressure"],["rise to the challenge","deal successfully with a difficult situation"],["reach out to","contact someone for help or support"],["harmful / detrimental to","causing damage to"]],
 ["Writing: How can teenagers manage academic stress? (Link: buckled under pressure, mental anguish)","Speaking: Should schools provide more mental health support?","Use \"bears witness to\" and \"it is little wonder that\" from your notes."]),
T("ted-dweck","carol_dweck_the_power_of_believing_that_you_can_improve","The power of believing that you can improve","Carol Dweck","Learning, mindset",
 "Dweck describes a school that gives the grade \"Not Yet\" instead of a fail, showing students they are on a learning curve. She compares a growth mindset, where ability can be developed, with a fixed mindset, and suggests praising effort and strategies rather than intelligence.",
 [["growth mindset","the belief that ability can improve with effort"],["fixed mindset","the belief that ability cannot change"],["on a learning curve","still in the process of learning"],["praise the process","praise effort and strategy, not talent"],["run from difficulty","avoid challenges"]],
 ["Writing: Should schools stop ranking students?","Speaking: Is praise good or bad for students?","Pair with Duckworth's talk as two pieces of evidence for one argument."]),
T("ted-urban","tim_urban_inside_the_mind_of_a_master_procrastinator","Inside the mind of a master procrastinator","Tim Urban","Time management",
 "Urban uses funny characters to explain procrastination: a Rational Decision-Maker, an Instant Gratification Monkey that wants easy fun, and a Panic Monster that only wakes up near a deadline. He warns that the worst procrastination happens where there are no deadlines at all.",
 [["procrastinate","delay doing something"],["instant gratification","wanting pleasure immediately"],["looming deadline","a deadline that is coming soon"],["put something on the back burner","delay dealing with it (from your notes)"],["self-discipline","the ability to control yourself"]],
 ["Writing: Write a letter giving advice to a classmate who leaves revision to the last minute.","Speaking: Does social media make teenagers less productive?","Use \"a prerequisite for\" from your notes: Self-discipline is a prerequisite for academic success."]),
T("ted-turkle","sherry_turkle_connected_but_alone","Connected, but alone?","Sherry Turkle","Technology, relationships",
 "Turkle argues that devices let us be together physically while our attention is elsewhere. She says we are swapping real conversation for quick connection, expecting more from technology and less from each other, and she suggests creating device-free spaces and valuing solitude.",
 [["alone together","with others but not really engaging with them"],["conversation vs connection","deep talk vs quick messages"],["device-free spaces","places where phones are not used"],["solitude","being alone in a healthy, reflective way"],["erode","slowly weaken"]],
 ["Writing: Social media does more harm than good to friendships. Do you agree?","Speaking: Should schools ban phones during lunch?","Link to your notes: netizens, offensive remarks, the lasting damage they inflict."]),
T("ted-adichie","chimamanda_ngozi_adichie_the_danger_of_a_single_story","The danger of a single story","Chimamanda Ngozi Adichie","Culture, stereotypes",
 "The Nigerian novelist explains how hearing only one story about a people or a place creates stereotypes. She shares how her childhood reading and other people's assumptions about Africa showed her that stereotypes are not always untrue, but they are incomplete.",
 [["stereotype","a fixed, oversimplified idea about a group"],["incomplete","missing important parts"],["empathy","understanding how others feel"],["a single story","one narrow version of a person or place"],["misconception","a wrong belief (your notes: deep-rooted misconception)"]],
 ["Writing: How can the media give a fairer picture of other cultures?","Speaking: How do social media algorithms create a single story?","SBA link: discussing a character's background and how others see them."]),
T("ted-treasure","julian_treasure_how_to_speak_so_that_people_want_to_listen","How to speak so that people want to listen","Julian Treasure","Speaking skills",
 "Treasure lists habits that make people stop listening, such as gossip, judging, negativity and complaining. He then suggests a more powerful way of speaking built on honesty, authenticity, integrity and love, and shows how to use your voice through pace, pitch, volume and pauses.",
 [["authenticity","being true to yourself"],["integrity","being honest and keeping your word"],["prosody","the rise and fall of your voice"],["pace","speed of speaking"],["pause for effect","stop briefly to make a point stronger"]],
 ["Best for Paper 4 and your SBA presentation: copy his pace and pauses.","Practice: record yourself for one minute and check pace, pitch and pauses.","Useful frame: First, … Second, … Finally, …"])
);
})();

/* ---------- More TED Talks, January 2027 ---------- */
(function(){
function T(id,slug,title,speaker,themes,summary,vocab,use){
  return {id:id,s:"eng",kind:"TED Talk",ted:slug,title:title,src:speaker+" · "+themes,
   html:`<h3>What it's about</h3><p>${summary}</p>
<h3>Useful words for this topic</h3><ol class="ins">${vocab.map(v=>`<li><mark>${v[0]}</mark>: ${v[1]}</li>`).join("")}</ol>
<h3>Use it in DSE</h3><ol class="ins">${use.map(u=>`<li>${u}</li>`).join("")}</ol>
<div class="pat"><h3>How to listen</h3><ol class="ins"><li>First time: just listen for the main idea.</li><li>Second time: turn on English subtitles and pause to note 3 new phrases.</li><li>Shadowing: replay one minute and say it together with the speaker, copying the stress and pauses.</li></ol></div>`};
}
window.PD_NOTES.push(
T("ted-cutts","matt_cutts_try_something_new_for_30_days","Try something new for 30 days","Matt Cutts","Habits, goals",
 "Cutts chose small challenges and did each one for 30 days, such as taking a photo every day or giving up sugar. He found that the time became more memorable and his confidence grew. His point is that small changes are easier to keep than big ones.",
 [["form a habit","do something until it becomes automatic"],["a sustainable change","a change you can keep up"],["step out of your comfort zone","try something that feels unfamiliar"],["give something up","stop doing or having it"],["a sense of achievement","the good feeling after succeeding"]],
 ["Writing: a speech to junior students about starting a good habit.","Speaking: Should schools run a 30-day challenge? Which one would you choose?","Try it yourself: 30 days of the night card, then write about it."]),
T("ted-sivers","derek_sivers_how_to_start_a_movement","How to start a movement","Derek Sivers","Leadership, teamwork",
 "Sivers shows a video of one man dancing alone in a field until others join him. He says the first follower is the one who turns a lone person into a leader, so we should value the people who have the courage to follow and support a good idea.",
 [["the first follower","the first person who joins in"],["gain momentum","become stronger and faster"],["face ridicule","be laughed at"],["a tipping point","the moment when a small change becomes a big one"],["take the initiative","act first without being told"]],
 ["Writing: What makes a good leader? Use the first follower as a fresh example.","Speaking: How can a club attract more members?","You can link it to your own team experience, such as your first aid team."]),
T("ted-stjohn","richard_st_john_8_secrets_of_success","8 secrets of success","Richard St. John","Success, motivation",
 "After years of interviews with successful people, St. John sums up what they have in common in eight ideas: passion, hard work, being good at something through practice, focus, pushing yourself, serving others, ideas and persistence. Luck and intelligence are not on his list.",
 [["the key to success","the most important reason for success"],["persist","keep going in spite of problems"],["push yourself","make yourself try harder"],["serve others","do something of value for other people"],["innate ability","ability you are born with"]],
 ["Writing: Is success more about effort or luck?","Speaking: Which of the eight matters most for students? Rank your top three.","Pair it with Duckworth's talk on grit."]),
T("ted-walker","matt_walker_sleep_is_your_superpower","Sleep is your superpower","Matt Walker","Health, sleep",
 "Walker, a sleep scientist, explains what sleep does for learning, memory and the immune system, and what goes wrong when we do not get enough. His practical advice is to keep regular sleeping hours and a cool bedroom.",
 [["sleep deprivation","not getting enough sleep"],["consolidate memory","make memories stronger and more stable"],["the immune system","the body's defence against disease"],["a detrimental effect on","a harmful effect on"],["burn the midnight oil","study or work late into the night"]],
 ["Writing: Should schools in Hong Kong start later?","Speaking: Why do so many teenagers sleep too little? What can be done?","In an essay, use the general idea. Do not quote a number unless you are sure of it."]),
T("ted-suzuki","wendy_suzuki_the_brain_changing_benefits_of_exercise","The brain-changing benefits of exercise","Wendy Suzuki","Health, exercise",
 "Suzuki, a neuroscientist, noticed that her own mood and attention improved when she began to exercise regularly. She explains that exercise can lift your mood at once, and that regular exercise helps protect the brain from diseases such as Alzheimer's.",
 [["boost your mood","make you feel happier"],["a sedentary lifestyle","a way of life with too much sitting"],["cognitive function","thinking, memory and attention"],["long-lasting benefits","good effects that stay for a long time"],["regular exercise","exercise done often, on fixed days"]],
 ["Writing: Should schools give more time to PE lessons?","Speaking: How can busy students stay active?","Use it against the argument that PE takes time away from studying."]),
T("ted-winch","guy_winch_why_we_all_need_to_practice_emotional_first_aid","Why we all need to practise emotional first aid","Guy Winch","Mental health",
 "Winch, a psychologist, points out that we look after a cut at once but ignore emotional pain such as loneliness, failure or rejection. He suggests emotional hygiene: notice when you are hurt, stop going over it again and again, and treat yourself as kindly as you would treat a friend.",
 [["emotional hygiene","caring for your feelings every day"],["rejection","being refused or not accepted"],["dwell on something","keep thinking about something bad"],["self-esteem","how much you value yourself"],["seek support","ask for help"]],
 ["Writing: a letter to the principal suggesting a mental health week.","Speaking: Why is it easier to talk about physical illness than mental health?","Good contrast to use: we treat the body but neglect the mind."]),
T("ted-waldinger","robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness","What makes a good life?","Robert Waldinger","Happiness, relationships",
 "Waldinger directs a study of adult life that had run for 75 years when he gave this talk. Its message is that good relationships, rather than money or fame, keep us happier and healthier. Quality matters more than the number of friends.",
 [["social connections","relationships with other people"],["the quality of relationships","how good and close they are"],["isolated","alone and without contact"],["material wealth","money and possessions"],["stand the test of time","stay good for many years"]],
 ["Writing: Does money bring happiness?","Speaking: Do teenagers spend enough time with their families?","Strong evidence for any topic on family, friendship or the elderly."]),
T("ted-cain","susan_cain_the_power_of_introverts","The power of introverts","Susan Cain","Personality, school",
 "Cain says schools and offices are designed for people who enjoy talking and working in groups, so quiet people are made to feel that something is wrong with them. She argues that many good ideas come from thinking alone, and asks for more freedom, privacy and time to think.",
 [["an introvert","a person who gains energy from quiet time"],["outgoing","friendly and confident with people"],["solitude","being alone, in a good way"],["group work","working with others on a task"],["a stigma","a feeling of shame that society attaches to something"]],
 ["Writing: Is group work the best way to learn?","Speaking: Should class participation count towards students' marks?","Careful: she is not against group work. She wants a better balance."]),
T("ted-stuart","tristram_stuart_the_global_food_waste_scandal","The global food waste scandal","Tristram Stuart","Environment, food",
 "Stuart looks in the bins behind shops and farms and finds huge amounts of good food thrown away, often only because of its shape or size. He asks businesses to waste less and the public to demand change, and says food that people can't eat can feed animals.",
 [["food waste","food that is thrown away"],["cosmetic standards","rules about how food should look"],["edible","safe to eat"],["surplus food","food that is left over"],["hold companies accountable","make companies responsible for what they do"]],
 ["Writing: a proposal to cut food waste in the school canteen.","Speaking: Who should do more about food waste, restaurants or customers?","Pair it with your sample essay on food warning labels."]),
T("ted-wijsen","melati_and_isabel_wijsen_our_campaign_to_ban_plastic_bags_in_bali","Our campaign to ban plastic bags in Bali","Melati and Isabel Wijsen","Environment, youth",
 "Two teenage sisters explain how they tried to rid their island of plastic bags. They collected signatures, organised beach clean-ups and finally persuaded the governor to commit to a Bali without plastic bags. They show that young people do not have to wait until they grow up to make a difference.",
 [["launch a campaign","start organised action for a cause"],["sign a petition","add your name to a formal request"],["single-use plastic","plastic used once and thrown away"],["raise awareness","make more people know about a problem"],["make a difference","cause a real improvement"]],
 ["Writing: a speech encouraging students to join a green campaign.","Speaking: Can teenagers really change government policy?","A good model for you: two young speakers with clear, steady voices."]),
T("ted-thunberg","greta_thunberg_the_disarming_case_to_act_right_now_on_climate_change","The disarming case to act right now on climate change","Greta Thunberg","Environment, youth",
 "Thunberg, who started a school strike outside the Swedish parliament, asks why people say climate change is urgent but carry on as before. She argues that we already have the facts and the solutions. What is missing is action.",
 [["climate crisis","the serious danger from climate change"],["take immediate action","act at once"],["turn a blind eye to","pretend not to notice"],["carbon emissions","carbon dioxide released into the air"],["future generations","people who will live after us"]],
 ["Writing: Is it right for students to miss school to protest?","Speaking: What can one person do about climate change?","Notice her short sentences and pauses. Copy them in your SBA."]),
T("ted-pariser","eli_pariser_beware_online_filter_bubbles","Beware online \"filter bubbles\"","Eli Pariser","Technology, media",
 "Pariser explains that websites choose what we see from what we clicked before. Two people can search for the same words and get different results. We end up in a bubble of things we already like, and miss facts and opinions that might challenge us.",
 [["a filter bubble","seeing only what matches your own views"],["an algorithm","a set of rules a computer follows"],["tailored to","made to suit a particular person"],["a balanced view","an opinion that considers all sides"],["biased","unfairly favouring one side"]],
 ["Writing: Is social media a reliable source of news?","Speaking: How can students check whether news is true?","Useful for media literacy questions in English and in CSD."]),
T("ted-harris","tristan_harris_how_a_handful_of_tech_companies_control_billions_of_minds_every_day","How tech companies control billions of minds","Tristan Harris","Technology, attention",
 "Harris, who used to work at Google, describes how apps compete for our attention with notifications, streaks and autoplay. He asks for technology that helps people spend time in the way they really want. The full title is \"How a handful of tech companies control billions of minds every day\".",
 [["compete for attention","try to win people's interest"],["addictive","making you want more and more"],["manipulate","control in a clever, unfair way"],["a notification","a message alert on your phone"],["persuasive design","design that pushes you to act"]],
 ["Writing: Should phones be banned in schools?","Speaking: Whose fault is phone addiction, users or companies?","Pair it with Turkle's talk for two sides of one topic."]),
T("ted-khan","sal_khan_how_ai_could_save_not_destroy_education","How AI could save (not destroy) education","Sal Khan","Technology, education",
 "Khan, founder of Khan Academy, believes AI can give every student a personal tutor and every teacher an assistant. In his examples, the AI does not give the answer. It asks questions so that the student works it out.",
 [["a personal tutor","a teacher for one student"],["artificial intelligence","computer systems that can do tasks needing human thinking"],["bridge the gap","reduce the difference between two groups"],["safeguards","rules that prevent harm"],["a double-edged sword","something with both good and bad effects"]],
 ["Writing: Should students be allowed to use AI for homework?","Speaking: Can AI replace teachers?","Ask yourself who benefits: he runs an education company. That is a good point for a balanced argument."]),
T("ted-headlee","celeste_headlee_10_ways_to_have_a_better_conversation","10 ways to have a better conversation","Celeste Headlee","Speaking skills",
 "Headlee, a radio host, gives ten simple rules. They include: do not multitask, ask open questions, say so when you don't know, don't compare your experience with theirs, keep it short, and above all, listen.",
 [["an open-ended question","a question that needs more than yes or no"],["multitask","do several things at once"],["go off on a tangent","move away from the topic"],["be brief","use few words"],["an attentive listener","someone who listens carefully"]],
 ["Paper 4: choose two of her rules and use them in your next group discussion.","Speaking: Has texting made us worse at talking?","Useful move: \"That's interesting. What makes you think so?\""]),
T("ted-doudna","jennifer_doudna_how_crispr_lets_us_edit_our_dna","How CRISPR lets us edit our DNA","Jennifer Doudna","Science, ethics",
 "Doudna helped to invent CRISPR-Cas9, a tool for changing DNA at a chosen place. It may treat genetic diseases, but it could also be used to create \"designer babies\". She asks scientists to pause and discuss what should be allowed.",
 [["genetic disease","an illness caused by a change in the genes"],["edit genes","change particular pieces of DNA"],["ethical concerns","worries about right and wrong"],["a breakthrough","an important new discovery"],["play God","take control of things people think humans shouldn't"]],
 ["Writing: Should parents be allowed to choose their baby's features?","Speaking: Who should decide the limits of gene editing?","Good listening practice for science words. The mechanism of CRISPR is extra reading, not something to memorise for Biology."]),
T("ted-verghese","abraham_verghese_a_doctor_s_touch","A doctor's touch","Abraham Verghese","Medicine, care",
 "Verghese, a doctor and writer, worries that doctors now look at the computer more than at the patient. He says examining a patient by hand is more than a way to find illness. It builds trust and tells the patient that someone cares.",
 [["a physical examination","a doctor checking the patient's body"],["bedside manner","how a doctor treats patients"],["compassion","caring about someone who suffers"],["build trust","make someone believe in you"],["over-reliance on technology","depending on machines too much"]],
 ["Writing: What makes a good doctor?","Speaking: Would you trust a robot doctor?","Worth keeping for later: it gives you something real to say about why you want to study medicine."]),
T("ted-yousafzai","ziauddin_yousafzai_my_daughter_malala","My daughter, Malala","Ziauddin Yousafzai","Education, equality",
 "The father of Malala explains how girls in many societies are taught to be quiet and obedient. He sent his daughter to school and encouraged her to speak. When people ask what he did, he says it is what he did not do: he did not clip her wings.",
 [["gender equality","equal rights for men and women"],["the right to education","being allowed to go to school"],["clip someone's wings","limit someone's freedom"],["obedient","doing what you are told"],["empower","give someone the power to act"]],
 ["Writing: How can parents help their children succeed?","Speaking: Is there still gender inequality in Hong Kong?","\"Clip her wings\" is a lovely phrase to borrow for essays about strict parents."])
);
/* theme and length, used by the contents list */
const M={"ted-cutts":["Short talks",3],"ted-sivers":["Short talks",3],"ted-stjohn":["Short talks",3],"ted-duckworth":["Short talks",6],
"ted-robinson":["School and learning",19],"ted-dweck":["School and learning",10],"ted-urban":["School and learning",14],"ted-khan":["School and learning",15],"ted-yousafzai":["School and learning",16],
"ted-mcgonigal":["Health and happiness",14],"ted-walker":["Health and happiness",19],"ted-suzuki":["Health and happiness",13],"ted-winch":["Health and happiness",17],"ted-waldinger":["Health and happiness",13],"ted-verghese":["Health and happiness",18],
"ted-turkle":["Technology and media",19],"ted-pariser":["Technology and media",9],"ted-harris":["Technology and media",17],"ted-doudna":["Technology and media",16],
"ted-stuart":["Environment",14],"ted-wijsen":["Environment",11],"ted-thunberg":["Environment",11],
"ted-treasure":["Speaking and people",10],"ted-headlee":["Speaking and people",11],"ted-cain":["Speaking and people",19],"ted-adichie":["Speaking and people",18]};
window.PD_NOTES.forEach(n=>{if(M[n.id]){n.theme=M[n.id][0];n.min=M[n.id][1]}});
})();
