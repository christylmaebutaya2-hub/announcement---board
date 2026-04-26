function postAnnouncement() {
    // kuhaon ang text sa input
    var message = document.getElementById("messageInput").value;

    // ibutang sa outputBox
    document.getElementById("outputBox").innerText = message;
}