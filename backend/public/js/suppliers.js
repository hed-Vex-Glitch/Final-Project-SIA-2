document.addEventListener("DOMContentLoaded", () => {
    loadSuppliers();

    // Live Search
    document
        .getElementById("searchSupplier")
        .addEventListener("keyup", searchSuppliers);
});

let suppliers = [];

// ===============================
// LOAD SUPPLIERS
// ===============================
async function loadSuppliers() {
    try {
        const response = await fetch(`${API_URL}/suppliers`);

        if (!response.ok) {
            throw new Error("Failed to load suppliers.");
        }

        suppliers = await response.json();

        displaySuppliers(suppliers);
    } catch (error) {
        console.error(error);
        alert("Unable to load suppliers.");
    }
}

// ===============================
// DISPLAY TABLE
// ===============================
function displaySuppliers(data) {
    const tableBody = document.getElementById("supplierTableBody");

    tableBody.innerHTML = "";

    if (data.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">
                    No suppliers found.
                </td>
            </tr>
        `;

        return;
    }

    data.forEach((supplier) => {
        let badgeColor = "secondary";

        switch (supplier.status) {
            case "Active":
                badgeColor = "success";
                break;

            case "Pending":
                badgeColor = "warning";
                break;

            case "Inactive":
                badgeColor = "secondary";
                break;

            case "Blacklisted":
                badgeColor = "danger";
                break;
        }

        tableBody.innerHTML += `
            <tr>

                <td>${supplier.supplier_code}</td>

                <td>${supplier.supplier_name}</td>

                <td>${supplier.supplier_type ?? "-"}</td>

                <td>${supplier.rating ?? "-"}</td>

                <td>

                    <span class="badge bg-${badgeColor}">
                        ${supplier.status}
                    </span>

                </td>

                <td>

                    <button
                        class="btn btn-warning btn-sm me-1"
                        onclick="editSupplier(${supplier.supplier_id})">

                        <i class="bi bi-pencil"></i>

                    </button>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="deleteSupplier(${supplier.supplier_id})">

                        <i class="bi bi-trash"></i>

                    </button>

                </td>

            </tr>
        `;
    });
}

// ===============================
// EDIT SUPPLIER
// ===============================
function editSupplier(id) {
    window.location.href = `add-supplier.html?id=${id}`;
}

// ===============================
// DELETE SUPPLIER
// ===============================
async function deleteSupplier(id) {
    if (!confirm("Are you sure you want to delete this supplier?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/suppliers/${id}`, {
            method: "DELETE",

            headers: {
                Accept: "application/json",
            },
        });

        if (response.ok) {
            alert("Supplier deleted successfully.");

            loadSuppliers();
        } else {
            alert("Unable to delete supplier.");
        }
    } catch (error) {
        console.error(error);

        alert("Server connection failed.");
    }
}

// ===============================
// LIVE SEARCH
// ===============================
function searchSuppliers() {
    const keyword = document
        .getElementById("searchSupplier")
        .value.toLowerCase();

    const filtered = suppliers.filter(
        (supplier) =>
            supplier.supplier_code.toLowerCase().includes(keyword) ||
            supplier.supplier_name.toLowerCase().includes(keyword) ||
            supplier.supplier_type.toLowerCase().includes(keyword) ||
            supplier.status.toLowerCase().includes(keyword),
    );

    displaySuppliers(filtered);
}
