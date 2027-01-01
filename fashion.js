document.addEventListener("DOMContentLoaded", ()=> {
    const dateInput = document .getElementById("preferredDate") || document.getElementById("deliveryDate");
    if (dateInput) { 
        const minDate = new Date ();
    minDate.setDate(minDate.getDate() + 8);
    dateInput.min =  minDate.toLocaleDateString("en-CA");
}

    document .querySelectorAll ('select[id^="topColour"]'). forEach (function(colourSelect){
        const label= document. createElement("label");
        label. textContent = "Choose Size:";

        const sizeSelect = document.createElement("select");
        [ "XS" , "S", "M", "L","XL", "Custom Measurements"].forEach (function(size){
            const option = document. createElement("option");
            option.value = size;
            option.textContent = size;
            sizeSelect.appendChild(option);
        });

     colourSelect.after(label) ;
     label.after(sizeSelect); 

     const customInput = document.createElement("input");
customInput.type = "text";
customInput.placeholder = "Enter your custom measurements";
customInput.style.display = "none";
sizeSelect. after(customInput);

const customNote =  document.createElement("p");
customNote.textContent = "Free Size or Fitted? Free size: give length. Fitted:give bust,waist and top length. Example Fitted Bust 34, Waist 28, Length 18 inches";
customNote.style.display = "none";
customInput.after(customNote);

sizeSelect.addEventListener("change", function(){
    const show = sizeSelect.value === "Custom Measurements"? "block": "none";
    customInput.style.display = "none";
    customNote.style.disply = show;
});
});
});



let cart = [];
// Add product to cart
function addToCart(product) {

    const existingItem = cart.find(item =>
        item.product === product.product &&
        item.colour === product.colour &&
        item.size === product.size &&
        item.waist === product.waist &&
        item.laceColour === product.laceColour
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        product.quantity = 1;
        cart.push(product);
    }

    displayCart();
}


// Display cart
function displayCart() {

    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        cartTotal.textContent = 0;
        document.getElementById("depositAmount").textContent = "ksh 0";
        document.getElementById("balanceAmount").textContent = "ksh 0";
        return; 
    }

    let total = 0;
    

    cart.forEach((item, index) => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        const cartItem = document.createElement("div");

        cartItem.innerHTML = `
            <h3>${item.product}</h3>

            <p>Price: KSh ${item.price}</p>

            ${item.colour ? `<p>Colour: ${item.colour}</p>` : ""}

            ${item.laceColour ? `<p>Lace Colour: ${item.laceColour}</p>` : ""}

            ${item.size ? `<p>Size: ${item.size}</p>` : ""}

            ${item.measurements ? `<p><strong>Custom Measurements Required</strong></p>` : ""}

            ${item.waist ? `<p>Waist: ${item.waist} inches</p>` : ""}

            <p>Quantity: ${item.quantity}</p>

            <button onclick="increaseQuantity(${index})">+</button>

            <button onclick="decreaseQuantity(${index})">-</button>

            <button onclick="removeItem(${index})">Remove</button>

            <p><strong>Item Total: KSh ${itemTotal}</strong></p>

            <hr>
        `;

        cartItems.appendChild(cartItem);

    });

    const deliveryFee =parseInt(document.getElementById("deliveryOption")?.value) || 0;
    total += deliveryFee;
    cartTotal.textContent = total;

    const deposit = Math.ceil(total / 2);
    const balance = total-deposit;
    document.getElementById("depositAmount").textContent = "ksh" + deposit;
    document.getElementById("balanceAmount").textContent = "ksh" + balance;
}

function updateDeliveryFee(){displayCart()

}


// Increase quantity
function increaseQuantity(index) {

    cart[index].quantity += 1;

    displayCart();
}


// Decrease quantity
function decreaseQuantity(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity -= 1;

    } else {

        cart.splice(index, 1);

    }

    displayCart();
}


// Remove item
function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}


// Add dresses, abayas and tops
function addFashionProduct(productDiv) {

    const productName =
        productDiv.querySelector("h3").textContent;

    const priceText =
       [...productDiv.querySelectorAll("p")]
       .find(p => p. textContent.includes("Price"))?.textContent || "";

    const price = Number(
            priceText.replace(/[^0-9.]/g, "")
);

    const selects =
        productDiv.querySelectorAll("select");

    let colour = "";
    let size = "";

    selects.forEach(function(select) {

        const label =
            select.previousElementSibling?.textContent.toLowerCase() || "";

        if (label.includes("colour")) {
            colour = select.value;
        }

        if (label.includes("size")) {
            size = select.value;
        }

    });

    const measurements =
        size === "Custom Measurements"
            ? "Custom Measurements required"
            : null;

    addToCart({

        product: productName,

        price: price,

        colour: colour,

        size: size,

        measurements: measurements

    });
}


