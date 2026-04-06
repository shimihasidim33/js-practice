async function getUser() {
  try {
    const response = await fetch("https://api.github.com/users/shimihasidim33");
    const data = await response.json();
    console.log(data.name);
    console.log(data.public_repos);
  } catch (error) {
    console.log("שגיאה!");
  }
}

getUser();
