# TodoWebApp

A small browser todo list. Tasks can be added, completed, edited, filtered, and deleted. They are stored in `localStorage`. On a first visit, five sample tasks are loaded from JSONPlaceholder.

The stylesheet is only a few lines, so the page is functional rather than designed.

## Features

- Add a task
- Mark a task complete by clicking it
- Edit a task by double-clicking and pressing Enter
- Delete a task
- Filter all, active, and completed tasks
- Clear completed tasks
- Persist tasks in `localStorage`
- Seed empty storage from `https://jsonplaceholder.typicode.com/todos?_limit=5`

## Technologies

- HTML
- CSS
- JavaScript
- localStorage
- JSONPlaceholder

## Usage

Open `toDoPage.html` in a browser. The seed request needs a network connection the first time the page is opened.

```bash
git clone https://github.com/AliMukhtarli/TodoWebApp.git
cd TodoWebApp
```

## Project structure

```text
toDoPage.html   Markup
todoApp.css     Minimal styles
app.js          Task behavior and storage
```
