// Aquí pega el contenido de tu JSON del tablero de Trello
const trelloData = null; // Reemplaza con tus datos

function formatDate(dateString) {
  if (!dateString) return 'Sin fecha';
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function getRandomColor() {
  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'];
  return colors[Math.floor(Math.random() * colors.length)];
}

function renderBoard(data) {
  if (!data) {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('empty-state').style.display = 'block';
    return;
  }

  // Update header
  document.getElementById('board-name').textContent = data.name || 'Sin nombre';
  document.getElementById('board-desc').textContent = data.desc || 'Sin descripción disponible';

  // Calculate stats
  const totalLists = data.lists ? data.lists.length : 0;
  let totalCards = 0;
  const totalMembers = data.members ? data.members.length : 0;
  const totalLabels = data.labels ? data.labels.length : 0;

  if (data.lists) {
    data.lists.forEach(list => {
      if (list.cards) totalCards += list.cards.length;
    });
  }

  // Update stats
  document.getElementById('total-lists').textContent = totalLists;
  document.getElementById('total-cards').textContent = totalCards;
  document.getElementById('total-members').textContent = totalMembers;
  document.getElementById('total-labels').textContent = totalLabels;

  // Render lists
  const listsContainer = document.getElementById('lists');
  listsContainer.innerHTML = '';

  if (data.lists && data.lists.length > 0) {
    data.lists.forEach(list => {
      const listElement = createListElement(list, data.labels || []);
      listsContainer.appendChild(listElement);
    });

    document.getElementById('loading').style.display = 'none';
    document.getElementById('lists').style.display = 'block';
  } else {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('empty-state').style.display = 'block';
  }
}

function createListElement(list, labels) {
  const col = document.createElement('div');
  col.className = 'col-lg-4 col-md-6 mb-4';

  const cardCount = list.cards ? list.cards.length : 0;

  col.innerHTML = `
    <div class="list-card fade-in">
      <div class="list-header">
        <div class="d-flex justify-content-between align-items-center">
          <h3 class="list-title">${list.name || 'Sin nombre'}</h3>
          <span class="list-count">${cardCount} tarjeta${cardCount !== 1 ? 's' : ''}</span>
        </div>
      </div>
      <div class="card-body p-3">
        ${list.cards && list.cards.length > 0 ? 
          list.cards.map(card => createCardElement(card, labels)).join('') :
          '<div class="text-center text-muted py-4"><i class="fas fa-inbox fa-2x mb-2"></i><br>No hay tarjetas</div>'
        }
      </div>
    </div>
  `;

  return col;
}

function createCardElement(card, labels) {
  const cardLabels = card.labels || [];
  const dueDate = card.due ? formatDate(card.due) : null;
  
  return `
    <div class="card-item">
      <div class="card-name">${card.name || 'Sin nombre'}</div>
      ${card.desc ? `<div class="card-description">${card.desc}</div>` : ''}
      <div class="card-meta">
        ${cardLabels.map(label => 
          `<span class="label-item" style="background-color: ${label.color || getRandomColor()}">${label.name || 'Sin etiqueta'}</span>`
        ).join('')}
        ${dueDate ? `<span class="meta-item"><i class="fas fa-calendar-alt"></i> ${dueDate}</span>` : ''}
        ${card.members && card.members.length > 0 ? 
          `<span class="meta-item"><i class="fas fa-users"></i> ${card.members.length}</span>` : ''
        }
        ${card.attachments && card.attachments.length > 0 ? 
          `<span class="meta-item"><i class="fas fa-paperclip"></i> ${card.attachments.length}</span>` : ''
        }
        ${card.checklists && card.checklists.length > 0 ? 
          `<span class="meta-item"><i class="fas fa-check-square"></i> ${card.checklists.length}</span>` : ''
        }
      </div>
    </div>
  `;
}

// Initialize the report
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => {
    renderBoard(trelloData);
  }, 1000);
});

// Para usar con datos reales, reemplaza 'trelloData' con tu objeto JSON de Trello
// Ejemplo de uso:
/*
const trelloData = {
  name: "Mi Tablero de Proyecto",
  desc: "Tablero para gestionar las tareas del proyecto",
  lists: [
    {
      name: "Por Hacer",
      cards: [
        {
          name: "Tarea 1",
          desc: "Descripción de la tarea 1",
          due: "2024-01-15T00:00:00.000Z",
          labels: [
            { name: "Urgente", color: "#ff6b6b" },
            { name: "Frontend", color: "#4ecdc4" }
          ]
        }
      ]
    }
  ],
  members: [],
  labels: []
};
*/