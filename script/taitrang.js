// JavaScript Document
let cart = 0;

// Tính nang tang gi? hàng
function addCart() {
    cart++;
    document.getElementById("cartCount").innerHTML = cart;
    alert("Tuy?t v?i! S?n ph?m trái cây tuoi dã du?c thêm thành công vào gi? hàng!");
}

// Tính nang xác th?c dang nh?p co b?n
function login() {
    let user = document.getElementById("login-user").value;
    let pass = document.getElementById("login-pass").value;

    if (user == "" || pass == "") {
        alert("B?n vui lòng di?n d?y d? thông tin tài kho?n nhé!");
    } else {
        alert("Ðang nh?p thành công! Chào m?ng h?i viên '" + user + "' d?n v?i Juice & Fresh.");
    }
}

// Tính nang x? lý form dang ký
function register(event) {
    event.preventDefault(); // Ngan trình duy?t load l?i trang khi b?m g?i form
    let user = document.getElementById("reg-user").value;
    let city = document.getElementById("reg-city").value;
    
    alert("Chúc m?ng tài kho?n '" + user + "' t?i khu v?c '" + city + "' dã du?c c?p quy?n th? H?i Viên uu dãi!");
    document.getElementById("registerForm").reset();
}

// Cu?n mu?t d?n ph?n xem s?n ph?m
function goShop() {
    document.getElementById("products-section").scrollIntoView({ behavior: "smooth" });
}

// Cu?n mu?t d?n khu v?c tài kho?n
function gotoAccount() {
    document.getElementById("account-section").scrollIntoView({ behavior: "smooth" });
}

// B?t t?t khung chat tu v?n
function toggleChat() {
    let chatBox = document.getElementById("chatBox");
    if (chatBox.style.display === "none" || chatBox.style.display === "") {
        chatBox.style.display = "flex";
        let chatMessages = document.getElementById("chatMessages");
        chatMessages.scrollTop = chatMessages.scrollHeight;
    } else {
        chatBox.style.display = "none";
    }
}

// L?ng nghe nút Enter khi gõ chat
function handleKeyPress(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}

// G?i tin nh?n chat
function sendMessage() {
    let inputField = document.getElementById("chatInput");
    let messageText = inputField.value.trim();

    if (messageText === "") return;

    let chatMessages = document.getElementById("chatMessages");

    // T?o tin nh?n user
    let userMessage = document.createElement("div");
    userMessage.className = "message user";
    userMessage.innerText = messageText;
    chatMessages.appendChild(userMessage);

    inputField.value = "";
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Bot tr? l?i t? d?ng sau 1 giây
    setTimeout(function() {
        let botMessage = document.createElement("div");
        botMessage.className = "message bot";
        botMessage.innerText = "C?m on b?n dã nh?n tin! PFresh dã nh?n du?c thông tin tu v?n và s? liên h? ph?n h?i b?n ngay l?p t?c ?! ??????";
        chatMessages.appendChild(botMessage);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000);
}