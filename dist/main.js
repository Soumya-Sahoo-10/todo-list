/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _modules_projectManager_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/projectManager.js */ \"./src/modules/projectManager.js\");\n/* harmony import */ var _modules_dom_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/dom.js */ \"./src/modules/dom.js\");\n\r\n\r\n\r\n\r\n\r\n\r\nconst { sidebar, main, addProjectButton } = (0,_modules_dom_js__WEBPACK_IMPORTED_MODULE_1__.createLayout)();\r\n\r\nconst {\r\n    dialog: projectDialog,\r\n    form: projectForm,\r\n    input: projectNameInput,\r\n    cancelButton: cancelProjectButton\r\n} = (0,_modules_dom_js__WEBPACK_IMPORTED_MODULE_1__.createProjectDialog)();\r\n\r\nconst projects = (0,_modules_projectManager_js__WEBPACK_IMPORTED_MODULE_0__.getProjects)();\r\n\r\nlet selectedProjectId = null;\r\n\r\nfunction selectProject(projectId) {\r\n    selectedProjectId = projectId;\r\n\r\n    const selectedProject = projects.find(\r\n        project => project.id === selectedProjectId\r\n    );\r\n\r\n    if (!selectedProject) {\r\n        return;\r\n    }\r\n\r\n    ;(0,_modules_dom_js__WEBPACK_IMPORTED_MODULE_1__.renderProjects)(\r\n        (0,_modules_projectManager_js__WEBPACK_IMPORTED_MODULE_0__.getProjects)(),\r\n        sidebar,\r\n        selectProject,\r\n        selectedProjectId,\r\n        handleDeleteProject\r\n    );\r\n\r\n    (0,_modules_dom_js__WEBPACK_IMPORTED_MODULE_1__.renderTodos)(selectedProject, main, handleAddTodo, handleToggleTodo,\r\n    handleEditTodo,\r\n    handleDeleteTodo);\r\n}\r\n\r\nfunction handleAddTodo(todoDetails) {\r\n    ;(0,_modules_projectManager_js__WEBPACK_IMPORTED_MODULE_0__.addTodo)(\r\n        selectedProjectId,\r\n        todoDetails.title,\r\n        todoDetails.description,\r\n        todoDetails.dueDate,\r\n        todoDetails.priority,\r\n        todoDetails.notes\r\n    );\r\n\r\n    selectProject(selectedProjectId);\r\n}\r\n\r\nfunction handleToggleTodo(todoId) {\r\n    ;(0,_modules_projectManager_js__WEBPACK_IMPORTED_MODULE_0__.toggleTodo)(selectedProjectId, todoId);\r\n\r\n    selectProject(selectedProjectId);\r\n}\r\n\r\nfunction handleDeleteTodo(todoId) {\r\n    const confirmed = confirm(\"Delete this todo?\");\r\n\r\n    if (!confirmed) {\r\n        return;\r\n    }\r\n\r\n    ;(0,_modules_projectManager_js__WEBPACK_IMPORTED_MODULE_0__.deleteTodo)(selectedProjectId, todoId);\r\n\r\n    selectProject(selectedProjectId);\r\n}\r\n\r\nfunction handleDeleteProject(projectId) {\r\n    const project = (0,_modules_projectManager_js__WEBPACK_IMPORTED_MODULE_0__.getProjects)().find(\r\n        project => project.id === projectId\r\n    );\r\n\r\n    if (!project) {\r\n        return;\r\n    }\r\n\r\n    const confirmed = confirm(\r\n        `Delete \"${project.name}\" and all its todos?`\r\n    );\r\n\r\n    if (!confirmed) {\r\n        return;\r\n    }\r\n\r\n    const deleted = (0,_modules_projectManager_js__WEBPACK_IMPORTED_MODULE_0__.deleteProject)(projectId);\r\n\r\n    if (!deleted) {\r\n        alert(\"You must keep at least one project.\");\r\n        return;\r\n    }\r\n\r\n    if (projectId === selectedProjectId) {\r\n        selectProject((0,_modules_projectManager_js__WEBPACK_IMPORTED_MODULE_0__.getProjects)()[0].id);\r\n    } else {\r\n        (0,_modules_dom_js__WEBPACK_IMPORTED_MODULE_1__.renderProjects)(\r\n            (0,_modules_projectManager_js__WEBPACK_IMPORTED_MODULE_0__.getProjects)(),\r\n            sidebar,\r\n            selectProject,\r\n            selectedProjectId,\r\n            handleDeleteProject\r\n        );\r\n    }\r\n}\r\n\r\nfunction handleEditTodo(todoId) {\r\n    const todo = (0,_modules_projectManager_js__WEBPACK_IMPORTED_MODULE_0__.findTodo)(selectedProjectId, todoId);\r\n\r\n    if (!todo) {\r\n        return;\r\n    }\r\n\r\n    const title = prompt(\"Edit title:\", todo.title);\r\n    if (title === null) return;\r\n\r\n    const description = prompt(\r\n        \"Edit description:\",\r\n        todo.description\r\n    );\r\n    if (description === null) return;\r\n\r\n    const dueDate = prompt(\"Edit due date:\", todo.dueDate);\r\n    if (dueDate === null) return;\r\n\r\n    const priority = prompt(\r\n        \"Edit priority (low, medium, high):\",\r\n        todo.priority\r\n    );\r\n    if (priority === null) return;\r\n\r\n    const notes = prompt(\"Edit notes:\", todo.notes);\r\n    if (notes === null) return;\r\n\r\n    if (![\"low\", \"medium\", \"high\"].includes(priority.trim().toLowerCase())) {\r\n        alert(\"Invalid priority!\");\r\n        return;\r\n    }\r\n\r\n    ;(0,_modules_projectManager_js__WEBPACK_IMPORTED_MODULE_0__.updateTodo)(selectedProjectId, todoId, {\r\n        title: title.trim(),\r\n        description: description.trim(),\r\n        dueDate,\r\n        priority: priority.trim().toLowerCase(),\r\n        notes: notes.trim()\r\n    });\r\n\r\n    selectProject(selectedProjectId);\r\n}\r\n\r\naddProjectButton.addEventListener(\"click\", () => {\r\n    projectDialog.showModal();\r\n    projectNameInput.focus();\r\n});\r\n\r\ncancelProjectButton.addEventListener(\"click\", () => {\r\n    projectDialog.close();\r\n    projectForm.reset();\r\n});\r\n\r\nprojectForm.addEventListener(\"submit\", (event) => {\r\n    event.preventDefault();\r\n\r\n    const projectName = projectNameInput.value.trim();\r\n\r\n    if (!projectName) {\r\n        return;\r\n    }\r\n\r\n    const newProject = (0,_modules_projectManager_js__WEBPACK_IMPORTED_MODULE_0__.addProject)(projectName);\r\n\r\n    projectDialog.close();\r\n    projectForm.reset();\r\n\r\n    selectProject(newProject.id);\r\n});\r\n\r\nif (projects.length > 0) {\r\n    selectProject(projects[0].id);\r\n}\n\n//# sourceURL=webpack://todo-list/./src/index.js?\n}");

