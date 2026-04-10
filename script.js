document.getElementById("formData").addEventListener("submit", function(e){
    e.preventDefault();

    let nama = document.getElementById("nama");
    let email = document.getElementById("email");
    let password = document.getElementById("password");
    let umur = document.getElementById("umur");

    let valid = true;

    function error(input, msg){
        input.nextElementSibling.innerText = msg;
        valid = false;
    }

    function clear(input){
        input.nextElementSibling.innerText = "";
    }

    if(nama.value === "") error(nama, "Nama wajib!");
    else clear(nama);

    if(!email.value.includes("@")) error(email, "Email salah!");
    else clear(email);

    if(password.value.length < 6) error(password, "Min 6 karakter!");
    else clear(password);

    if(umur.value <= 0) error(umur, "Umur tidak valid!");
    else clear(umur);

    if(valid){
        alert("Registrasi berhasil!");
    }
});


// DATA
let data = ["Cek Darah", "Vitamin", "Tes Mata"];
let list = document.getElementById("list");

function tampil(){
    list.innerHTML = "";
    data.forEach((d,i)=>{
        list.innerHTML += `<li>${d} <button onclick="hapus(${i})">Hapus</button></li>`;
    });
}

function tambah(){
    let val = document.getElementById("input").value;
    if(val !== ""){
        data.push(val);
        tampil();
    }
}

function hapus(i){
    data.splice(i,1);
    tampil();
}

tampil();