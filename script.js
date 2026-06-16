function bookTicket() {

    let tickets = document.getElementById("tickets").value;

    let price = 250;
    let total = tickets * price;

    document.getElementById("result").innerHTML =
        `Booking Successful! <br>
         Tickets: ${tickets} <br>
         Total Amount: ₹${total}`;
}
