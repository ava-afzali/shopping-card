// footer
export const footer = document.createElement("footer");
footer.classList = "footer";

export const copyrigtText = document.createElement("span");
copyrigtText.classList = "copyrightText";
copyrigtText.innerHTML = "@ 2025 Shopify ";
footer.appendChild(copyrigtText);

// social media
export const socialMedias = document.createElement("div");
socialMedias.classList = "socialMedias";
footer.appendChild(socialMedias);

export const twitter = document.createElement("i");
twitter.classList = "fa-brands fa-twitter ";
socialMedias.appendChild(twitter);

export const facebook = document.createElement("i");
facebook.classList = "fa-brands fa-facebook";
socialMedias.appendChild(facebook);

export const youtube = document.createElement("i");
youtube.classList = "fa-brands fa-youtube";
socialMedias.appendChild(youtube);

export const telegram = document.createElement("i");
telegram.classList = "fa-brands fa-telegram";
socialMedias.appendChild(telegram);
