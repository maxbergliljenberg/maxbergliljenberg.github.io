const projectData = {

    "datakvalitet": {

        title: "Datakvalitet inom materialflöden",
        category: "BUSINESS INTELLIGENCE · LOGISTIK",
        description: "Undersökning av datakvalitet och tillförlitlighet i verksamhetsuppföljning inom industriell internlogistik.",
        status: "Pågående examensarbete inom Business Intelligence",

        sections: [
            {
                title: "Bakgrund och syfte",
                text: "Examensarbetet undersöker hur uteblivna registreringar inom interna materialflöden kan påverka datakvaliteten och tillförlitligheten i BI-baserade analyser och nyckeltal."
            },
            {
                title: "Metod",
                text: "Studien bygger huvudsakligen på kvantitativ analys av historiska registreringsdata. Genom sekvensanalys jämförs registrerade materialförflyttningar med förväntade materialvägar. Semistrukturerade intervjuer kompletterar den kvantitativa analysen."
            },
            {
                title: "Analysområden",
                text: "Analysen fokuserar på möjliga uteblivna registreringar, ofullständiga materialkedjor, registreringsavvikelser och deras potentiella påverkan på verksamhetens aktivitetsmått."
            },
            {
                title: "Projektstatus",
                text: "Materialvägar och registreringspunkter har kartlagts och intervjuer har genomförts. Den fortsatta dataanalysen och bedömningen av påverkan på nyckeltalen återstår."
            },
            {
                title: "Sekretess",
                text: "Interna data, företagsspecifika resultat och identifierare publiceras inte i denna portfolio."
            }
        ],

        tags: [
            "Datakvalitet", "Business Intelligence",
            "Logistik", "Sekvensanalys",
            "Kvantitativ analys", "Excel", "Power BI"
        ]
    },

    sql: {

    title: "SQL – Kund-, produkt- och orderanalys",

    category: "DATABASER · SQL · DATAANALYS",

    description: "Analys av affärsdata i relationsdatabaser med fokus på kundanalys, produktsegmentering, orderuppföljning och framtagning av verksamhetsnära beslutsunderlag.",

    status: "Individuellt utbildningsprojekt",

    sections: [

        {
            title: "Bakgrund och syfte",

            text: "Syftet med projektet var att använda SQL och relationsdatabaser för att extrahera, bearbeta och analysera affärsrelaterad information. Genom sju praktiska analysuppgifter undersökte jag hur data om kunder, produkter, anställda och ordrar kan kombineras och omvandlas till användbara beslutsunderlag."
        },

        {
            title: "Datamodell",

            text: "Analysen utgick från fyra relaterade tabeller: customers, products, employees och orders. Genom gemensamma identifierare, såsom customer_id, product_id och employee_id, kunde information från flera tabeller kombineras för att skapa en sammanhängande bild av verksamhetens orderflöden."
        },

        {
            title: "Databearbetning och filtrering",

            text: "Jag använde SELECT, DISTINCT, WHERE och ORDER BY för att extrahera, filtrera och strukturera relevant information. Arbetet omfattade identifiering av unika produkter samt filtrering baserad på försäljningspris, produktspecifikationer, produktkategorier, orderstatus och datumintervall."
        },

        {
            title: "Kombinering av datakällor",

            text: "Med INNER JOIN och LEFT JOIN kombinerade jag information från olika tabeller i relationsdatabasen. En av analysuppgifterna innebar att sammanföra samtliga fyra tabeller för att identifiera avbrutna ordrar under 2024 tillsammans med information om kund, ansvarig säljare, produkt och orderdatum."
        },

        {
            title: "Produktsegmentering",

            text: "Genom CASE WHEN arbetade jag med regelbaserad klassificering av produkter i olika prissegment. Syftet var att skapa en ny analysdimension baserad på produkternas försäljningspris, vilket möjliggör jämförelser mellan olika delar av ett produktsortiment."
        },

        {
            title: "Order- och marknadsanalys",

            text: "Med hjälp av GROUP BY, COUNT och ORDER BY sammanställde jag antalet ordrar per land och anställd. Analysen demonstrerade hur SQL kan användas för att identifiera geografiska skillnader i ordervolymer och följa upp hur ordrar fördelas mellan olika medarbetare."
        },

        {
            title: "Operativ uppföljning",

            text: "Jag analyserade även de senaste tio ordrarna genom att kombinera orderinformation med kunduppgifter, sortera efter orderdatum och begränsa resultatet med LIMIT. Detta illustrerar hur SQL kan användas för löpande uppföljning och framtagning av relevant operativ information."
        },

        {
            title: "Affärsnytta",

            text: "Projektet visar hur information i relationsdatabaser kan användas för att följa upp ordervolymer, analysera geografiska marknader, segmentera produkter och identifiera avvikelser i orderflöden. SQL utgör därmed en viktig grund för ekonomisk uppföljning, rapportering och utveckling av Business Intelligence-lösningar."
        },

        {
            title: "Resultat och lärdomar",

            text: "Genom projektet utvecklade jag min förståelse för hur strukturerad affärsdata kan extraheras, kombineras och analyseras med SQL. Jag fick även erfarenhet av hur val av tabellkopplingar, grupperingar och filter påverkar analysresultatet och hur affärsfrågor kan översättas till konkreta databasfrågor."
        }

    ],

    tags: [
        "SQL",
        "Relationsdatabaser",
        "SELECT",
        "INNER JOIN",
        "LEFT JOIN",
        "GROUP BY",
        "COUNT",
        "CASE WHEN",
        "Databearbetning",
        "Kundanalys",
        "Produktsegmentering",
        "Orderanalys"
    ]

},

    traningsapp: {

    title: "Träningsapp – Budgetoptimering och användartillväxt",

    category: "BUSINESS ANALYTICS · OPTIMERING · STATISTIK",

    description: "Utveckling av ett analytiskt beslutsunderlag för marknadsföringsbudget och användartillväxt genom regressionsanalys, matematisk optimering och Monte Carlo-simulering.",

    status: "Individuellt utbildningsprojekt",

    sections: [

        {
            title: "Bakgrund och affärsproblem",

            text: "Projektet utgick från ett fiktivt företag som erbjuder en digital träningsapplikation. Företaget stod inför ett beslut om hur stor marknadsföringsbudget som krävdes för att säkerställa tillräcklig användartillväxt, samtidigt som kostnaderna skulle hållas nere."
        },

        {
            title: "Syfte",

            text: "Syftet var att utveckla ett beslutsunderlag som identifierar den lägsta möjliga marknadsföringsbudgeten för att uppnå minst 100 nya användare under kommande period, inom en maximal budget på 14 000 kronor."
        },

        {
            title: "Regressionsanalys",

            text: "Jag genomförde en regressionsanalys för att undersöka sambandet mellan marknadsföringsbudget och antalet nya användare. Modellen uppvisade en korrelationskoefficient på 0,9947, en förklaringsgrad på 98,95 procent och ett standardfel på 3,12. Regressionsmodellen användes därefter som grund för optimeringen."
        },

        {
            title: "Budgetoptimering med Excel Solver",

            text: "Med hjälp av Excel Solver utvecklade jag en optimeringsmodell där målet var att minimera marknadsföringskostnaden under givna restriktioner. Modellen tog hänsyn till budgetbegränsningen, målet för användartillväxt och ett antagande om minskad marknadsföringseffekt vid budgetnedskärningar."
        },

        {
            title: "Monte Carlo-simulering",

            text: "För att undersöka hur osäkerhet kan påverka analysresultatet genomförde jag 1 000 Monte Carlo-simuleringar. Simuleringen utgick från tre konkurrensscenarier: låg, medelhög och hög konkurrens. Genom slumpmässiga variationer analyserades möjliga positiva och negativa effekter på användartillväxten."
        },

        {
            title: "Scenarioanalys och riskbedömning",

            text: "Simuleringen visade att konkurrenssituationen hade stor betydelse för det modellerade utfallet. Vid låg konkurrens var effekten övervägande positiv, medan hög konkurrens gav negativa utfall. Vid medelhög konkurrens varierade effekten omkring noll. Resultaten illustrerade betydelsen av att inkludera osäkerhet i ekonomiska beslutsmodeller."
        },

        {
            title: "Resultat och affärsnytta",

            text: "Genom att kombinera regressionsanalys, optimering och simulering skapade jag ett beslutsunderlag som både analyserar sambandet mellan marknadsföringskostnader och användartillväxt och belyser riskerna med olika förutsättningar. Metoderna kan användas inom budgetering, resursfördelning, marknadsföringsanalys och ekonomisk planering."
        },

        {
            title: "Modellens begränsningar",

            text: "Projektet baserades på fiktiva data och förenklade antaganden. Modellens höga förklaringsgrad ska därför inte betraktas som verifierad prognosprecision i en verklig verksamhet. För praktisk tillämpning skulle modellen behöva valideras med faktiska kampanjresultat, kunddata och historiska konverteringsgrader."
        },

        {
            title: "Lärdomar",

            text: "Projektet utvecklade min förståelse för hur statistiska och matematiska metoder kan kombineras med företagsekonomiska frågeställningar. Jag fick erfarenhet av att formulera optimeringsproblem, analysera osäkerhet och kritiskt bedöma vilka antaganden som ligger till grund för ett ekonomiskt beslutsunderlag."
        }

    ],

    tags: [
        "Excel",
        "Excel Solver",
        "Business Analytics",
        "Regressionsanalys",
        "Optimering",
        "Monte Carlo",
        "Scenarioanalys",
        "Statistik",
        "Riskbedömning",
        "Budgetering",
        "Företagsekonomi"
    ]

},

    "ames-housing": {

    title: "Ames Housing – Prediktiv modellering av bostadspriser",

    category: "MACHINE LEARNING · PREDIKTIV ANALYS · PYTHON",

    description: "Utveckling, optimering och jämförelse av regressionsmodeller för prediktion av bostadspriser genom maskininlärning, statistisk analys och systematisk modellutvärdering.",

    status: "Utbildningsprojekt i grupp",

    metrics: [
        {
            value: "2 930",
            label: "Observationer"
        },
        {
            value: "4",
            label: "Utvärderade modeller"
        },
        {
            value: "87,93 %",
            label: "Högsta R² på testdata"
        },
        {
            value: "14,2 %",
            label: "Minskning av RMSE mot baslinjen"
        }
    ],

    sections: [

        {
            title: "Bakgrund och syfte",

            text: "Projektets syfte var att undersöka hur maskininlärning och statistisk modellering kan användas för att prediktera bostadspriser. Vi jämförde traditionell linjär regression med två regulariserade regressionsmodeller och undersökte om en ensemblemodell kunde förbättra prediktionsförmågan ytterligare."
        },

        {
            title: "Datakälla",

            text: "Analysen baserades på Ames Housing-datasetet, som innehåller information om 2 930 bostadsförsäljningar i Ames, Iowa. Datamaterialet omfattade initialt 81 kolumner med information om bland annat boyta, byggnadsår, byggnadskvalitet, geografiskt område och försäljningspris."
        },

        {
            title: "Databearbetning",

            text: "Datamaterialet inspekterades med Pandas för att identifiera datatyper, saknade värden och variablernas statistiska egenskaper. Enligt uppgiftskraven exkluderades samtliga variabler som innehöll saknade värden. Identifieringsvariabeln PID exkluderades vid modelleringen, medan bostädernas försäljningspris, SalePrice, användes som målvariabel."
        },

        {
            title: "Explorativ dataanalys",

            text: "Explorativ dataanalys genomfördes på träningsdatan med hjälp av Pandas, Matplotlib och Seaborn. Genom histogram, spridningsdiagram och deskriptiv statistik undersökte vi prisfördelningar och samband mellan bostadspriser, boyta och byggnadskvalitet."
        },

        {
            title: "Tränings- och testdata",

            text: "Datamaterialet delades upp i 67 procent träningsdata och 33 procent testdata med ett fast slumpfrö för reproducerbarhet. Träningsdatan bestod av 1 963 observationer och testdatan av 967 observationer. Modellträning och hyperparameteroptimering genomfördes på träningsdatan, medan testdatan användes för slutlig jämförelse."
        },

        {
            title: "Maskininlärningspipeline",

            text: "Med hjälp av scikit-learn, Pipeline och ColumnTransformer skapade vi ett strukturerat flöde för datatransformering och modellträning. Numeriska variabler standardiserades i den linjära modellen och MinMax-skalades i Ridge- och Lasso-modellerna. Kategoriska variabler transformerades med One-Hot Encoding. Transformeringarna anpassades på träningsdata för att minska risken för informationsläckage."
        },

        {
            title: "Linjär regression",

            text: "En multipel linjär regressionsmodell användes som baslinje för att jämföra prestandan med de regulariserade modellerna. Modellen uppnådde ett R²-värde på 0,8360 och ett RMSE på 33 299 på testdatan."
        },

        {
            title: "Ridge-regression",

            text: "Ridge-regression implementerades med L2-regularisering för att begränsa regressionskoefficienternas storlek och minska modellens känslighet för multikollinearitet. Regulariseringsparametern optimerades med GridSearchCV och femfaldig korsvalidering. Modellen uppnådde ett R²-värde på 0,8767 och ett RMSE på 28 876."
        },

        {
            title: "Lasso-regression",

            text: "Lasso-regression implementerades med L1-regularisering, vilket möjliggör variabelselektion genom att vissa regressionskoefficienter sätts till noll. Hyperparametern alpha optimerades med GridSearchCV och femfaldig korsvalidering. Modellen uppnådde projektets högsta R²-värde på testdata, 0,8793, samt lägst RMSE och MAE."
        },

        {
            title: "Ensemblemodell",

            text: "För att undersöka om kombinerade modeller kunde förbättra prediktionsförmågan utvecklade vi en ensemblemodell baserad på genomsnittet av prediktionerna från linjär regression, Ridge och Lasso. Ensemblemodellen uppnådde ett R² på 0,8743 och ett RMSE på 29 156, men överträffade inte den bästa individuella modellen."
        },

        {
            title: "Hyperparameteroptimering",

            text: "GridSearchCV användes för att systematiskt utvärdera olika regulariseringsparametrar för Ridge och Lasso. Genom femfaldig korsvalidering och R² som utvärderingsmått kunde olika modellkonfigurationer jämföras. Arbetet omfattade även analys av valideringskurvor, inlärningskurvor och regressionskoefficienter."
        },

        {
            title: "Modellutvärdering och resultat",

            text: "Modellerna jämfördes med R², MAE, MSE och RMSE. Lasso uppvisade bäst resultat på testdatan med en förklaringsgrad på 87,93 procent, ett RMSE på 28 570 och ett MAE på 17 608. Jämfört med den linjära baslinjemodellen minskade RMSE med cirka 14,2 procent. Resultaten illustrerade nyttan av regularisering i detta dataset."
        },

        {
            title: "Företagsekonomisk tillämpning",

            text: "Metoderna som användes i projektet är även relevanta för företagsekonomiska tillämpningar, exempelvis efterfrågeprognoser, försäljningsprognoser, prissättning och kostnadsanalys. Projektet demonstrerar hur historisk data kan användas för att utveckla och utvärdera prediktiva beslutsunderlag."
        },

        {
            title: "Begränsningar och lärdomar",

            text: "Analysen begränsades till linjära regressionsmodeller och variabler utan saknade värden. Urvalet av fullständiga variabler gjordes före uppdelningen av datamaterialet, vilket är en metodologisk begränsning. Resultaten gäller det aktuella datasetet och testurvalet och bör valideras ytterligare innan modellerna används i verkliga tillämpningar."
        }

    ],

    tags: [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "Matplotlib",
        "Seaborn",
        "Machine Learning",
        "Prediktiv modellering",
        "Regression",
        "Ridge",
        "Lasso",
        "Regularisering",
        "GridSearchCV",
        "Cross-validation",
        "Feature Selection",
        "Pipeline",
        "Modellutvärdering"
    ]

},

    "finansiell-analys": {

        title: "Finansiell dataanalys",
        category: "FINANS · PYTHON · OPTIMERING",
        description: "Datadriven analys och optimering av finansiella tillgångsportföljer.",
        status: "Individuellt utbildningsprojekt",

        sections: [
            {
                title: "Syfte",
                text: "Projektet undersökte hur historiska marknadsdata kan användas för portföljanalys och optimering."
            },
            {
                title: "Datakälla",
                text: "Historiska marknadsdata för tolv börsnoterade företag över en femårsperiod hämtades med yfinance."
            },
            {
                title: "Databearbetning",
                text: "Finansiella tidsserier bearbetades och analyserades i Python med Pandas."
            },
            {
                title: "Portföljoptimering",
                text: "Olika optimeringsstrategier jämfördes för att undersöka portföljsammansättning utifrån finansiella data. Projektet genomfördes i utbildningssyfte."
            }
        ],

        tags: [
            "Python", "Pandas", "yfinance",
            "Tidsserieanalys", "Portföljoptimering",
            "Finansiell analys"
        ]
    },

    "marknadsetablering": {

        title: "Marknadsetablering",
        category: "MARKNADSANALYS · INVESTERINGSKALKYLERING",
        description: "Företagsekonomisk utvärdering av internationella etableringsalternativ.",
        status: "Utbildningsprojekt",

        sections: [
            {
                title: "Bakgrund och syfte",
                text: "Projektet analyserade alternativa marknader för en internationell etablering, med fokus på marknadspotential och ekonomisk lönsamhet."
            },
            {
                title: "Marknadsanalys",
                text: "Marknadsförutsättningar i Nederländerna och Österrike jämfördes genom strukturerad marknadsanalys."
            },
            {
                title: "Investeringskalkylering",
                text: "Investeringsalternativen analyserades genom nuvärde, internränta, bruttomarginal och EBIT-marginal."
            },
            {
                title: "Scenarioanalys",
                text: "Olika ekonomiska scenarier användes för att undersöka hur förändrade antaganden påverkar investeringarnas förväntade lönsamhet."
            }
        ],

        tags: [
            "Excel", "Power BI", "NPV", "IRR",
            "Marknadsanalys", "Scenarioanalys",
            "Investeringskalkylering"
        ]
    },

    "statistik": {

        title: "Statistisk analys",
        category: "STATISTIK · PYTHON · DATAANALYS",
        description: "Tillämpning av statistiska analysmetoder på kommunstatistik.",
        status: "Individuellt utbildningsprojekt",

        sections: [
            {
                title: "Syfte",
                text: "Projektet fokuserade på att använda statistiska metoder för att undersöka samband och skillnader i kommunstatistik."
            },
            {
                title: "Databearbetning",
                text: "Analysen genomfördes i Jupyter Notebook med Python, Pandas och NumPy."
            },
            {
                title: "Statistiska metoder",
                text: "Arbetet omfattade hypotesprövning, konfidensintervall, t-test, chi-två-test och Spearmans rangkorrelation."
            },
            {
                title: "Visualisering och bedömning",
                text: "Matplotlib och Seaborn användes för visualisering och tolkning av resultaten. Projektet bedömdes med väl godkänt."
            }
        ],

        tags: [
            "Python", "Pandas", "NumPy", "SciPy",
            "Statistik", "Hypotesprövning",
            "Matplotlib", "Seaborn"
        ]
    }
};