// Add laced jeans
function addJeans() {

    const jeansColour =
        document.getElementById("jeansColour").value;

    const laceColour =
        document.getElementById("laceColour").value;

    const waist =
        document.getElementById("waist").value;

    if (waist === "") {

        alert("Please enter your waist measurement.");

        return;
    }

    addToCart({

        product: "Laced Jeans",

        price: 1500,

        colour: jeansColour,

        laceColour: laceColour,

        waist: waist

    });
}


// Checkout
function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty. Please add a product first.");

        return;
    }

    const customItems =
        cart.filter(item =>
            item.size === "Custom Measurements"
        );

    const measurementSection =
        document.getElementById("checkoutMeasurements");

    measurementSection.innerHTML = "";

    if (customItems.length > 0) {

        customItems.forEach(function(item, index) {

            measurementSection.innerHTML += `

                <div class="measurement-item">

                    <h3>${item.product}</h3>

                    <p><strong>Colour: ${item.colour}</strong></p>

                    <label>Bust (inches):</label>

                    <input
                        type="number"
                        id="bust-${index}"
                        placeholder="e.g. 38"
                    >

                    <br><br>

                    <label>Waist (inches):</label>

                    <input
                        type="number"
                        id="customWaist-${index}"
                        placeholder="e.g. 32"
                    >

                    <br><br>

                    <label>Hip (inches):</label>

                    <input
                        type="number"
                        id="hip-${index}"
                        placeholder="e.g. 42"
                    >

                    <br><br>

                    <label>${item.product.toLowerCase().includes('top')? 'Top Length (inches):' : 'Dress/Abaya Length (inches):'}</label>

                    <input
                        type="number"
                        id="length-${index}"
                        placeholder="${item.product.toLowerCase().includes('top')? 'e.g.24' : 'e.g. 58'}"
                    >

                </div>

            `;

        });

        measurementSection.style.display = "block";

    } else {

        measurementSection.style.display = "none";

    }

    document.getElementById("checkoutSection").scrollIntoView({

        behavior: "smooth"

    });
}


// Continue shopping
function continueShopping() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });
}


// Place order
function placeOrder() {
    const missingColour = cart.some(function(item) {
        return Object.values(item).includes("Other");
    });
    if (missingColour) {
        alert( "You selected other colour but did not type it. Please remove that item from the cart,  type your colour, and add it again");
        return;
    }

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;
    }

    const name =
        document.getElementById("customerName").value.trim();

    const phone =
        document.getElementById("customerPhone").value.trim();

    const email =
        document.getElementById("customerEmail").value.trim();

    const address =
        document.getElementById("deliveryAddress").value.trim();

    const date =
        document.getElementById("preferredDate").value;

    const notes =
        document.getElementById("orderNotes").value.trim();
        
        const mpesaCode= document.getElementById("mpesaCode").value.trim().toUpperCase();


    if (
        name === "" ||
        phone === "" ||
        date === ""
    ) {

        alert(
            "Please complete your name, phone number, delivery address and preferred date."
        );

        return;
    }
    const isPickup= document.getElementById("deliveryOption").value === "0";
    if (! isPickup && address === ""){alert("please enter your delivery address.");
        return;
    }
    const today = new Date();
    today.setDate(today.getDate() + 7);
    const todayStr = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
    if (date < todayStr){alert ("please choose a collection date atleast 1 week from today.");
      return; 
    }
    