/***/ },

/***/ "./src/modules/dom.js"
/*!****************************!*\
  !*** ./src/modules/dom.js ***!
  \****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   createLayout: () => (/* binding */ createLayout),\n/* harmony export */   createProjectDialog: () => (/* binding */ createProjectDialog),\n/* harmony export */   renderProjects: () => (/* binding */ renderProjects),\n/* harmony export */   renderTodos: () => (/* binding */ renderTodos)\n/* harmony export */ });\n\r\nfunction createLayout() {\r\n    const content = document.querySelector(\"#content\");\r\n\r\n    const sidebar = document.createElement(\"aside\");\r\n    sidebar.classList.add(\"sidebar\");\r\n\r\n    const main = document.createElement(\"main\");\r\n    main.classList.add(\"main-content\");\r\n\r\n    const projectHeading = document.createElement(\"h2\");\r\n    projectHeading.textContent = \"Projects\";\r\n\r\n    const todoHeading = document.createElement(\"h2\");\r\n    todoHeading.textContent = \"Select a project\";\r\n\r\n    sidebar.appendChild(projectHeading);\r\n    const addProjectButton = document.createElement(\"button\");\r\n    addProjectButton.textContent = \"+ Add Project\";\r\n    addProjectButton.id = \"add-project-button\";\r\n\r\n    sidebar.appendChild(addProjectButton);\r\n    main.appendChild(todoHeading);\r\n\r\n    content.appendChild(sidebar);\r\n    content.appendChild(main);\r\n\r\n    return { sidebar, main, addProjectButton };\r\n}\r\n\r\n\r\nfunction renderProjects(projects, sidebar, onProjectSelect, selectedProjectId, onProjectDelete) {\r\n    const existingList = sidebar.querySelector(\".project-list\");\r\n\r\n    if (existingList) {\r\n        existingList.remove();\r\n    }\r\n\r\n    const projectList = document.createElement(\"ul\");\r\n    projectList.classList.add(\"project-list\");\r\n\r\n    projects.forEach(project => {\r\n        const projectItem = document.createElement(\"li\");\r\n        projectItem.classList.add(\"project-item\");\r\n\r\n        const projectButton = document.createElement(\"button\");\r\n        projectButton.textContent = project.name;\r\n\r\n        if (project.id === selectedProjectId) {\r\n            projectButton.classList.add(\"active-project\");\r\n        }\r\n\r\n        projectButton.addEventListener(\"click\", () => {\r\n            onProjectSelect(project.id);\r\n        });\r\n\r\n        const deleteButton = document.createElement(\"button\");\r\n        deleteButton.textContent = \"×\";\r\n        deleteButton.classList.add(\"delete-project-button\");\r\n        deleteButton.title = \"Delete project\";\r\n\r\n        deleteButton.addEventListener(\"click\", (event) => {\r\n            event.stopPropagation();\r\n            onProjectDelete(project.id);\r\n        });\r\n\r\n        projectItem.append(projectButton, deleteButton);\r\n        projectList.appendChild(projectItem);\r\n    });\r\n\r\n    sidebar.appendChild(projectList);\r\n}\r\n\r\n\r\nfunction renderTodos(project, main, onAddTodo, onToggleTodo, onEditTodo, onDeleteTodo) {\r\n    main.innerHTML = \"\";\r\n\r\n    const heading = document.createElement(\"h2\");\r\n    heading.textContent = project.name;\r\n\r\n    const todoList = document.createElement(\"ul\");\r\n    todoList.classList.add(\"todo-list\");\r\n\r\n    if (project.todos.length === 0) {\r\n        const emptyMessage = document.createElement(\"div\");\r\n        emptyMessage.classList.add(\"empty-state\");\r\n\r\n        emptyMessage.innerHTML = `\r\n            <h3>No tasks yet</h3>\r\n            <p>Start organizing your work by adding your first task.</p>\r\n        `;\r\n\r\n        main.appendChild(emptyMessage);\r\n    }\r\n    \r\n\r\nproject.todos.forEach(todo => {\r\n    const todoItem = document.createElement(\"li\");\r\n    todoItem.classList.add(\"todo-item\");\r\n\r\n    const completeCheckbox = document.createElement(\"input\");\r\n    completeCheckbox.type = \"checkbox\";\r\n    completeCheckbox.checked = todo.completed;\r\n\r\n    completeCheckbox.addEventListener(\"change\", () => {\r\n        onToggleTodo(todo.id);\r\n    });\r\n\r\n    completeCheckbox.addEventListener(\"click\", event => {\r\n        event.stopPropagation();\r\n    });\r\n\r\n    const title = document.createElement(\"h3\");\r\n    title.textContent = todo.title;\r\n\r\n    if (todo.completed) {\r\n        title.classList.add(\"completed-todo\");\r\n    }\r\n\r\n    const priorityBadge = document.createElement(\"span\");\r\n    priorityBadge.textContent = todo.priority;\r\n    priorityBadge.classList.add(\"priority-badge\", `priority-${todo.priority}`);\r\n\r\n    const dueDate = document.createElement(\"p\");\r\n    dueDate.textContent = `Due: ${todo.dueDate || \"No date\"}`;\r\n\r\n    const priority = document.createElement(\"p\");\r\n    priority.textContent = `Priority: ${todo.priority}`;\r\n\r\n    const details = document.createElement(\"div\");\r\n    details.classList.add(\"todo-details\");\r\n    details.hidden = true;\r\n\r\n    const description = document.createElement(\"p\");\r\n    description.textContent = `Description: ${todo.description || \"No description\"}`;\r\n\r\n    const notes = document.createElement(\"p\");\r\n    notes.textContent = `Notes: ${todo.notes || \"No notes\"}`;\r\n\r\n    const editButton = document.createElement(\"button\");\r\n    editButton.textContent = \"Edit\";\r\n    editButton.type = \"button\";\r\n\r\n    const deleteButton = document.createElement(\"button\");\r\n    deleteButton.textContent = \"Delete\";\r\n    deleteButton.type = \"button\";\r\n\r\n    editButton.addEventListener(\"click\", event => {\r\n        event.stopPropagation();\r\n        onEditTodo(todo.id);\r\n    });\r\n\r\n    deleteButton.addEventListener(\"click\", event => {\r\n        event.stopPropagation();\r\n        onDeleteTodo(todo.id);\r\n    });\r\n\r\n    details.append(description, notes);\r\n\r\n    todoItem.append(\r\n        completeCheckbox,\r\n        title,\r\n        dueDate,\r\n        priority,\r\n        details,\r\n        editButton,\r\n        deleteButton\r\n    );\r\n    todoItem.appendChild(priorityBadge);\r\n\r\n    todoItem.addEventListener(\"click\", () => {\r\n        details.hidden = !details.hidden;\r\n    });\r\n\r\n    todoList.appendChild(todoItem);\r\n});\r\n\r\n\r\n\r\n    const form = document.createElement(\"form\");\r\n    form.id = \"todo-form\";\r\n\r\n    const titleInput = document.createElement(\"input\");\r\n    titleInput.type = \"text\";\r\n    titleInput.placeholder = \"Todo title\";\r\n    titleInput.required = true;\r\n\r\n    const descriptionInput = document.createElement(\"textarea\");\r\n    descriptionInput.placeholder = \"Description\";\r\n\r\n    const dueDateInput = document.createElement(\"input\");\r\n    dueDateInput.type = \"date\";\r\n    dueDateInput.required = true;\r\n\r\n    const priorityInput = document.createElement(\"select\");\r\n\r\n    [\"low\", \"medium\", \"high\"].forEach(priority => {\r\n        const option = document.createElement(\"option\");\r\n        option.value = priority;\r\n        option.textContent = priority;\r\n        priorityInput.appendChild(option);\r\n    });\r\n\r\n    const notesInput = document.createElement(\"textarea\");\r\n    notesInput.placeholder = \"Additional notes\";\r\n\r\n    const submitButton = document.createElement(\"button\");\r\n    submitButton.type = \"submit\";\r\n    submitButton.textContent = \"Add Todo\";\r\n\r\n    form.append(\r\n        titleInput,\r\n        descriptionInput,\r\n        dueDateInput,\r\n        priorityInput,\r\n        notesInput,\r\n        submitButton\r\n    );\r\n\r\n    form.addEventListener(\"submit\", event => {\r\n        event.preventDefault();\r\n\r\n        onAddTodo({\r\n            title: titleInput.value.trim(),\r\n            description: descriptionInput.value.trim(),\r\n            dueDate: dueDateInput.value,\r\n            priority: priorityInput.value,\r\n            notes: notesInput.value.trim()\r\n        });\r\n    });\r\n\r\n    main.append(heading, todoList, form);\r\n}\r\n\r\nfunction createProjectDialog() {\r\n    const dialog = document.createElement(\"dialog\");\r\n    dialog.classList.add(\"project-dialog\");\r\n\r\n    const heading = document.createElement(\"h2\");\r\n    heading.textContent = \"Create New Project\";\r\n\r\n    const form = document.createElement(\"form\");\r\n\r\n    const input = document.createElement(\"input\");\r\n    input.type = \"text\";\r\n    input.placeholder = \"Enter project name\";\r\n    input.required = true;\r\n    input.maxLength = 40;\r\n\r\n    const buttonContainer = document.createElement(\"div\");\r\n    buttonContainer.classList.add(\"dialog-buttons\");\r\n\r\n    const cancelButton = document.createElement(\"button\");\r\n    cancelButton.type = \"button\";\r\n    cancelButton.textContent = \"Cancel\";\r\n\r\n    const createButton = document.createElement(\"button\");\r\n    createButton.type = \"submit\";\r\n    createButton.textContent = \"Create Project\";\r\n\r\n    buttonContainer.append(cancelButton, createButton);\r\n    form.append(input, buttonContainer);\r\n    dialog.append(heading, form);\r\n\r\n    document.body.appendChild(dialog);\r\n\r\n    return {\r\n        dialog,\r\n        form,\r\n        input,\r\n        cancelButton\r\n    };\r\n}\r\n\r\n\r\n;\r\n\n\n//# sourceURL=webpack://todo-list/./src/modules/dom.js?\n}");

/***/ },

