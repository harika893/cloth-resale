fetch("http://localhost:5000/products")
  .then(response => response.json())
  .then(data => {
      console.log(data);

      const container = document.getElementById("productList");

      data.forEach(item => {
          container.innerHTML += `
              <div>
                  <h3>${item.name}</h3>
                  <p>₹${item.price}</p>
                  <p>${item.description}</p>
              </div>
          `;
      });
  })
  .catch(error => console.log(error));