const amountMatch = mpesaCode.match(/KSH\s*([\d,]+(?:\.\d+)?)/i);
    const codeMatch = mpesaCode.match(/\b[A-Z0-9]{10}\b/);
    const depositRequired = parseFloat(document.getElementById("depositAmount").textContent.replace(/[^0-9.]/g, "")) || 0;

    if (!amountMatch || !codeMatch) {
        alert("Please paste the full M-Pesa payment message.");
        return;
    }

    const paidAmount = parseFloat(amountMatch[1].replace(/,/g, ""));

    if (!mpesaCode.includes("0791474489") && !mpesaCode.includes("BULE")) {
        alert("Payment must be sent to Bule Sole, 0791474489. Please check your M-Pesa message.");
        return;
    }

    if (paidAmount < depositRequired) {
        alert("Amount paid KSh " + paidAmount + " is less than deposit KSh " + depositRequired + ". Please pay the full deposit.");
        return;
    }

    const customItems =
        cart.filter(item =>
            item.size === "Custom Measurements"
        );

        for (let i = 0; i < customItems.length; i++) {

        if (!document.getElementById(`bust-${i}`)) {
            alert("Please click Checkout first and enter your custom measurements.");
            checkout();
            return;
        }

        const bust =
            document.getElementById(`bust-${i}`).value;

        const waist =
            document.getElementById(`customWaist-${i}`).value;

        const hip =
            document.getElementById(`hip-${i}`).value;

        const length =
            document.getElementById(`length-${i}`).value;

        if (
            bust === "" ||
            waist === "" ||
            hip === "" ||
            length === ""
        ) {

            alert(
                `Please complete all measurements for ${customItems[i].product} in ${customItems[i].colour}.`
            );

            return;
        }

        customItems[i].customMeasurements = {

            bust: bust,

            waist: waist,

            hip: hip,

            length: length

        };

    }

    let orderSummary = `

        <h2>Order Summary</h2>

        <h3>Customer Information</h3>

        <p><strong>Name:</strong> ${name}</p>

        <p><strong>Phone:</strong> ${phone}</p>

        ${email
            ? `<p><strong>Email:</strong> ${email}</p>`
            : ""}

        <p><strong>Delivery Address:</strong> ${address}</p>

        <p><strong>Preferred Date:</strong> ${date}</p>

        ${notes
            ? `<p><strong>Notes:</strong> ${notes}</p>`
            : ""}

        <hr>

        <h3>Products Ordered</h3>

    `;

    const deliveryFee = parseInt(document.getElementById("deliveryOption")?.value) || 0;
    const deliveryText = document.getElementById("deliveryOption")?.selectedOptions[0].text || "pickup";
    let total = deliveryFee;

    cart.forEach(function(item) {

        const itemTotal =
            item.price * item.quantity;

        total += itemTotal;

        orderSummary += `

            <div class="summary-item">

                <h3>${item.product}</h3>

                <p>
                    <strong>Price:</strong>
                    KSh ${item.price}
                </p>

                ${item.colour
                    ? `<p><strong>Colour:</strong> ${item.colour}</p>`
                    : ""}

                ${item.laceColour
                    ? `<p><strong>Lace Colour:</strong> ${item.laceColour}</p>`
                    : ""}

                ${item.size
                    ? `<p><strong>Size:</strong> ${item.size}</p>`
                    : ""}

                ${item.waist
                    ? `<p><strong>Waist:</strong> ${item.waist} inches</p>`
                    : ""}

                ${item.customMeasurements ? `

                    <p>
                        <strong>Custom Measurements:</strong>
                    </p>

                    <p>
                        Bust:
                        ${item.customMeasurements.bust}
                        inches
                    </p>

                    <p>
                        Waist:
                        ${item.customMeasurements.waist}
                        inches
                    </p>

                    <p>
                        Hip:
                        ${item.customMeasurements.hip}
                        inches
                    </p>

                    <p>
                        Length:
                        ${item.customMeasurements.length}
                        inches
                    </p>

                ` : ""}

                <p>
                    <strong>Quantity:</strong>
                    ${item.quantity}
                </p>

                <p>
                    <strong>Item Total:</strong>
                    KSh ${itemTotal}
                </p>

                <hr>

            </div>

        `;

    });

    orderSummary += `

        <h2>Total: KSh ${total}</h2>

        <p>
            <strong>
                Your order details have been prepared successfully.
            </strong>
        </p>

        `;



