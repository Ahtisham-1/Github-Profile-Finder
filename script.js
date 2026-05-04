const myInput = document.getElementById("myInput");
const searchButton = document.getElementById("searchButton");
const displayUserData = document.getElementById("displayUserData");
const mySearches = document.getElementById("mySearches");
const clearLocal = document.getElementById("clearLocal");

let dataArray = [];
let storeData;

fetchStoredUser();

async function fetchUserData(username) {
  const useUserName = !username ? myInput.value : username;

  try {
    if (!useUserName) {
      throw new Error(`${(displayUserData.textContent = "Enter a username")}`);
    } else {
      const username = useUserName;
      const apiUrl = `https://api.github.com/users/${username}`;
      const response = await fetch(apiUrl);
      const data = await response.json();

      if (data.message === "Not Found") {
        throw new Error(
          `${(displayUserData.textContent = "No user was found")}`,
        );
      } else {
        storeData = data.login;
        const exists = dataArray.some((data) => data === storeData);
        if (exists) {
          console.log("user already stored skipping storing...");
        } else {
          dataArray.push(storeData);
          let jsonArray = JSON.stringify(dataArray);
          localStorage.setItem("task", jsonArray);
        }

        displayUserData.textContent = `ID : ${data.id} | Username : ${data.login} | Repos : ${data.public_repos} | Created at : ${data.created_at}`;
      }
    }
  } catch (error) {
    console.error(error);
    return "Invalid Input";
  }
}

function fetchStoredUser() {
  mySearches.textContent = "";
  dataArray.forEach((item) => {
    let storedButton = document.createElement("button");
    storedButton.textContent = item;
    mySearches.appendChild(storedButton);
    storedButton.addEventListener("click", function () {
      fetchUserData(item);
    });
  });
}
// fetchStoredUser() function is called at top

function reloadData() {
  try {
    let storage = localStorage.getItem("task");
    if (!storage) {
      return;
    } else {
      let backToObject = JSON.parse(storage);
      dataArray.push(...backToObject);
      fetchStoredUser();
    }
  } catch (error) {
    console.error(error);
  }
}
reloadData();

function clearLocalStorage() {
  localStorage.clear(); // Clears local storage
}

searchButton.addEventListener("click", function () {
  fetchUserData();
});

clearLocal.addEventListener("click", function () {
  clearLocalStorage();
  dataArray.length = 0;
  fetchStoredUser();
});
