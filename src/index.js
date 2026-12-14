import "./style.css";

import { getProjects, addProject, deleteProject, addTodo, toggleTodo, updateTodo, deleteTodo, findTodo } from "./modules/projectManager.js";

import {
    createLayout,
    renderProjects,
    renderTodos,
    createProjectDialog
} from "./modules/dom.js";

const { sidebar, main, addProjectButton } = createLayout();

const {
    dialog: projectDialog,
    form: projectForm,
    input: projectNameInput,
    cancelButton: cancelProjectButton
} = createProjectDialog();

const projects = getProjects();

let selectedProjectId = null;

function selectProject(projectId) {
    selectedProjectId = projectId;

    const selectedProject = projects.find(
        project => project.id === selectedProjectId
    );

    if (!selectedProject) {
        return;
    }

    renderProjects(
        getProjects(),
        sidebar,
        selectProject,
        selectedProjectId,
        handleDeleteProject
    );

    renderTodos(selectedProject, main, handleAddTodo, handleToggleTodo,
    handleEditTodo,
    handleDeleteTodo);
}

function handleAddTodo(todoDetails) {
    addTodo(
        selectedProjectId,
        todoDetails.title,
        todoDetails.description,
        todoDetails.dueDate,
        todoDetails.priority,
        todoDetails.notes
    );

    selectProject(selectedProjectId);
}

function handleToggleTodo(todoId) {
    toggleTodo(selectedProjectId, todoId);

    selectProject(selectedProjectId);
}

function handleDeleteTodo(todoId) {
    const confirmed = confirm("Delete this todo?");

    if (!confirmed) {
        return;
    }

    deleteTodo(selectedProjectId, todoId);

    selectProject(selectedProjectId);
}

function handleDeleteProject(projectId) {
    const project = getProjects().find(
        project => project.id === projectId
    );

    if (!project) {
        return;
    }

    const confirmed = confirm(
        `Delete "${project.name}" and all its todos?`
    );

    if (!confirmed) {
        return;
    }

    const deleted = deleteProject(projectId);

    if (!deleted) {
        alert("You must keep at least one project.");
        return;
    }

    if (projectId === selectedProjectId) {
        selectProject(getProjects()[0].id);
    } else {
        renderProjects(
            getProjects(),
            sidebar,
            selectProject,
            selectedProjectId,
            handleDeleteProject
        );
    }
}

function handleEditTodo(todoId) {
    const todo = findTodo(selectedProjectId, todoId);

    if (!todo) {
        return;
    }

    const title = prompt("Edit title:", todo.title);
    if (title === null) return;

    const description = prompt(
        "Edit description:",
        todo.description
    );
    if (description === null) return;

    const dueDate = prompt("Edit due date:", todo.dueDate);
    if (dueDate === null) return;

    const priority = prompt(
        "Edit priority (low, medium, high):",
        todo.priority
    );
    if (priority === null) return;

    const notes = prompt("Edit notes:", todo.notes);
    if (notes === null) return;

    if (!["low", "medium", "high"].includes(priority.trim().toLowerCase())) {
        alert("Invalid priority!");
        return;
    }

    updateTodo(selectedProjectId, todoId, {
        title: title.trim(),
        description: description.trim(),
        dueDate,
        priority: priority.trim().toLowerCase(),
        notes: notes.trim()
    });

    selectProject(selectedProjectId);
}

addProjectButton.addEventListener("click", () => {
    projectDialog.showModal();
    projectNameInput.focus();
});

cancelProjectButton.addEventListener("click", () => {
    projectDialog.close();
    projectForm.reset();
});

projectForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const projectName = projectNameInput.value.trim();

    if (!projectName) {
        return;
    }

    const newProject = addProject(projectName);

    projectDialog.close();
    projectForm.reset();

    selectProject(newProject.id);
});

if (projects.length > 0) {
    selectProject(projects[0].id);
}