const params = new URLSearchParams(window.location.search);
const projectId = params.get("id");

const project = Object.hasOwn(projectData, projectId)
    ? projectData[projectId]
    : null;

if (project) {

    document.title = project.title + " | Max B Liljenberg";

    document.getElementById("project-title").textContent =
        project.title;

    document.getElementById("project-category").textContent =
        project.category;

    document.getElementById("project-description").textContent =
        project.description;

    document.getElementById("project-status").textContent =
        project.status;

    const container = document.getElementById("project-sections");

    project.sections.forEach(item => {

        const section = document.createElement("section");
        section.className = "detail-section";

        const heading = document.createElement("h2");
        heading.textContent = item.title;

        const paragraph = document.createElement("p");
        paragraph.textContent = item.text;

        section.append(heading, paragraph);
        container.appendChild(section);

    });

    const tags = document.getElementById("project-tags");

    project.tags.forEach(item => {

        const tag = document.createElement("span");
        tag.textContent = item;
        tags.appendChild(tag);

    });

} else {

    document.getElementById("project-title").textContent =
        "Projektet hittades inte";

}

(function () {

    const projectId = new URLSearchParams(
        window.location.search
    ).get("id");

    const metrics = projectData[projectId]?.metrics;

    if (!metrics || metrics.length === 0) {
        return;
    }

    const sections = document.getElementById("project-sections");

    if (!sections) {
        return;
    }

    const container = document.createElement("div");

    container.id = "dynamic-project-metrics";
    container.className = "project-metrics";

    metrics.forEach(item => {

        const card = document.createElement("div");
        card.className = "metric";

        const value = document.createElement("strong");
        value.textContent = item.value;

        const label = document.createElement("span");
        label.textContent = item.label;

        card.appendChild(value);
        card.appendChild(label);

        container.appendChild(card);

    });

    sections.before(container);

})();