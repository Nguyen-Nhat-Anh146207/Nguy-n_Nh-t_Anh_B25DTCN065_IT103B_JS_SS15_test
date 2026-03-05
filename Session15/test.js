const email = document.getElementById("Email");
const password = document.getElementById("password");
function productsList() {
    let html="";
    html += `<p>Email</p>
        <input type="email">

        <p>Mật khẩu</p>
        <input type="password"><br>

        <button type="submit">Đăng nhập</button>`

       console.log(`email: ${email} , mật khẩu: ${password}`);
       
}
productsList();




