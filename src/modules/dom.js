
function createLayout() {
    const content = document.querySelector("#content");

    const sidebar = document.createElement("aside");
    sidebar.classList.add("sidebar");

    const main = document.createElement("main");
    main.classList.add("main-content");

    const projectHeading = document.createElement("h2");
    projectHeading.textContent = "Projects";

    const todoHeading = document.createElement("h2");
    todoHeading.textContent = "Select a project";

    sidebar.appendChild(projectHeading);
    const addProjectButton = document.createElement("button");
    addProjectButton.textContent = "+ Add Project";
    addProjectButton.id = "add-project-button";

    sidebar.appendChild(addProjectButton);
    main.appendChild(todoHeading);

    content.appendChild(sidebar);
    content.appendChild(main);

    return { sidebar, main, addProjectButton };
}


function renderProjects(projects, sidebar, onProjectSelect, selectedProjectId, onProjectDelete) {
    const existingList = sidebar.querySelector(".project-list");

    if (existingList) {
        existingList.remove();
    }

    const projectList = document.createElement("ul");
    projectList.classList.add("project-list");

    projects.forEach(project => {
        const projectItem = document.createElement("li");
        projectItem.classList.add("project-item");

        const projectButton = document.createElement("button");
        projectButton.textContent = project.name;

        if (project.id === selectedProjectId) {
            projectButton.classList.add("active-project");
        }

        projectButton.addEventListener("click", () => {
            onProjectSelect(project.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "×";
        deleteButton.classList.add("delete-project-button");
        deleteButton.title = "Delete project";

        deleteButton.addEventListener("click", (event) => {
            event.stopPropagation();
            onProjectDelete(project.id);
        });

        projectItem.append(projectButton, deleteButton);
        projectList.appendChild(projectItem);
    });

    sidebar.appendChild(projectList);
}


function renderTodos(project, main, onAddTodo, onToggleTodo, onEditTodo, onDeleteTodo) {
    main.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = project.name;

    const todoList = document.createElement("ul");
    todoList.classList.add("todo-list");

    if (project.todos.length === 0) {
        const emptyMessage = document.createElement("div");
        emptyMessage.classList.add("empty-state");

        emptyMessage.innerHTML = `
            <h3>No tasks yet</h3>
            <p>Start organizing your work by adding your first task.</p>
        `;

        main.appendChild(emptyMessage);
    }
    

project.todos.forEach(todo => {
    const todoItem = document.createElement("li");
    todoItem.classList.add("todo-item");

    const completeCheckbox = document.createElement("input");
    completeCheckbox.type = "checkbox";
    completeCheckbox.checked = todo.completed;

    completeCheckbox.addEventListener("change", () => {
        onToggleTodo(todo.id);
    });

    completeCheckbox.addEventListener("click", event => {
        event.stopPropagation();
    });

    const title = document.createElement("h3");
    title.textContent = todo.title;

    if (todo.completed) {
        title.classList.add("completed-todo");
    }

    const priorityBadge = document.createElement("span");
    priorityBadge.textContent = todo.priority;
    priorityBadge.classList.add("priority-badge", `priority-${todo.priority}`);

    const dueDate = document.createElement("p");
    dueDate.textContent = `Due: ${todo.dueDate || "No date"}`;

    const priority = document.createElement("p");
    priority.textContent = `Priority: ${todo.priority}`;

    const details = document.createElement("div");
    details.classList.add("todo-details");
    details.hidden = true;

    const description = document.createElement("p");
    description.textContent = `Description: ${todo.description || "No description"}`;

    const notes = document.createElement("p");
    notes.textContent = `Notes: ${todo.notes || "No notes"}`;

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.type = "button";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.type = "button";

    editButton.addEventListener("click", event => {
        event.stopPropagation();
        onEditTodo(todo.id);
    });

    deleteButton.addEventListener("click", event => {
        event.stopPropagation();
        onDeleteTodo(todo.id);
    });

    details.append(description, notes);

    todoItem.append(
        completeCheckbox,
        title,
        dueDate,
        priority,
        details,
        editButton,
        deleteButton
    );
    todoItem.appendChild(priorityBadge);

    todoItem.addEventListener("click", () => {
        details.hidden = !details.hidden;
    });

    todoList.appendChild(todoItem);
});



    const form = document.createElement("form");
    form.id = "todo-form";

    const titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.placeholder = "Todo title";
    titleInput.required = true;

    const descriptionInput = document.createElement("textarea");
    descriptionInput.placeholder = "Description";

    const dueDateInput = document.createElement("input");
    dueDateInput.type = "date";
    dueDateInput.required = true;

    const priorityInput = document.createElement("select");

    ["low", "medium", "high"].forEach(priority => {
        const option = document.createElement("option");
        option.value = priority;
        option.textContent = priority;
        priorityInput.appendChild(option);
    });

    const notesInput = document.createElement("textarea");
    notesInput.placeholder = "Additional notes";

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Add Todo";

    form.append(
        titleInput,
        descriptionInput,
        dueDateInput,
        priorityInput,
        notesInput,
        submitButton
    );

    form.addEventListener("submit", event => {
        event.preventDefault();

        onAddTodo({
            title: titleInput.value.trim(),
            description: descriptionInput.value.trim(),
            dueDate: dueDateInput.value,
            priority: priorityInput.value,
            notes: notesInput.value.trim()
        });
    });

    main.append(heading, todoList, form);
}

function createProjectDialog() {
    const dialog = document.createElement("dialog");
    dialog.classList.add("project-dialog");

    const heading = document.createElement("h2");
    heading.textContent = "Create New Project";

    const form = document.createElement("form");

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Enter project name";
    input.required = true;
    input.maxLength = 40;

    const buttonContainer = document.createElement("div");
    buttonContainer.classList.add("dialog-buttons");

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.textContent = "Cancel";

    const createButton = document.createElement("button");
    createButton.type = "submit";
    createButton.textContent = "Create Project";

    buttonContainer.append(cancelButton, createButton);
    form.append(input, buttonContainer);
    dialog.append(heading, form);

    document.body.appendChild(dialog);

    return {
        dialog,
        form,
        input,
        cancelButton
    };
}


export {
    createLayout,
    renderProjects,
    renderTodos,
    createProjectDialog
};