// Send order to WhatsApp
    let whatsappMessage = `Hello Bee, I would like to place an order.\n\n`;
    whatsappMessage += `Name: ${name}\n`;
    whatsappMessage += `Phone: ${phone}\n`;
    if (email) whatsappMessage += `Email: ${email}\n`;
    whatsappMessage += `Delivery Address: ${address}\n`;
    whatsappMessage += `Preferred Date: ${date}\n`;
    if (notes) whatsappMessage += `Notes: ${notes}\n`;
    whatsappMessage += `\nProducts Ordered:\n`;

    cart.forEach(function(item) {
        whatsappMessage += `\n- ${item.product}\n`;
        whatsappMessage += `  Price: KSh ${item.price}\n`;
        if (item.colour) whatsappMessage += `  Colour: ${item.colour}\n`;
        if (item.laceColour) whatsappMessage += `  Lace Colour: ${item.laceColour}\n`;
        if (item.size) whatsappMessage += `  Size: ${item.size}\n`;
        if (item.waist) whatsappMessage += `  Waist: ${item.waist} inches\n`;
        if (item.customMeasurements) {
            whatsappMessage += `  Bust: ${item.customMeasurements.bust} inches\n`;
            whatsappMessage += `  Waist: ${item.customMeasurements.waist} inches\n`;
            whatsappMessage += `  Hip: ${item.customMeasurements.hip} inches\n`;
            whatsappMessage += `  Length: ${item.customMeasurements.length} inches\n`;
        }
        whatsappMessage += `  Quantity: ${item.quantity}\n`;
        whatsappMessage += `  Item Total: KSh ${item.price * item.quantity}\n`;
    });
     
    whatsappMessage += `\nDelivery: ${deliveryText}`;
    whatsappMessage += `\nTotal: KSh ${total}`;
    whatsappMessage += `\nDeposit Paid:Ksh ${paidAmount}`;
    whatsappMessage += `\nM-pesa Code: ${codeMatch[0]}`;
    whatsappMessage += `\nBalance Remaining: Ksh ${total - paidAmount}`;
    

    const whatsappNumber = "254791474489";
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    cart = [];
    displayCart();
    window.open(whatsappLink, "_blank");

    // Clear checkout form
    document.querySelectorAll(
        ".checkout-form input, .checkout-form textarea, .checkout-form select"
    ).forEach(function(field) {
        if (field.tagName === "SELECT"){
            field.selectedIndex = 0;
        }else {
            field.value = "";
        }
    });


 

    const checkoutForm =
        document.querySelector(".checkout-form");

    
    window.scrollTo({

        top: checkoutForm.offsetTop,

        behavior: "smooth"

    });
}


// Connect all clothing Order Now buttons
document.addEventListener("DOMContentLoaded", function() {

    const productButtons =
        document.querySelectorAll(
            ".product:not(#jeansOrder) button"
        );

    productButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const productDiv =
                button.closest(".product");

            addFashionProduct(productDiv);

        });

    });


    // Connect jeans Order Now button
    const jeansSection =
        document.getElementById("jeansOrder");

    if (jeansSection) {

        const jeansButton =
            jeansSection.querySelector("button");

        if (jeansButton) {

            jeansButton.addEventListener("click", function() {

                addJeans();

            });

        }

    }

});


// Clickable product images with Previous and Next buttons

const imageModal = document.getElementById("imageModal");
const largeImage = document.getElementById("largeImage");
const closeImageModal = document.getElementById("closeImageModal");
const previousImage = document.getElementById("previousImage");
const nextImage = document.getElementById("nextImage");

let currentImages = [];
let currentImageIndex = 0;

function openImage(image) {

    const parent =
        image.closest(".gallery") ||
        image.closest(".product");

    if (parent) {

        currentImages =
            parent.querySelectorAll("img");

    } else {

        currentImages = [image];

    }

    currentImageIndex =
        Array.from(currentImages).indexOf(image);

    showImage();

    imageModal.style.display = "flex";
}

function showImage() {

    const image =
        currentImages[currentImageIndex];

    largeImage.src = image.src;

    largeImage.alt = image.alt;

    if (currentImages.length > 1) {

        previousImage.style.display = "block";
        nextImage.style.display = "block";

    } else {

        previousImage.style.display = "none";
        nextImage.style.display = "none";

    }
}

document.querySelectorAll(".product img, .gallery img")
    .forEach(function(image) {

        image.addEventListener("click", function() {

            openImage(image);

        });

    });

previousImage.addEventListener("click", function(event) {

    event.stopPropagation();

    currentImageIndex--;

    if (currentImageIndex < 0) {

        currentImageIndex =
            currentImages.length - 1;

    }

    showImage();

});

nextImage.addEventListener("click", function(event) {

    event.stopPropagation();

    currentImageIndex++;

    if (currentImageIndex >= currentImages.length) {

        currentImageIndex = 0;

    }

    showImage();

});

closeImageModal.addEventListener("click", function() {

    imageModal.style.display = "none";

});

imageModal.addEventListener("click", function(event) {

    if (event.target === imageModal) {

        imageModal.style.display = "none";

    }

});

// Custom colour option for all products
document.addEventListener("DOMContentLoaded", function(){
    document.querySelectorAll('select[id^="colour"]').forEach(function(select) {
        const other = document .createElement ("option");
        other .textContent = "Other (type your colour)";
        other.value = "Other"
        select.appendChild(other);

        const input = document.createElement("input");
        input.type = "text";
        input.placeholder = "Type your colour e.g Teal";
        input.style.display = "none";
        input.style.marginTop = "8px";
        select.after(input);

        select.addEventListener("change", function (){
            const isOther = select.selectedIndex === select.options.length - 1;
            input.style.display = isOther ? "block" : "none";
            if (!isOther){
                input.value = "";
                other.value = "other";
            }
        });

        input.addEventListener("input", function (){
            other.value = input.value.trim() || "other";
        });
    });
});