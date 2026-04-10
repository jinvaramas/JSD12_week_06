function getAllAnimalsByLetter(letter) {
  let allResults = [];

  function fetchNextPage() {
    const url = `https://api.api-ninjas.com/v1/animals?name=${letter}`;

    return fetch(url, {
      headers: { "X-Api-Key": "xoSbfkMX4GZhfOKwx1RJ7NuQJm1ipfPqgq0PA3L4" },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.length > 0) {
    const limitedData = data.slice(0,20);
    allResults.push(...limitedData);

          if (data.length === 20) {
            return fetchNextPage();
          }

          console.log(
            `Found ${allResults.length} animals containing the letter ${letter}`,
          );
          console.log(allResults);
          return allResults;
        }

        allResults.push(...data);
      });
  }

  return fetchNextPage();
}

getAllAnimalsByLetter("a")
  .then((animals) => {
    console.log("Finished fetching all pages.");
    console.log(animals.map((animal) => animal.name));
  })
  .catch((error) => {
    console.error("Something went wrong!", error);
  });