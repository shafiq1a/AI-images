//#region create Ai Images API
// const api =
//   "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";
// const inp = document.getElementById("search-input");
// const images = document.querySelector(".create");

// const getimages = async () => {
//   const methods = {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${api}`,
//     },
//     body: JSON.stringify({
//       prompt: inp.value,
//       n: 4,
//       size: "256x256",
//     }),
//   };
//   const res = await fetch(
//     "https://api.openai.com/v1/images/generations",
//     methods
//   );
//   const data = await res.json();
//   console.log(data);
//   const listImages = data.data;
//   images.innerHTML = ''
//   listImages.map(photo => {
//       const container = document.createElement("div")
//       images.append(container)
//       const img = document.createElement("img")
//       container.append(img)
//       img.src = photo.url
//   })
// };

//#endregion

// عند النقر على زر "Sign up / Log in"، نعرض النافذة المنبثقة
document.getElementById("loginBtn").addEventListener("click", function () {
document.getElementById("loginPopup").style.display = "flex";
});

// عند النقر على زر الإغلاق، نخفي النافذة المنبثقة
document.getElementById("closePopup").addEventListener("click", function () {
document.getElementById("loginPopup").style.display = "none";
});
