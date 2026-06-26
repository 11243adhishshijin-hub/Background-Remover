console.log("JS loaded");

async function removeBackground() {
  const input = document.getElementById("imageInput");
  const file = input.files[0];

  if (!file) {
    alert("Please select an image first");
    return;
  }

  const loader = document.getElementById("loadingOverlay");

  // SHOW loader (correct)
  loader.classList.remove("hidden");

  const formData = new FormData();
  formData.append("image_file", file);
  formData.append("size", "auto");

  try {
    const response = await fetch("https://api.remove.bg/v1.0/removebg", {
      method: "POST",
      headers: {
        "X-Api-Key": "j6Sj1cjpRUWzJ1dSFBaSBLqL"
      },
      body: formData
    });

    if (!response.ok) {
      throw new Error("Failed to remove background");
    }

    const blob = await response.blob();
    const imageUrl = URL.createObjectURL(blob);

    document.getElementById("outputImage").src = imageUrl;

    const downloadBtn = document.getElementById("downloadBtn");
    downloadBtn.href = imageUrl;

  } catch (error) {
    alert("Error: " + error.message);
  }

  // HIDE loader (correct)
  loader.classList.add("hidden");
}