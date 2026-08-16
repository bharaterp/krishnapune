
let brandData = null;
let callToOrderLink = 'https://wa.me/919923573598?text=Hi%20Krishna%20Enterprises%2C%0AWe%20want%20to%20connect%20for%20one%20of%20our%20purchase%20requirements.';

async function getPartsData(brandName) {
  const response = await fetch(`./data/${brandName}.json`);
  const data = await response.json();
  return data;
}

function setBannerImg(bannerImg) {
  const bannerImgElement = document.querySelector('.brand-img');
  if (bannerImgElement) {
    bannerImgElement.src = bannerImg;
  }
}

function prepareProductHTML(product) {
  let productPart = product?.partNumber ? `<div class="brand_product_part_number">
              <span>Part Number : </span>
              <span>${product?.partNumber || 'N/A'}</span>
            </div>` : `<div class="brand_product_part_number">
              <span></span>
              <span></span>
            </div>`;
  return `<div class="brand_product">
            <div class="brand_product_image">
              <img src="${product?.images?.[0] || ''}" alt="${product?.name || 'Product Image'}">
            </div>
            <div class="brand_product_name">
              <p>${product?.name || 'Product Name'}</p>
            </div>
            ${productPart}
            <div class="brand_product_description">
              <p>${product?.shortDescription || 'No description available'}</p>
            </div>
            <div class="call_to_order">
              <a
                href="${callToOrderLink}" target="_blank">Call
                to Order</a>
            </div>
          </div>`
}

function loadProducts(categoryName) {
  if (brandData && brandData.categories) {
    const category = brandData.categories.find(c => c.name === categoryName);
    if (category) {
      // Load products for the selected category
      const productsContainer = document.querySelector('.brand_products');
      if(category.products && category.products.length > 0 && productsContainer){ 
        
        const productsHTML = category.products.map(product => prepareProductHTML(product)).join('');
        productsContainer.innerHTML = productsHTML;   
      } 
    }
  }
}

function createCategoryElement(category, index) {
  const isActive = index === 0 ? 'category_active' : '';
  return `<div class="kosmos_product_category">
            <span href="#" class="kosmos_product_name ${isActive}" onclick="loadProducts('${category.name}')">${category.name}</span>
          </div>`;
}

function prepareCategories(categories) {
  const sidebar = document.querySelector('.product_sidebar');
  if (sidebar && categories.length > 0) {
    let categoriesHTML = categories.reduce((accumulator, current, idx) => {
      const categoryHTML = createCategoryElement(current, idx);
      if (categoryHTML) {
        accumulator += categoryHTML;
      }
      return accumulator;
    }, '')
    sidebar.innerHTML = categoriesHTML;
  }
}

async function loadParts(brandName) {
  const data = await getPartsData(brandName);
  brandData = data; // Store the fetched data in the global variable
  if (data && data.bannerImg) {
      setBannerImg(data.bannerImg);
  }

  if (data && data.categories) {
    prepareCategories(data.categories);
    loadProducts(data.categories[0].name); // Load products for the first category by default
  }

  console.log(data);
}
