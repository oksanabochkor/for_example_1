// Catalog Page JavaScript

function initCatalogPage() {
    renderProducts();
    initSorting();
}

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const products = window.AmanitaHub.products;
    const currentLang = window.AmanitaHub.currentLanguage();
    
    grid.innerHTML = products.map(product => {
        const name = currentLang === 'ua' ? (product.nameUa || product.name) : product.name;
        const description = currentLang === 'ua' ? (product.descriptionUa || product.description) : product.description;
        
        return `
            <div class="product-card">
                <div class="product-image">
                    <a href="product.html?id=${product.id}">
                        <img src="${product.image}" alt="${name}">
                    </a>
                </div>
                <div class="product-info">
                    <h3>${name}</h3>
                    <p class="product-description">${description}</p>
                    
                    <div class="weight-selector">
                        <label data-i18n="selectWeight">Select Weight</label>
                        <select>
                            <option value="100">100g</option>
                            <option value="250">250g</option>
                            <option value="500">500g</option>
                            <option value="1000">1kg</option>
                        </select>
                    </div>
                    
                    <div class="pricing-info">
                        <div class="price-row">
                            <span class="price-label"><span data-i18n="retail">Retail</span> (100g-1kg):</span>
                            <span class="price-retail">$${product.retailPrice}/100g</span>
                        </div>
                        <div class="price-row">
                            <span class="price-label"><span data-i18n="wholesale">Wholesale</span> (1kg+):</span>
                            <span class="price-wholesale">$${product.wholesalePrice}/100g</span>
                        </div>
                    </div>
                    
                    <a href="product.html?id=${product.id}" class="btn btn-green btn-block">View Details</a>
                </div>
            </div>
        `;
    }).join('');
}

function initSorting() {
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', (e) => {
        sortProducts(e.target.value);
    });
}

function sortProducts(sortBy) {
    const grid = document.getElementById('productsGrid');
    let products = [...window.AmanitaHub.products];
    
    switch (sortBy) {
        case 'priceAsc':
            products.sort((a, b) => a.retailPrice - b.retailPrice);
            break;
        case 'priceDesc':
            products.sort((a, b) => b.retailPrice - a.retailPrice);
            break;
        case 'nameAsc':
        default:
            products.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    // Re-render with sorted products
    window.AmanitaHub.products = products;
    renderProducts();
}
