const cloudname = "dozo0ttz0"
const preset = "nsz1rdhp"

const inputf = document.getElementById("fileinput")
const image = document.getElementById("imagen")
const uploadBtn = document.getElementById("uploadBtn")
const statusText = document.getElementById("status")

const subirimg = () => {
    const foto = inputf.files[0]
    if (!foto) {
        alert("Por favor selecciona una imagen primero")
        return
    }

    const formdata = new FormData()
    formdata.append('file', foto)
    formdata.append('upload_preset', preset)

    // Desactivar botón y mostrar estado
    uploadBtn.disabled = true
    uploadBtn.classList.add("loading")
    statusText.textContent = "Subiendo..."

    fetch(`https://api.cloudinary.com/v1_1/${cloudname}/image/upload`, {
        method: 'POST',
        body: formdata
    })
    .then(response => {
        if (!response.ok)
            throw new Error("Falla al subir la imagen")
        return response.json()
    })
    .then(data => {
        alert("Imagen subida con éxito")
        image.src = data.secure_url
        statusText.textContent = "Subida completa ✅"
    })
    .catch(error => {
        alert("Error: " + error.message)
        statusText.textContent = "Error al subir ❌"
    })
    .finally(() => {
        uploadBtn.disabled = false
        uploadBtn.classList.remove("loading")
    })
}