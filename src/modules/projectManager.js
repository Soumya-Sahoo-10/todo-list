
import createProject from "./project.js";
import createTodo from "./todo.js";

import {
    saveProjects,
    loadProjects
} from "./storage.js";

let projects = loadProjects();

if (!projects || projects.length === 0) {
    const defaultProject = createProject("Default");
    projects = [defaultProject];
    saveProjects(projects);
}

function getProjects() {
    return projects;
}

function addProject(name) {
    const newProject = createProject(name);
    projects.push(newProject);

    saveProjects(projects);

    return newProject;
}

function deleteProject(projectId) {
    if (projects.length <= 1) {
        return false;
    }

    const projectIndex = projects.findIndex(
        project => project.id === projectId
    );

    if (projectIndex === -1) {
        return false;
    }

    projects.splice(projectIndex, 1);

    saveProjects(projects);

    return true;
}

function addTodo(projectId, title, description, dueDate, priority, notes) {
    const project = projects.find(
        project => project.id === projectId
    );

    if (!project) {
        return null;
    }

    const newTodo = createTodo(
        title,
        description,
        dueDate,
        priority,
        notes
    );

    project.todos.push(newTodo);

    saveProjects(projects);

    return newTodo;
}

function findTodo(projectId, todoId) {
    const project = projects.find(
        project => project.id === projectId
    );

    if (!project) {
        return null;
    }

    const todo = project.todos.find(
        todo => todo.id === todoId
    );

    return todo || null;
}

function deleteTodo(projectId, todoId) {
    const project = projects.find(
        project => project.id === projectId
    );

    if (!project) {
        return false;
    }

    const todoIndex = project.todos.findIndex(
        todo => todo.id === todoId
    );

    if (todoIndex === -1) {
        return false;
    }

    project.todos.splice(todoIndex, 1);

    saveProjects(projects);

    return true;
}

function toggleTodo(projectId, todoId) {
    const todo = findTodo(projectId, todoId);

    if (!todo) {
        return false;
    }

    todo.completed = !todo.completed;

    saveProjects(projects);

    return true;
}

function updateTodo(projectId, todoId, updatedDetails) {
    const todo = findTodo(projectId, todoId);

    if (!todo) {
        return null;
    }

    Object.assign(todo, updatedDetails);

    saveProjects(projects);

    return todo;
}

export {
    getProjects,
    addProject,
    deleteProject,
    addTodo,
    findTodo,
    deleteTodo,
    toggleTodo,
    updateTodo
};
