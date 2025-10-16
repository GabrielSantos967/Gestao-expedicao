const orders = [
    { id: 1, destino: "São Paulo", transportadora: "Transportadora A", status: "Pronto", prioridade: "Normal" },
    { id: 2, destino: "Rio de Janeiro", transportadora: "Transportadora B", status: "Reter", prioridade: "Urgente" },
    { id: 3, destino: "Curitiba", transportadora: "Transportadora C", status: "Enviado", prioridade: "Crítico" },
    { id: 4, destino: "Belo Horizonte", transportadora: "Transportadora A", status: "Pronto", prioridade: "Normal" },
];


function renderTable() {
    const tbody = document.querySelector("#ordersTable tbody");
    tbody.innerHTML = "";

    const searchText = document.getElementById("searchInput").value.toLowerCase();
    const statusFilter = document.getElementById("statusFilter").value;
    const priorityFilter = document.getElementById("priorityFilter").value;

    orders
        .filter(order => {
            return (
                (order.destino.toLowerCase().includes(searchText) || order.transportadora.toLowerCase().includes(searchText)) &&
                (statusFilter === "" || order.status === statusFilter) &&
                (priorityFilter === "" || order.prioridade === priorityFilter)
            );
        })
        .forEach(order => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${order.id}</td>
                <td>${order.destino}</td>
                <td>${order.transportadora}</td>
                <td>${order.status}</td>
                <td><span class="badge ${getPriorityClass(order.prioridade)}">${order.prioridade}</span></td>
                <td>
                    <button class="btn btn-success btn-sm action-btn" onclick="markSent(${order.id})">Enviado</button>
                    <button class="btn btn-warning btn-sm action-btn" onclick="markHold(${order.id})">Reter</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
}

function getPriorityClass(priority) {
    switch(priority) {
        case "Normal": return "badge-normal";
        case "Urgente": return "badge-urgente";
        case "Crítico": return "badge-critico";
        default: return "";
    }
}

function markSent(id) {
    const order = orders.find(o => o.id === id);
    if(order) {
        order.status = "Enviado";
        renderTable();
    }
}

function markHold(id) {
    const order = orders.find(o => o.id === id);
    if(order) {
        order.status = "Reter";
        renderTable();
    }
}

document.getElementById("searchInput").addEventListener("input", renderTable);
document.getElementById("statusFilter").addEventListener("change", renderTable);
document.getElementById("priorityFilter").addEventListener("change", renderTable);

renderTable();
