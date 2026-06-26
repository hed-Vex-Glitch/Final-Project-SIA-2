/* =========================================================
   ERP CORE CONFIG
========================================================= */

const STATUS_CONFIG = {
    Pending: "warning",
    Approved: "success",
    Rejected: "danger",
    Completed: "primary",
};

document.addEventListener("DOMContentLoaded", () => {
    initERP();
});

/* =========================================================
   INIT SYSTEM
========================================================= */
function initERP() {
    loadDashboard();
    loadPurchaseOrders();
    loadSuppliersDropdown();
}

/* =========================================================
   SAFE DOM HELPER
========================================================= */
function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value ?? 0;
}

/* =========================================================
   DASHBOARD (ERP AGGREGATED METRICS)
========================================================= */
async function loadDashboard() {
    try {
        const res = await fetch(`${API_URL}/dashboard`);
        if (!res.ok) throw new Error("Dashboard load failed");

        const data = await res.json();

        // ===============================
        // Supplier Metrics
        // ===============================
        const supplierTotal = data.totalSuppliers ?? 0;
        const supplierActive = data.activeSuppliers ?? 0;
        const supplierPending = data.pendingSuppliers ?? 0;
        const supplierBlacklisted = data.blacklistedSuppliers ?? 0;

        // ===============================
        // We fetch PO separately for ERP aggregation
        // ===============================
        const poRes = await fetch(`${API_URL}/purchase-orders`);
        const pos = poRes.ok ? await poRes.json() : [];

        const poTotal = pos.length;

        let poApproved = 0;
        let poPending = 0;
        let poRejected = 0;

        pos.forEach((po) => {
            const status = po.status ?? "Pending";

            if (status === "Approved") poApproved++;
            else if (status === "Pending") poPending++;
            else if (status === "Rejected") poRejected++;
        });

        // ===============================
        // ERP COMBINED METRICS
        // ===============================
        setText("totalSuppliers", supplierTotal + poTotal);
        setText("activeSuppliers", supplierActive + poApproved);
        setText("pendingSuppliers", supplierPending + poPending);
        setText("blacklistedSuppliers", supplierBlacklisted + poRejected);

        renderRecentSuppliers(data.recentSuppliers || []);
    } catch (err) {
        console.error("Dashboard Error:", err);
        alert("Failed to load dashboard data.");
    }
}

