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

    "sql": {

        title: "SQL – Kund- och orderanalys",
        category: "DATABASER · SQL · DATAANALYS",
        description: "Analys av kund-, produkt- och orderdata genom SQL och relationsdatabaser.",
        status: "Utbildningsprojekt – SQL-laboration",

        sections: [
            {
                title: "Syfte",
                text: "Projektet fokuserade på att använda SQL för att hämta, kombinera och analysera information från flera relaterade databastabeller."
            },
            {
                title: "Genomförande",
                text: "Arbetet omfattade frågor med SELECT, DISTINCT, WHERE och ORDER BY. Information från fyra databastabeller kombinerades med INNER JOIN och LEFT JOIN."
            },
            {
                title: "Verksamhetsanalys",
                text: "Ordervolymer sammanställdes per land och anställd med hjälp av GROUP BY och COUNT. CASE WHEN användes för villkorsbaserad klassificering av data."
            },
            {
                title: "Resultat",
                text: "Projektet demonstrerar hur relationsdata kan kombineras och aggregeras för att besvara verksamhetsrelaterade frågor."
            }
        ],

        tags: [
            "SQL", "Relationsdatabaser", "JOIN",
            "GROUP BY", "CASE WHEN",
            "Kundanalys", "Orderanalys"
        ]
    },

    "traningsapp": {

        title: "Träningsapp – Användartillväxt",
        category: "AFFÄRSANALYS · STATISTIK · OPTIMERING",
        description: "Analys av sambandet mellan marknadsföringsinvesteringar och användartillväxt.",
        status: "Utbildningsprojekt – fiktivt företag",

        sections: [
            {
                title: "Bakgrund och syfte",
                text: "Projektet undersökte hur ett fiktivt företag inom träningsappar kunde fördela sin marknadsföringsbudget för att främja användartillväxt."
            },
            {
                title: "Analys och modellering",
                text: "Regressionsanalys användes för att studera sambandet mellan marknadsföringsbudget och antal nya användare."
            },
            {
                title: "Optimering och simulering",
                text: "Solver användes för optimering och Monte Carlo-metoden för att genomföra 1 000 simuleringar. Arbetet omfattade även scenario- och konkurrensutvärdering."
            },
            {
                title: "Beslutsstöd",
                text: "Analysen användes för att ta fram rekommendationer om marknadsföringsinvesteringar under osäkerhet."
            }
        ],

        tags: [
            "Excel", "Solver", "Regression",
            "Monte Carlo", "Statistik",
            "Scenarioanalys", "Optimering"
        ]
    },

    "ames-housing": {

        title: "Ames Housing – Prediktiv modellering",
        category: "MACHINE LEARNING · DATAANALYS",
        description: "Prediktiv modellering av bostadspriser genom flera olika regressionsmodeller.",
        status: "Utbildningsprojekt genomfört i grupp",

        sections: [
            {
                title: "Bakgrund och syfte",
                text: "Projektet undersökte möjligheten att prediktera bostadspriser med hjälp av Ames Housing-datasetet, som omfattar över 2 900 observationer."
            },
            {
                title: "Databearbetning",
                text: "Explorativ dataanalys och preprocessing genomfördes med bland annat ColumnTransformer och datapipelines."
            },
            {
                title: "Modellering",
                text: "Linjär regression, Ridge, Lasso och ensemblemodellering användes i arbetet med att jämföra olika prediktiva metoder."
            },
            {
                title: "Modellutvärdering",
                text: "GridSearchCV och femfaldig korsvalidering användes för modellutvärdering och parameteroptimering. Modellernas prestanda bedömdes med R² och RMSE. Arbetet tog även hänsyn till risken för informationsläckage."
            }
        ],

        tags: [
            "Python", "Scikit-learn",
            "Machine Learning", "Regression",
            "Ridge", "Lasso", "GridSearchCV",
            "Korsvalidering"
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