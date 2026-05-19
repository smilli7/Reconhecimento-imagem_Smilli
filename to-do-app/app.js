/**
 * TaskFlow — To-Do App
 * Vanilla JS · localStorage-based · No dependencies
 *
 * DB Schema (localStorage):
 *   users:  [{ id, name, email, password }]
 *   todos:  [{ id, userId, title, type, description, done }]
 *   currentUser: { id, name, email }
 */

document.addEventListener('DOMContentLoaded', () => {

  // ─────────────────────────────────────────────
  // DATABASE (localStorage facade)
  // ─────────────────────────────────────────────
  const DB = {
    _init() {
      if (!localStorage.getItem('users')) localStorage.setItem('users', JSON.stringify([]));
      if (!localStorage.getItem('todos')) localStorage.setItem('todos', JSON.stringify([]));
    },
    getUsers()       { return JSON.parse(localStorage.getItem('users'))   || []; },
    getTodos()       { return JSON.parse(localStorage.getItem('todos'))   || []; },
    saveUsers(data)  { localStorage.setItem('users', JSON.stringify(data)); },
    saveTodos(data)  { localStorage.setItem('todos', JSON.stringify(data)); },
    getCurrentUser() {
      const raw = localStorage.getItem('currentUser');
      return raw ? JSON.parse(raw) : null;
    },
    setCurrentUser(user) { localStorage.setItem('currentUser', JSON.stringify(user)); },
    clearCurrentUser()   { localStorage.removeItem('currentUser'); },
  };

  DB._init();

  // ─────────────────────────────────────────────
  // UI — VIEW CONTROLLER
  // ─────────────────────────────────────────────
  const views = {
    login:     document.getElementById('loginView'),
    register:  document.getElementById('registerView'),
    dashboard: document.getElementById('dashboardView'),
  };

  function showView(name) {
    Object.values(views).forEach(v => v.classList.remove('active'));
    const target = views[name];
    target.classList.add('active');
    // re-trigger fade-in on the inner card
    const card = target.querySelector('.glass-card, .fade-in');
    if (card) {
      card.classList.remove('fade-in');
      void card.offsetWidth; // reflow
      card.classList.add('fade-in');
    }
  }

  // ─────────────────────────────────────────────
  // UI — FEEDBACK HELPERS
  // ─────────────────────────────────────────────
  function showError(el, msg) {
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(el._timeout);
    el._timeout = setTimeout(() => el.classList.add('hidden'), 5000);
  }

  function showSuccess(el, msg) {
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(el._timeout);
    el._timeout = setTimeout(() => el.classList.add('hidden'), 3000);
  }

  function hideMsg(el) { el.classList.add('hidden'); }

  // ─────────────────────────────────────────────
  // AUTH SERVICE
  // ─────────────────────────────────────────────
  const AuthService = {
    register(name, email, password) {
      const users = DB.getUsers();
      if (users.find(u => u.email === email)) return { error: 'Este e-mail já está cadastrado.' };
      const user = { id: Date.now().toString(), name: name.trim(), email: email.trim(), password };
      users.push(user);
      DB.saveUsers(users);
      DB.setCurrentUser({ id: user.id, name: user.name, email: user.email });
      return { success: true, user };
    },

    login(email, password) {
      const users = DB.getUsers();
      const user = users.find(u => u.email === email.trim());
      if (!user) return { error: 'E-mail não encontrado. Verifique ou crie uma conta.' };
      if (user.password !== password) return { error: 'Senha incorreta. Tente novamente.' };
      DB.setCurrentUser({ id: user.id, name: user.name, email: user.email });
      return { success: true, user };
    },

    logout() {
      DB.clearCurrentUser();
    },
  };

  // ─────────────────────────────────────────────
  // TODO SERVICE
  // ─────────────────────────────────────────────
  const TodoService = {
    getByUser(userId) {
      return DB.getTodos().filter(t => t.userId === userId);
    },

    add(userId, { title, type, description }) {
      const todos = DB.getTodos();
      const todo = {
        id: Date.now().toString(),
        userId,
        title: title.trim(),
        type,
        description: description.trim(),
        done: false,
      };
      todos.push(todo);
      DB.saveTodos(todos);
      return todo;
    },

    toggleDone(id) {
      const todos = DB.getTodos();
      const idx = todos.findIndex(t => t.id === id);
      if (idx === -1) return null;
      todos[idx].done = !todos[idx].done;
      DB.saveTodos(todos);
      return todos[idx];
    },
  };

  // ─────────────────────────────────────────────
  // DOM REFERENCES
  // ─────────────────────────────────────────────
  // Auth
  const loginForm        = document.getElementById('loginForm');
  const loginEmail       = document.getElementById('loginEmail');
  const loginPassword    = document.getElementById('loginPassword');
  const loginError       = document.getElementById('loginError');
  const goToRegisterBtn  = document.getElementById('goToRegisterBtn');

  const registerForm     = document.getElementById('registerForm');
  const registerName     = document.getElementById('registerName');
  const registerEmail    = document.getElementById('registerEmail');
  const registerPassword = document.getElementById('registerPassword');
  const registerError    = document.getElementById('registerError');
  const goToLoginBtn     = document.getElementById('goToLoginBtn');

  // Dashboard
  const logoutBtn        = document.getElementById('logoutBtn');
  const userNameDisplay  = document.getElementById('userNameDisplay');
  const taskForm         = document.getElementById('taskForm');
  const taskTitle        = document.getElementById('taskTitle');
  const taskType         = document.getElementById('taskType');
  const taskDesc         = document.getElementById('taskDesc');
  const taskFormError    = document.getElementById('taskFormError');
  const taskFormSuccess  = document.getElementById('taskFormSuccess');
  const taskList         = document.getElementById('taskList');
  const statTotal        = document.getElementById('statTotal');
  const statPending      = document.getElementById('statPending');
  const statDone         = document.getElementById('statDone');

  // ─────────────────────────────────────────────
  // RENDERING
  // ─────────────────────────────────────────────
  const TYPE_LABELS = { work: 'Trabalho', personal: 'Pessoal', study: 'Estudos' };
  const TYPE_BADGE  = { work: 'badge-work', personal: 'badge-personal', study: 'badge-study' };

  function createTodoCard(todo) {
    const card = document.createElement('div');
    card.className = `todo-card rounded-xl p-4 fade-in ${todo.done ? 'done' : ''}`;
    card.dataset.id = todo.id;

    const badgeClass = TYPE_BADGE[todo.type] || 'badge-work';
    const label      = TYPE_LABELS[todo.type] || 'Trabalho';

    card.innerHTML = `
      <div class="flex items-start justify-between gap-4">
        <div class="flex-grow min-w-0">
          <div class="flex items-center gap-2 mb-1 flex-wrap">
            <span class="todo-title text-sm font-medium text-slate-200 leading-snug">${escapeHtml(todo.title)}</span>
            <span class="${badgeClass} text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap">${label}</span>
          </div>
          ${todo.description ? `<p class="text-xs text-slate-500 mt-1 leading-relaxed">${escapeHtml(todo.description)}</p>` : ''}
        </div>
        <button
          data-toggle="${todo.id}"
          class="btn-success rounded-lg px-3 py-1.5 whitespace-nowrap flex-shrink-0 ${todo.done ? 'opacity-50 cursor-default' : ''}"
          ${todo.done ? 'disabled' : ''}
        >
          ${todo.done ? '✓ Concluída' : 'Concluir'}
        </button>
      </div>
    `;
    return card;
  }

  function renderTodos(userId) {
    const todos  = TodoService.getByUser(userId);
    const pending = todos.filter(t => !t.done);
    const done    = todos.filter(t => t.done);
    const sorted  = [...pending, ...done];

    // Stats
    statTotal.textContent   = todos.length;
    statPending.textContent = pending.length;
    statDone.textContent    = done.length;

    taskList.innerHTML = '';

    if (sorted.length === 0) {
      taskList.innerHTML = `
        <div class="glass-card rounded-2xl p-10 text-center">
          <svg class="mx-auto w-10 h-10 text-slate-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <p class="text-sm text-slate-500">Nenhuma tarefa cadastrada ainda.</p>
          <p class="text-xs text-slate-600 mt-1">Use o formulário acima para adicionar a primeira.</p>
        </div>`;
      return;
    }

    sorted.forEach(todo => taskList.appendChild(createTodoCard(todo)));
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  // ─────────────────────────────────────────────
  // NAVIGATION
  // ─────────────────────────────────────────────
  goToRegisterBtn.addEventListener('click', () => {
    loginForm.reset();
    hideMsg(loginError);
    showView('register');
  });

  goToLoginBtn.addEventListener('click', () => {
    registerForm.reset();
    hideMsg(registerError);
    showView('login');
  });

  // ─────────────────────────────────────────────
  // LOGIN
  // ─────────────────────────────────────────────
  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    hideMsg(loginError);

    const email    = loginEmail.value.trim();
    const password = loginPassword.value.trim();

    if (!email || !password) {
      showError(loginError, 'Por favor, preencha e-mail e senha.');
      return;
    }

    const result = AuthService.login(email, password);
    if (result.error) { showError(loginError, result.error); return; }

    loginForm.reset();
    enterDashboard(result.user);
  });

  // ─────────────────────────────────────────────
  // REGISTER
  // ─────────────────────────────────────────────
  registerForm.addEventListener('submit', e => {
    e.preventDefault();
    hideMsg(registerError);

    const name     = registerName.value.trim();
    const email    = registerEmail.value.trim();
    const password = registerPassword.value.trim();

    if (!name || !email || !password) {
      showError(registerError, 'Todos os campos são obrigatórios.');
      return;
    }
    if (password.length < 6) {
      showError(registerError, 'A senha deve ter no mínimo 6 caracteres.');
      return;
    }

    const result = AuthService.register(name, email, password);
    if (result.error) { showError(registerError, result.error); return; }

    registerForm.reset();
    enterDashboard(result.user);
  });

  // ─────────────────────────────────────────────
  // LOGOUT
  // ─────────────────────────────────────────────
  logoutBtn.addEventListener('click', () => {
    AuthService.logout();
    showView('login');
  });

  // ─────────────────────────────────────────────
  // ADD TASK
  // ─────────────────────────────────────────────
  taskForm.addEventListener('submit', e => {
    e.preventDefault();
    hideMsg(taskFormError);
    hideMsg(taskFormSuccess);

    const currentUser = DB.getCurrentUser();
    if (!currentUser) return;

    const title = taskTitle.value.trim();
    if (!title) {
      showError(taskFormError, 'O título da tarefa é obrigatório.');
      taskTitle.focus();
      return;
    }

    TodoService.add(currentUser.id, {
      title,
      type: taskType.value,
      description: taskDesc.value,
    });

    taskForm.reset();
    showSuccess(taskFormSuccess, 'Tarefa adicionada com sucesso!');
    renderTodos(currentUser.id);
    taskTitle.focus();
  });

  // ─────────────────────────────────────────────
  // TOGGLE DONE (event delegation)
  // ─────────────────────────────────────────────
  taskList.addEventListener('click', e => {
    const btn = e.target.closest('[data-toggle]');
    if (!btn || btn.disabled) return;

    const id = btn.dataset.toggle;
    TodoService.toggleDone(id);

    const currentUser = DB.getCurrentUser();
    if (currentUser) renderTodos(currentUser.id);
  });

  // ─────────────────────────────────────────────
  // ENTER DASHBOARD
  // ─────────────────────────────────────────────
  function enterDashboard(user) {
    userNameDisplay.textContent = user.name;
    renderTodos(user.id);
    showView('dashboard');
  }

  // ─────────────────────────────────────────────
  // BOOTSTRAP — restore session
  // ─────────────────────────────────────────────
  const currentUser = DB.getCurrentUser();
  if (currentUser) {
    enterDashboard(currentUser);
  } else {
    showView('login');
  }

});
