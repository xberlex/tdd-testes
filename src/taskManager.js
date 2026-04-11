// ============================================================
// taskManager.js — Regras de negócio do gerenciador de tarefas
// ============================================================

// ------------------------------------------------------------
// Validação
// ------------------------------------------------------------
let _nextId = 1;

/**
 * Reseta o contador de IDs (útil para testes determinísticos).
 */
export function resetId() {
  _nextId = 1;
}

export function validateTitle(title) {
  if (typeof title !== 'string') {
    return false;
  }

  const trimmed = title.trim();
  return trimmed.length >= 3;
}

// ------------------------------------------------------------
// Criação
// ------------------------------------------------------------

export function createTask(title, priority = 'medium') {
  if (!validateTitle(title)) {
    throw new Error('Título inválido');
  }

  if (!validatePriority(priority)) {
    throw new Error('Prioridade inválida');
  }

  return {
    id: _nextId++,
    title: title.trim(),
    completed: false,
    priority,
  };
}

// ------------------------------------------------------------
// Adição com validação
// ------------------------------------------------------------

export function addTask(tasks, title, priority) {
  if (!validateTitle(title)) {
    throw new Error('Título inválido: deve ser uma string com pelo menos 3 caracteres.');
  }

  if (isDuplicate(tasks, title)) {
    throw new Error('Tarefa duplicada');
  }

  const newTask = createTask(title, priority);
  return [...tasks, newTask];
}

// ------------------------------------------------------------
// Alteração de estado
// ------------------------------------------------------------

export function toggleTask(task) {
  return {
    ...task,
    completed: !task.completed,
  };
}

// ------------------------------------------------------------
// Remoção
// ------------------------------------------------------------

export function removeTask(tasks, taskId) {
  return tasks.filter((task) => task.id !== taskId);
}

// ------------------------------------------------------------
// Filtros
// ------------------------------------------------------------

export function filterTasks(tasks, status) {
  switch (status) {
    case 'completed':
      return tasks.filter((task) => task.completed === true);
    case 'pending':
      return tasks.filter((task) => task.completed === false);
    case 'all':
    default:
      return [...tasks];
  }
}

// ------------------------------------------------------------
// Contagens
// ------------------------------------------------------------

export function countTasks(tasks) {
  return tasks.length;
}

export function countCompleted(tasks) {
  return tasks.filter((task) => task.completed === true).length;
}

export function countPending(tasks) {
  return tasks.filter((task) => task.completed === false).length;
}

// ------------------------------------------------------------
// Validação de prioridade
// ------------------------------------------------------------

export function validatePriority(priority) {
  return ['low', 'medium', 'high'].includes(priority);
}

// ------------------------------------------------------------
// validação de filtro
// ------------------------------------------------------------

export function filterByPriority(tasks, priority) {
  return tasks.filter(task => task.priority === priority);
}

// ------------------------------------------------------------
// Impedir tarefas duplicadas
// ------------------------------------------------------------

export function isDuplicate(tasks, title) {
  if (typeof title !== 'string') return false;

  const normalized = title.trim().toLowerCase();

  return tasks.some(
    task => task.title.trim().toLowerCase() === normalized
  );
}

// ------------------------------------------------------------
// Ordenação de tarefas
// ------------------------------------------------------------

export function sortTasks(tasks) {
  const pending = tasks.filter(task => task.completed === false);
  const completed = tasks.filter(task => task.completed === true);

  return [...pending, ...completed];
}

// ------------------------------------------------------------
// Busca por Texto
// ------------------------------------------------------------

export function searchTasks(tasks, query) {
  if (!query || query.trim() === '') {
    return [...tasks]; // retorna todas (imutabilidade)
  }

  const normalized = query.toLowerCase();

  return tasks.filter(task =>
    task.title.toLowerCase().includes(normalized)
  );
}