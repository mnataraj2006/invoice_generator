function generateInvoice() {
            let productName = document.getElementById("productName").value;
            let quantity = parseInt(document.getElementById("quantity").value);
            let price = parseFloat(document.getElementById("price").value);

            if (!productName || isNaN(quantity) || isNaN(price)) {
                alert("Please fill all fields correctly!");
                return;
            }

            let total = quantity * price;

            let invoiceHTML = `
                <p><strong>Product:</strong> ${productName}</p>
                <p><strong>Quantity:</strong> ${quantity}</p>
                <p><strong>Price per unit:</strong> ₹${price}</p>
                <hr>
                <p><strong>Total:</strong> ₹${total}</p>
            `;

            document.getElementById("invoiceOutput").innerHTML = invoiceHTML;
        }