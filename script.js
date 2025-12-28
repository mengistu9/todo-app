// =============================================
// COMPLETE WORKING TODO APP - SIMPLE VERSION
// =============================================

// WAIT for the page to fully load
window.addEventListener('DOMContentLoaded', function() {
    
    console.log("✅ Page is loaded! JavaScript is running!");
    
    // =============================================
    // STEP 1: FIND ALL OUR HTML TOYS
    // =============================================
    
    // The TYPE BOX where we write tasks
    const todoInput = document.getElementById('todoInput');
    console.log("Found input box:", todoInput);
    
    // The GREEN ADD BUTTON
    const addBtn = document.getElementById('addBtn');
    console.log("Found add button:", addBtn);
    
    // The EMPTY BUCKET where tasks will show up
    const todoList = document.getElementById('todoList');
    console.log("Found todo list:", todoList);
    
    // =============================================
    // STEP 2: MAKE A TOY BOX TO REMEMBER TASKS
    // =============================================
    
    // This is our magic memory box
    let todos = [];
    console.log("Created empty todo box");
    
    // =============================================
    // STEP 3: MAGIC SPELL TO ADD A TASK
    // =============================================
    
    function addTodo() {
        console.log("🎯 ADD BUTTON CLICKED!");
        
        // 1. Get what you typed
        const taskText = todoInput.value;
        console.log("You typed:", taskText);
        
        // 2. Check if it's empty
        if (taskText.trim() === '') {
            console.log("❌ Empty! Showing alert...");
            alert("Please type something first!");
            return; // Stop here
        }
        
        // 3. Make a NEW TASK TOY
        const newTodo = {
            id: Date.now(),       // Unique number (like a name tag)
            text: taskText,       // The words you typed
            completed: false      // Not done yet
        };
        console.log("Created new todo:", newTodo);
        
        // 4. Put toy in the toy box
        todos.push(newTodo);
        console.log("Added to todos array. Now we have", todos.length, "todos");
        
        // 5. SHOW all toys on screen
        renderTodos();
        
        // 6. Clear the type box
        todoInput.value = '';
        console.log("Cleared input box");
        
        // 7. Put cursor back in box
        todoInput.focus();
        console.log("Focused on input box");
    }
    
    // =============================================
    // STEP 4: MAGIC SPELL TO SHOW ALL TASKS
    // =============================================
    
    function renderTodos() {
        console.log("🎨 Painting todos on screen...");
        console.log("We have", todos.length, "todos to show");
        
        // 1. EMPTY the bucket first
        todoList.innerHTML = '';
        console.log("Emptied the todo list");
        
        // 2. If no todos, show a message
        if (todos.length === 0) {
            console.log("No todos to show");
            const emptyMsg = document.createElement('li');
            emptyMsg.textContent = "No tasks yet. Add one above!";
            emptyMsg.style.color = 'gray';
            emptyMsg.style.fontStyle = 'italic';
            todoList.appendChild(emptyMsg);
            return;
        }
        
        // 3. For EACH todo in our toy box...
        todos.forEach(function(todo, index) {
            console.log("Painting todo #" + index + ":", todo.text);
            
            // A. Create a new LINE ITEM (li)
            const li = document.createElement('li');
            li.className = 'todo-item';
            li.style.margin = '10px 0';
            li.style.padding = '15px';
            li.style.backgroundColor = '#ffffcc';
            li.style.borderRadius = '10px';
            li.style.display = 'flex';
            li.style.alignItems = 'center';
            
            // B. Create CHECKBOX
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = todo.completed;
            checkbox.style.marginRight = '10px';
            checkbox.style.width = '20px';
            checkbox.style.height = '20px';
            
            // When checkbox is clicked
            checkbox.addEventListener('change', function() {
                console.log("✓ Checkbox clicked for:", todo.text);
                todo.completed = !todo.completed;
                renderTodos();
            });
            
            // C. Create TEXT
            const span = document.createElement('span');
            span.textContent = todo.text;
            span.style.flex = '1';
            span.style.fontSize = '18px';
            span.style.cursor = 'pointer';
            
            // If completed, cross it out
            if (todo.completed) {
                span.style.textDecoration = 'line-through';
                span.style.color = 'gray';
                li.style.backgroundColor = '#e0ffe0';
                console.log("Todo is completed:", todo.text);
            }
            
            // D. Create DELETE BUTTON
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '🗑️ Delete';
            deleteBtn.style.backgroundColor = '#ff4444';
            deleteBtn.style.color = 'white';
            deleteBtn.style.border = 'none';
            deleteBtn.style.padding = '8px 12px';
            deleteBtn.style.borderRadius = '5px';
            deleteBtn.style.cursor = 'pointer';
            deleteBtn.style.marginLeft = '10px';
            
            // When delete button is clicked
            deleteBtn.addEventListener('click', function() {
                console.log("🗑️ Deleting todo:", todo.text);
                todos.splice(index, 1);
                renderTodos();
            });
            
            // E. PUT EVERYTHING TOGETHER
            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(deleteBtn);
            
            // F. PUT IN THE BUCKET
            todoList.appendChild(li);
        });
        
        console.log("✅ Finished painting todos!");
    }
    
    // =============================================
    // STEP 5: CONNECT BUTTONS TO MAGIC
    // =============================================
    
    console.log("🔗 Connecting add button...");
    
    // When GREEN BUTTON is clicked
    addBtn.addEventListener('click', addTodo);
    console.log("✅ Add button connected!");
    
    // When ENTER KEY is pressed in input
    todoInput.addEventListener('keypress', function(event) {
        console.log("⌨️ Key pressed:", event.key);
        if (event.key === 'Enter') {
            console.log("Enter key pressed! Adding todo...");
            addTodo();
        }
    });
    console.log("✅ Enter key connected!");
    
    // =============================================
    // STEP 6: TEST EVERYTHING IS WORKING
    // =============================================
    
    console.log("🚀 Todo app is READY! Try adding a task!");
    console.log("=".repeat(50));
    
    // Show initial empty state
    renderTodos();
});