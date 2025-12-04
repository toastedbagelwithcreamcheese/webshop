const productsData = [
    { id: 1, name: "Canon EF 100-400mm f/4.5-5.6 L IS USM", price: 214990, category: "lens" },
    { id: 2, name: "Sigma 2x APO EX Telekonverter (Canon)", price: 49990, category: "accessory" },
    { id: 3, name: "Sigma 70-200mm f/2.8 EX APO DG HSM (Canon)", price: 149990, category: "lens" },
    { id: 4, name: "Canon EOS 6D (137.000 expo)", price: 99990, category: "camera" },
    { id: 5, name: "Canon EF 70-200mm f/4 L USM", price: 149990, category: "lens" },
    { id: 6, name: "Canon EF 50mm f/1.8", price: 29990, category: "lens" },
    { id: 7, name: "Canon EF-S 10-18mm f/4.5-5.6 IS STM", price: 64990, category: "lens" },
    { id: 8, name: "Nikon D7200 (79.000 expo)", price: 99990, category: "camera" },
    { id: 9, name: "Sigma 150-600mm Contemporary (Nikon F)", price: 229990, category: "lens" },
    { id: 10, name: "Canon EF-EOS R Adapter", price: 39990, category: "accessory" },
    { id: 11, name: "Sigma 85mm f/1.4 EX APO DG HSM", price: 149990, category: "lens" },
    { id: 12, name: "Canon EF 24-105mm f/4 L IS USM", price: 149990, category: "lens" },
    { id: 13, name: "Sigma 100-300mm f/4 EX APO DG HSM", price: 134990, category: "lens" },
    { id: 14, name: "Canon EOS 90D (23.000 expo)", price: 264990, category: "camera" },
    { id: 15, name: "Canon EOS 6D (50.000 expo)", price: 119990, category: "camera" },
    { id: 16, name: "Canon EF 50mm f/1.4 USM", price: 44990, category: "lens" },
    { id: 17, name: "Canon EOS 700D (45.000 expo)", price: 79990, category: "camera" },
    { id: 18, name: "Canon EF-S 18-55mm f/3.5-5.6 IS", price: 19990, category: "lens" },
    { id: 19, name: "Canon EF 70-300mm f/4-5.6 IS USM", price: 79990, category: "lens" },
    { id: 20, name: "Canon EF 24-105mm f/4 L IS USM", price: 149990, category: "lens" },
    { id: 21, name: "Canon EF 70-200mm f/4 L USM", price: 149990, category: "lens" },
    { id: 22, name: "Sigma 24-70mm f/2.8 EX DG Macro (Canon)", price: 159990, category: "lens" },
    { id: 23, name: "Canon EOS R (70.000 expo)", price: 289990, category: "camera" },
    { id: 24, name: "DJI Air 2S Fly More Combo", price: 249990, category: "drone" }
];

document.addEventListener("DOMContentLoaded", function() {
    const calcBtn = document.getElementById("calcBtn");
    
    function populateSelect(selectId, category) {
        const selectElement = document.getElementById(selectId);
        if (!selectElement) return;

        const filteredProducts = productsData
            .filter(item => item.category === category)
            .sort((a, b) => a.price - b.price);

        filteredProducts.forEach(product => {
            const option = document.createElement("option");
            option.value = product.price;
            option.textContent = `${product.name} (${product.price.toLocaleString('hu-HU')} Ft)`;
            selectElement.appendChild(option);
        });
    }

    function populateLensCheckboxes(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = "";

        const lenses = productsData
            .filter(item => item.category === "lens")
            .sort((a, b) => a.price - b.price);

        lenses.forEach(lens => {
            const wrapper = document.createElement("div");
            wrapper.style.marginBottom = "8px"; 
            wrapper.style.display = "flex";
            wrapper.style.alignItems = "center";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.id = `lens-${lens.id}`;
            checkbox.value = lens.price;
            checkbox.className = "lens-checkbox";
            checkbox.style.marginRight = "10px";

            const label = document.createElement("label");
            label.htmlFor = `lens-${lens.id}`;
            label.textContent = `${lens.name} (${lens.price.toLocaleString('hu-HU')} Ft)`;
            label.style.cursor = "pointer";
            label.style.fontSize = "0.95rem";

            wrapper.appendChild(checkbox);
            wrapper.appendChild(label);
            container.appendChild(wrapper);
        });
    }

    populateSelect("cameraSelect", "camera");
    populateLensCheckboxes("lensContainer");
    populateSelect("accessorySelect", "accessory");
    populateSelect("droneSelect", "drone");

    if (calcBtn) {
        calcBtn.addEventListener("click", function() {
            const cameraPrice = parseInt(document.getElementById("cameraSelect").value) || 0;
            const accessoryPrice = parseInt(document.getElementById("accessorySelect").value) || 0;
            const dronePrice = parseInt(document.getElementById("droneSelect").value) || 0;
            
            let lensesTotal = 0;
            const checkedLenses = document.querySelectorAll('.lens-checkbox:checked');
            checkedLenses.forEach(box => {
                lensesTotal += parseInt(box.value);
            });

            let extrasTotal = 0;
            if (document.getElementById("bag").checked) extrasTotal += parseInt(document.getElementById("bag").value);
            if (document.getElementById("sdcard").checked) extrasTotal += parseInt(document.getElementById("sdcard").value);

            const total = cameraPrice + lensesTotal + accessoryPrice + dronePrice + extrasTotal;
            const resultArea = document.getElementById("resultArea");
            resultArea.classList.remove("hidden");
            
            document.getElementById("totalPrice").textContent = total.toLocaleString('hu-HU') + " Ft";

            const maxBudget = 2000000;
            let percentage = (total / maxBudget) * 100;
            if (percentage > 100) percentage = 100;

            const progressBar = document.getElementById("progressBar");
            progressBar.style.width = percentage + "%";

            const comment = document.getElementById("budgetComment");
            
            if (total === 0) {
                 comment.textContent = "Kérlek válassz legalább egy terméket!";
                 progressBar.style.backgroundColor = "#95a5a6";
            } else if (total < 150000) {
                comment.textContent = "Ez egy gazdaságos, de remek kezdő szett!";
                progressBar.style.backgroundColor = "#2ecc71";
            } else if (total < 800000) {
                comment.textContent = "Ez már egy komolyabb felszerelés lelkes amatőröknek.";
                progressBar.style.backgroundColor = "#f1c40f";
            } else {
                comment.textContent = "Ez egy profi munkaeszköz-szintű összeállítás!";
                progressBar.style.backgroundColor = "#e74c3c";
            }
        });
    }
});