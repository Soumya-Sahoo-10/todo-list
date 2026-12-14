
function createProject(name) {
    return {
        id: crypto.randomUUID(),
        name,
        todos: []
    };
}

export default createProject;
