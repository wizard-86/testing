async function testAPI() {
    const status = document.getElementById("status");

    status.textContent = "Menghubungi API...";

    try {
        const response = await fetch(
            "https://informatikamalam.pythonanywhere.com/"
        );

        const data = await response.json();

        status.textContent = data.message;

    } catch (error) {
        status.textContent = "Gagal menghubungi API.";
        console.error(error);
    }
}