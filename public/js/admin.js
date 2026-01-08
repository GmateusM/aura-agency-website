document.addEventListener('DOMContentLoaded', () => {
    loadLeads();
    loadAdminModels();
    setupAddModelForm();
});

function showSection(sectionId) {
    document.getElementById('leads-section').style.display = 'none';
    document.getElementById('models-section').style.display = 'none';
    document.getElementById(`${sectionId}-section`).style.display = 'block';

    document.querySelectorAll('.sidebar-menu button').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

async function loadLeads() {
    const tbody = document.querySelector('#leads-table tbody');
    try {
        const res = await fetch('/api/leads');
        const leads = await res.json();

        tbody.innerHTML = '';
        leads.forEach(lead => {
            const date = new Date(lead.date).toLocaleDateString('pt-BR');
            const row = `
                <tr>
                    <td>${date}</td>
                    <td>${lead.name}</td>
                    <td>${lead.email}</td>
                    <td>${lead.company || '-'}</td>
                    <td>${lead.message}</td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    } catch (err) {
        console.error('Erro ao carregar leads:', err);
    }
}

async function loadAdminModels() {
    const grid = document.getElementById('admin-models-list');
    try {
        const res = await fetch('/api/models');
        const models = await res.json();

        grid.innerHTML = '';
        models.forEach(model => {
            const card = document.createElement('div');
            card.className = 'model-card';
            card.innerHTML = `
                <img src="${model.imageUrl}" alt="${model.name}" class="model-image" style="height: 200px;">
                <div class="model-info">
                    <h3 class="model-name">${model.name}</h3>
                    <button onclick="deleteModel('${model._id}')" style="background: red; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer; margin-top: 10px;">Remover</button>
                </div>
            `;
            grid.appendChild(card);
        });
    } catch (err) {
        console.error('Erro ao carregar modelos:', err);
    }
}

async function deleteModel(id) {
    if (!confirm('Tem certeza que deseja remover esta modelo?')) return;

    try {
        const res = await fetch(`/api/models/${id}`, { method: 'DELETE' });
        if (res.ok) {
            loadAdminModels();
        } else {
            alert('Erro ao remover modelo');
        }
    } catch (err) {
        console.error(err);
    }
}

function setupAddModelForm() {
    const form = document.getElementById('add-model-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Format stats object
        const payload = {
            name: data.name,
            bio: data.bio,
            category: data.category,
            imageUrl: data.imageUrl,
            stats: {
                followers: data.followers,
                engagement: data.engagement
            }
        };

        try {
            const res = await fetch('/api/models', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                alert('Modelo adicionada com sucesso!');
                form.reset();
                loadAdminModels();
            } else {
                alert('Erro ao adicionar modelo');
            }
        } catch (err) {
            console.error(err);
        }
    });
}

// Expose functions to global scope for onclick events
window.showSection = showSection;
window.deleteModel = deleteModel;
