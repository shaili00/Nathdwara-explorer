
const gallery = document.getElementById("product-gallery");

if (gallery && typeof products !== "undefined") {
  gallery.innerHTML = products.map(product => `
    <article class="product-card">
      <img
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
      >

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.dimensions} ${product.dimensionUnit}</p>
        <strong>₹${Number(product.priceINR).toLocaleString("en-IN")}</strong>
      </div>
    </article>
  `).join("");
} else if (gallery) {
  gallery.textContent = "Product catalogue could not be loaded.";
                   }

