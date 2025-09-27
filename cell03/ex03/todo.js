// function setCookie(name, value, days = 365) {
//     const expires = new Date(Date.now() + days*24*60*60*1000).toUTCString();
//     document.cookie = encodeURIComponent(name) + "=" + encodeURIComponent(value) +
//                       "; expires=" + expires + "; path=/";
// }
//   function getCookie(name) {
//     const key = encodeURIComponent(name) + "=";
//     const part = document.cookie.split(";").map(c => c.trim()).find(c => c.startsWith(key));
//     return part ? decodeURIComponent(part.slice(key.length)) : null;
//   }


 // swap just these two functions
 function loadTodos() {
  try { return JSON.parse(localStorage.getItem("todos") || "[]"); } catch { return []; }
}
function saveTodos(list) {
  localStorage.setItem("todos", JSON.stringify(list));
}

const ftList = document.getElementById("ft_list");
const addBtn = document.getElementById("addBtn");


function renderTodos(todos) {
    ftList.innerHTML = "";
    todos.forEach((text, idx) => {
      const item = document.createElement("div");
      item.className = "todo";
      item.textContent = text;
  
      // Click to delete (with confirm) and remove from DOM & storage
      item.addEventListener("click", () => {
        if (confirm("Do you want to remove this TO DO?")) {
          const current = loadTodos();
          current.splice(idx, 1);
          saveTodos(current);
          renderTodos(current);
        }
      });
  
      ftList.appendChild(item);
    });
  }

  function addTodo(text) {
    const t = text.trim();
    if (!t) {
        alert("TO DO cannot be empty!");
        return;
    }
    const todos = loadTodos();
    todos.unshift(t);          // add at TOP
    saveTodos(todos);
    renderTodos(todos);
  }
  
  // Initial render from cookie
  renderTodos(loadTodos());
  
  // New button → prompt → add
  addBtn.addEventListener("click", () => {
    const val = prompt("Enter a new TO DO item:");
    if (val !== null) addTodo(val);
  });