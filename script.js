// Handle form submission
document.getElementById("orderForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
    // Collect form data
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const order = document.getElementById("order").value;
  
    // Display a success message
    alert(`Thank you, ${name}! Your order has been placed. We'll contact you at ${email}.`);
  
    // Clear the form
    e.target.reset();
  });
  
 
  
  