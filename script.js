const buttons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-card");
const categories = document.querySelectorAll(".category-title");

const selectedFilters = new Set();

function updateProjects() {

    projects.forEach(project => {

        const tags = Array.from(
            project.querySelectorAll(".tags span")
        ).map(tag => tag.textContent.trim().toLowerCase());

        const matches = Array.from(selectedFilters).every(filter => {

            if (filter === "ai") {
                return tags.includes("ai") ||
                       tags.includes("groq") ||
                       tags.includes("generativ ai");
            }

            return tags.includes(filter);

        });

        project.hidden = !matches;

    });

    categories.forEach(category => {

        let element = category.nextElementSibling;
        let visible = false;

        while (
            element &&
            !element.classList.contains("category-title")
        ) {

            if (
                element.classList.contains("project-card") &&
                !element.hidden
            ) {
                visible = true;
            }

            element = element.nextElementSibling;

        }

        category.hidden = !visible;

    });

    buttons.forEach(button => {

        const filter = button.dataset.filter.toLowerCase();

        const active = filter === "alla"
            ? selectedFilters.size === 0
            : selectedFilters.has(filter);

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", active);

    });

}

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const filter = button.dataset.filter.toLowerCase();

        if (filter === "alla") {

            selectedFilters.clear();

        } else if (selectedFilters.has(filter)) {

            selectedFilters.delete(filter);

        } else {

            selectedFilters.add(filter);

        }

        updateProjects();

    });

});

updateProjects();

const projectLinks = {

    "Datakvalitet inom materialflöden": "datakvalitet",

    "SQL – Kund- och orderanalys": "sql",

    "Träningsapp – Användartillväxt": "traningsapp",

    "Ames Housing": "ames-housing",

    "Finansiell dataanalys": "finansiell-analys",

    "Marknadsetablering": "marknadsetablering",

    "Statistisk analys": "statistik"

};

const additionalTags = {

    "Träningsapp – Användartillväxt": [
        "Excel", "Statistik", "Monte Carlo"
    ],

    "Ames Housing": [
        "Python", "Machine Learning"
    ],

    "Finansiell dataanalys": [
        "Python", "Pandas"
    ],

    "Statistisk analys": [
        "Python", "SciPy"
    ]

};

projects.forEach(project => {

    const content = project.querySelector(".project-content");
    const title = content.querySelector("h3").textContent.trim();

    const projectId = projectLinks[title];

    if (projectId && !content.querySelector(".button")) {

        const link = document.createElement("a");

        link.className = "button";
        link.href = "projects/projekt.html?id=" + projectId;
        link.textContent = "Läs om projektet →";

        content.appendChild(link);

    }

    const tagsContainer = content.querySelector(".tags");

    if (additionalTags[title] && tagsContainer) {

        additionalTags[title].forEach(tag => {

            const exists = Array.from(tagsContainer.children)
                .some(element => element.textContent === tag);

            if (!exists) {

                const element = document.createElement("span");
                element.textContent = tag;

                tagsContainer.appendChild(element);

            }

        });

    }

});

updateProjects();