/***/ "./src/modules/project.js"
/*!********************************!*\
  !*** ./src/modules/project.js ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n\r\nfunction createProject(name) {\r\n    return {\r\n        id: crypto.randomUUID(),\r\n        name,\r\n        todos: []\r\n    };\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createProject);\r\n\n\n//# sourceURL=webpack://todo-list/./src/modules/project.js?\n}");

/***/ },

/***/ "./src/modules/projectManager.js"
/*!***************************************!*\
  !*** ./src/modules/projectManager.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   addProject: () => (/* binding */ addProject),\n/* harmony export */   addTodo: () => (/* binding */ addTodo),\n/* harmony export */   deleteProject: () => (/* binding */ deleteProject),\n/* harmony export */   deleteTodo: () => (/* binding */ deleteTodo),\n/* harmony export */   findTodo: () => (/* binding */ findTodo),\n/* harmony export */   getProjects: () => (/* binding */ getProjects),\n/* harmony export */   toggleTodo: () => (/* binding */ toggleTodo),\n/* harmony export */   updateTodo: () => (/* binding */ updateTodo)\n/* harmony export */ });\n/* harmony import */ var _project_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./project.js */ \"./src/modules/project.js\");\n/* harmony import */ var _todo_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./todo.js */ \"./src/modules/todo.js\");\n/* harmony import */ var _storage_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./storage.js */ \"./src/modules/storage.js\");\n\r\n\r\n\r\n\r\n\r\n\r\nlet projects = (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.loadProjects)();\r\n\r\nif (!projects || projects.length === 0) {\r\n    const defaultProject = (0,_project_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(\"Default\");\r\n    projects = [defaultProject];\r\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveProjects)(projects);\r\n}\r\n\r\nfunction getProjects() {\r\n    return projects;\r\n}\r\n\r\nfunction addProject(name) {\r\n    const newProject = (0,_project_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(name);\r\n    projects.push(newProject);\r\n\r\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveProjects)(projects);\r\n\r\n    return newProject;\r\n}\r\n\r\nfunction deleteProject(projectId) {\r\n    if (projects.length <= 1) {\r\n        return false;\r\n    }\r\n\r\n    const projectIndex = projects.findIndex(\r\n        project => project.id === projectId\r\n    );\r\n\r\n    if (projectIndex === -1) {\r\n        return false;\r\n    }\r\n\r\n    projects.splice(projectIndex, 1);\r\n\r\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveProjects)(projects);\r\n\r\n    return true;\r\n}\r\n\r\nfunction addTodo(projectId, title, description, dueDate, priority, notes) {\r\n    const project = projects.find(\r\n        project => project.id === projectId\r\n    );\r\n\r\n    if (!project) {\r\n        return null;\r\n    }\r\n\r\n    const newTodo = (0,_todo_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(\r\n        title,\r\n        description,\r\n        dueDate,\r\n        priority,\r\n        notes\r\n    );\r\n\r\n    project.todos.push(newTodo);\r\n\r\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveProjects)(projects);\r\n\r\n    return newTodo;\r\n}\r\n\r\nfunction findTodo(projectId, todoId) {\r\n    const project = projects.find(\r\n        project => project.id === projectId\r\n    );\r\n\r\n    if (!project) {\r\n        return null;\r\n    }\r\n\r\n    const todo = project.todos.find(\r\n        todo => todo.id === todoId\r\n    );\r\n\r\n    return todo || null;\r\n}\r\n\r\nfunction deleteTodo(projectId, todoId) {\r\n    const project = projects.find(\r\n        project => project.id === projectId\r\n    );\r\n\r\n    if (!project) {\r\n        return false;\r\n    }\r\n\r\n    const todoIndex = project.todos.findIndex(\r\n        todo => todo.id === todoId\r\n    );\r\n\r\n    if (todoIndex === -1) {\r\n        return false;\r\n    }\r\n\r\n    project.todos.splice(todoIndex, 1);\r\n\r\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveProjects)(projects);\r\n\r\n    return true;\r\n}\r\n\r\nfunction toggleTodo(projectId, todoId) {\r\n    const todo = findTodo(projectId, todoId);\r\n\r\n    if (!todo) {\r\n        return false;\r\n    }\r\n\r\n    todo.completed = !todo.completed;\r\n\r\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveProjects)(projects);\r\n\r\n    return true;\r\n}\r\n\r\nfunction updateTodo(projectId, todoId, updatedDetails) {\r\n    const todo = findTodo(projectId, todoId);\r\n\r\n    if (!todo) {\r\n        return null;\r\n    }\r\n\r\n    Object.assign(todo, updatedDetails);\r\n\r\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveProjects)(projects);\r\n\r\n    return todo;\r\n}\r\n\r\n;\r\n\n\n//# sourceURL=webpack://todo-list/./src/modules/projectManager.js?\n}");

