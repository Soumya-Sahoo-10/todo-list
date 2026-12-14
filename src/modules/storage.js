const STORAGE_KEY = "todo-projects";

function saveProjects(projects) {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(projects)
    );
}

function loadProjects() {
    const savedProjects = localStorage.getItem(STORAGE_KEY);

    if (!savedProjects) {
        return null;
    }

    return JSON.parse(savedProjects);
}

export {
    saveProjects,
    loadProjects
};