/* =========================================================
   SUPPLIERS RENDER (COLOR FIXED)
========================================================= */
function renderRecentSuppliers(suppliers) {
    const table = document.getElementById("recentSuppliersTable");
    if (!table) return;

    const statusMap = {
        Active: "success",
        Pending: "warning",
        Inactive: "secondary",
        Blacklisted: "danger",
    };

    if (!suppliers.length) {
        table.innerHTML = `
            <tr>
                <td colspan="4" class="text-center">
                    No suppliers found
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = suppliers
        .map((s) => {
            const status = s.status ?? "Unknown";
            const badge = statusMap[status] ?? "secondary";

            return `
                <tr>
                    <td>${s.supplier_code ?? "-"}</td>
                    <td>${s.supplier_name ?? "-"}</td>
                    <td>${s.supplier_type ?? "-"}</td>
                    <td>
                        <span class="badge bg-${badge}">
                            ${status}
                        </span>
                    </td>
                </tr>
            `;
        })
        .join("");
}

/* =========================================================
   PURCHASE ORDER MODULE
========================================================= */
async function loadPurchaseOrders() {
    try {
        const res = await fetch(`${API_URL}/purchase-orders`);
        if (!res.ok) throw new Error("PO load failed");

        const data = await res.json();
        renderPOs(data || []);
    } catch (err) {
        console.error("PO Error:", err);
    }
}

/* =========================================================
   RENDER PURCHASE ORDERS
========================================================= */
function renderPOs(pos) {
    const table = document.getElementById("poTableBody");
    if (!table) return;

    const STATUS_COLOR = {
        Pending: "warning",
        Approved: "success",
        Rejected: "danger",
        Completed: "primary",
    };

    if (!pos.length) {
        table.innerHTML = `
            <tr>
                <td colspan="5" class="text-center py-2">
                    No Purchase Orders found
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = pos
        .map((po) => {
            const status = po.status ?? "Pending";
            const badge = STATUS_COLOR[status] ?? "secondary";

            return `
            <tr>
                <td>${po.po_number ?? "PO-" + po.id}</td>
                <td>${po.supplier?.supplier_name ?? "N/A"}</td>
                <td>${po.order_date ?? "-"}</td>

                <td>
                    <span class="badge bg-${badge}">
                        ${status}
                    </span>
                </td>

                <td class="d-flex gap-1 flex-wrap">

                    <button class="btn btn-sm btn-warning"
                        onclick="updateStatus(${po.id}, 'Pending')">
                        Pending
                    </button>

                    <button class="btn btn-sm btn-success"
                        onclick="updateStatus(${po.id}, 'Approved')">
                        Approve
                    </button>

                    <button class="btn btn-sm btn-danger"
                        onclick="updateStatus(${po.id}, 'Rejected')">
                        Reject
                    </button>

                    <button class="btn btn-sm btn-primary"
                        onclick="updateStatus(${po.id}, 'Completed')">
                        Complete
                    </button>

                    <button class="btn btn-sm btn-outline-danger"
                        onclick="deletePO(${po.id})">
                        Delete
                    </button>

                </td>
            </tr>
        `;
        })
        .join("");
}

/* =========================================================
   UPDATE STATUS
========================================================= */
async function updateStatus(id, status) {
    try {
        const res = await fetch(`${API_URL}/purchase-orders/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status }),
        });

        if (!res.ok) throw new Error("Status update failed");

        await loadPurchaseOrders();
        await loadDashboard(); // ERP sync
    } catch (err) {
        console.error("Update Error:", err);
        alert("Failed to update status");
    }
}

/* =========================================================
   SUPPLIER DROPDOWN
========================================================= */
async function loadSuppliersDropdown() {
    try {
        const res = await fetch(`${API_URL}/suppliers`);
        if (!res.ok) throw new Error("Supplier load failed");

        const data = await res.json();

        const select = document.getElementById("supplier_id");
        if (!select) return;

        select.innerHTML = `<option value="">Select Supplier</option>`;

        select.innerHTML += data
            .map(
                (s) => `
                <option value="${s.supplier_id}">
                    ${s.supplier_name}
                </option>
            `,
            )
            .join("");
    } catch (err) {
        console.error("Dropdown Error:", err);
    }
}

/* =========================================================
   MODAL CONTROL
========================================================= */
function openPOForm() {
    const modal = document.getElementById("poForm");
    if (modal) modal.style.display = "flex";
}

function closePOForm() {
    const modal = document.getElementById("poForm");
    if (modal) modal.style.display = "none";
}

/* =========================================================
   SAVE PURCHASE ORDER
========================================================= */
async function savePO() {
    const payload = {
        supplier_id: document.getElementById("supplier_id").value,
        order_date: document.getElementById("order_date").value,
        expected_delivery_date: document.getElementById(
            "expected_delivery_date",
        ).value,
        notes: document.getElementById("notes").value,
        status: "Pending",
    };

    try {
        const res = await fetch(`${API_URL}/purchase-orders`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        if (!res.ok) throw new Error("PO creation failed");

        closePOForm();
        await loadPurchaseOrders();
        await loadDashboard();
    } catch (err) {
        console.error("Save Error:", err);
        alert("Failed to create Purchase Order");
    }
}

/* =========================================================
   DELETE PURCHASE ORDER
========================================================= */
async function deletePO(id) {
    if (!confirm("Delete this Purchase Order?")) return;

    try {
        const res = await fetch(`${API_URL}/purchase-orders/${id}`, {
            method: "DELETE",
        });

        if (!res.ok) throw new Error("Delete failed");

        await loadPurchaseOrders();
        await loadDashboard();
    } catch (err) {
        console.error("Delete Error:", err);
        alert("Failed to delete Purchase Order");
    }
}
