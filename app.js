// 1. Defining our different API URLs
const TECH_URL =
  "https://api.unsplash.com/search/photos?page=1&query=Technology&client_id=O5KLqyOAKHPTyRQPBT-dpMIKNlwbF3Y3cUddzX3aH2s";
const NATURE_URL =
  "https://api.unsplash.com/search/photos?page=1&query=Eating&client_id=O5KLqyOAKHPTyRQPBT-dpMIKNlwbF3Y3cUddzX3aH2s";

const TRAVEL_URL =
  "https://api.unsplash.com/search/photos?page=1&query=Travel&client_id=O5KLqyOAKHPTyRQPBT-dpMIKNlwbF3Y3cUddzX3aH2s";

const TIME_URL =
  "https://api.unsplash.com/search/photos?page=1&query=Time&client_id=O5KLqyOAKHPTyRQPBT-dpMIKNlwbF3Y3cUddzX3aH2s";

const MIND_URL =
  "https://api.unsplash.com/search/photos?page=1&query=Mindfullness&client_id=O5KLqyOAKHPTyRQPBT-dpMIKNlwbF3Y3cUddzX3aH2s";

const HOME_URL =
  "https://api.unsplash.com/search/photos?page=1&query=Homedecor&client_id=O5KLqyOAKHPTyRQPBT-dpMIKNlwbF3Y3cUddzX3aH2s";

const GREEN_URL =
  "https://api.unsplash.com/search/photos?page=1&query=Greenenergy&client_id=O5KLqyOAKHPTyRQPBT-dpMIKNlwbF3Y3cUddzX3aH2s";

const POSITIVITY_URL =
  "https://api.unsplash.com/search/photos?page=1&query=Positivite&client_id=O5KLqyOAKHPTyRQPBT-dpMIKNlwbF3Y3cUddzX3aH2s";
// 2. Creating a single reusable function
function populateImages(apiUrl, className) {
  const images = document.querySelectorAll(className);

  fetch(apiUrl)
    .then((res) => res.json())
    .then((data) => {
      const photos = data.results;

      images.forEach((imgTag, index) => {
        if (photos[index]) {
          imgTag.src = photos[index].urls.regular;
          imgTag.alt = photos[index].alt_description || "Unsplash Image";
        }
      });
    })
    .catch((err) => console.error(`Error fetching for ${className}:`, err));
}

// 3. Calling the function for each distinct class
populateImages(TECH_URL, "#card_image1");
populateImages(NATURE_URL, "#card_image2");
populateImages(TRAVEL_URL, "#card_image3");
populateImages(TIME_URL, "#card_image4");
populateImages(MIND_URL, "#card_image5");
populateImages(HOME_URL, "#card_image6");
populateImages(GREEN_URL, "#card_image7");
populateImages(POSITIVITY_URL, "#card_image8");
