const form = document.getElementById("supplierForm");
const pageTitle = document.getElementById("pageTitle");
const submitBtn = document.getElementById("submitBtn");

// Get supplier ID from URL
const urlParams = new URLSearchParams(window.location.search);
const supplierId = urlParams.get("id");

// =========================
// EDIT MODE
// =========================
if (supplierId) {
    pageTitle.textContent = "Edit Supplier";

    submitBtn.innerHTML = `
        <i class="bi bi-pencil-square"></i>
        Update Supplier
    `;

    loadSupplier();
}

// =========================
// LOAD SUPPLIER DATA
// =========================
async function loadSupplier() {
    try {
        const response = await fetch(`${API_URL}/suppliers/${supplierId}`);

        if (!response.ok) {
            throw new Error("Supplier not found.");
        }

        const supplier = await response.json();

        document.getElementById("supplier_code").value =
            supplier.supplier_code || "";

        document.getElementById("supplier_name").value =
            supplier.supplier_name || "";

        document.getElementById("supplier_type").value =
            supplier.supplier_type || "";

        document.getElementById("tax_id").value = supplier.tax_id || "";

        document.getElementById("payment_terms").value =
            supplier.payment_terms || "";

        document.getElementById("currency_code").value =
            supplier.currency_code || "";

        document.getElementById("default_lead_time_days").value =
            supplier.default_lead_time_days || "";

        document.getElementById("rating").value = supplier.rating || "";

        document.getElementById("status").value = supplier.status || "";
    } catch (error) {
        console.error(error);
        alert("Unable to load supplier data.");
    }
}

// =========================
// SAVE / UPDATE
// =========================
form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const supplier = {
        supplier_code: document.getElementById("supplier_code").value,
        supplier_name: document.getElementById("supplier_name").value,
        supplier_type: document.getElementById("supplier_type").value,
        tax_id: document.getElementById("tax_id").value,
        payment_terms: document.getElementById("payment_terms").value,
        currency_code: document.getElementById("currency_code").value,
        default_lead_time_days: document.getElementById(
            "default_lead_time_days",
        ).value,
        rating: document.getElementById("rating").value,
        status: document.getElementById("status").value,
    };

    try {
        let response;

        // UPDATE
        if (supplierId) {
            response = await fetch(`${API_URL}/suppliers/${supplierId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify(supplier),
            });
        }
        // CREATE
        else {
            response = await fetch(`${API_URL}/suppliers`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify(supplier),
            });
        }

        const data = await response.json();

        if (response.ok) {
            alert(
                supplierId
                    ? "Supplier updated successfully!"
                    : "Supplier added successfully!",
            );

            window.location.href = "suppliers.html";
        } else {
            console.error(data);
            alert("Failed to save supplier.");
        }
    } catch (error) {
        console.error(error);
        alert("Cannot connect to Laravel API.");
    }
});