/***/ },

/***/ "./src/modules/storage.js"
/*!********************************!*\
  !*** ./src/modules/storage.js ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadProjects: () => (/* binding */ loadProjects),\n/* harmony export */   saveProjects: () => (/* binding */ saveProjects)\n/* harmony export */ });\nconst STORAGE_KEY = \"todo-projects\";\r\n\r\nfunction saveProjects(projects) {\r\n    localStorage.setItem(\r\n        STORAGE_KEY,\r\n        JSON.stringify(projects)\r\n    );\r\n}\r\n\r\nfunction loadProjects() {\r\n    const savedProjects = localStorage.getItem(STORAGE_KEY);\r\n\r\n    if (!savedProjects) {\r\n        return null;\r\n    }\r\n\r\n    return JSON.parse(savedProjects);\r\n}\r\n\r\n;\n\n//# sourceURL=webpack://todo-list/./src/modules/storage.js?\n}");

/***/ },

/***/ "./src/modules/todo.js"
/*!*****************************!*\
  !*** ./src/modules/todo.js ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n\r\nfunction createTodo(title, description, dueDate, priority, notes) {\r\n    return {\r\n        id: crypto.randomUUID(),\r\n        title,\r\n        description,\r\n        dueDate,\r\n        priority,\r\n        notes,\r\n        completed: false\r\n    };\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createTodo);\r\n\n\n//# sourceURL=webpack://todo-list/./src/modules/todo.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;