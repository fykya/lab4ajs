const URL = 'https://typicode.com';

function getWithCallback(endpoint, callback) {
  const xhr = new XMLHttpRequest();
  xhr.open('GET', URL + endpoint);
  xhr.onload = function () {
    const data = JSON.parse(xhr.responseText);
    callback(data);
  };
  xhr.send();
}

function getSortedPostsCallback(callback) {
  getWithCallback('/posts', function (posts) {
    const sorted = posts.sort((a, b) => b.title.length - a.title.length);
    callback(sorted);
  });
}

function getSortedCommentsCallback(callback) {
  getWithCallback('/comments', function (comments) {
    const sorted = comments.sort((a, b) => a.name.localeCompare(b.name));
    callback(sorted);
  });
}

function getFilteredUsersPromise() {
  return fetch(URL + '/users')
    .then(response => response.json())
    .then(users => {
      return users.map(user => ({
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone
      }));
    });
}

function getUncompletedTodosPromise() {
  return fetch(URL + '/todos')
    .then(response => response.json())
    .then(todos => todos.filter(todo => !todo.completed));
}

async function getSortedPostsAsync() {
  const response = await fetch(URL + '/posts');
  const posts = await response.json();
  return posts.sort((a, b) => b.title.length - a.title.length);
}

async function getSortedCommentsAsync() {
  const response = await fetch(URL + '/comments');
  const comments = await response.json();
  return comments.sort((a, b) => a.name.localeCompare(b.name));
}

async function getFilteredUsersAsync() {
  const response = await fetch(URL + '/users');
  const users = await response.json();
  return users.map(user => ({
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
    phone: user.phone
  }));
}

async function getUncompletedTodosAsync() {
  const response = await fetch(URL + '/todos');
  const todos = await response.json();
  return todos.filter(todo => !todo.completed);
}

getSortedPostsCallback(data => console.log(data));
getSortedCommentsCallback(data => console.log(data));

getFilteredUsersPromise().then(data => console.log(data));
getUncompletedTodosPromise().then(data => console.log(data));

async function runAllAsync() {
  console.log(await getSortedPostsAsync());
  console.log(await getSortedCommentsAsync());
  console.log(await getFilteredUsersAsync());
  console.log(await getUncompletedTodosAsync());
}

runAllAsync();
