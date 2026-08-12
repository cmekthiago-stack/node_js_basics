

function runUrlDemo(): void {
  // ?? how to create url object from url string

  const apiUrl = new URL("https://api.acedevhub.com/users?page=2&limit=10&sort=latest");
  //console.log(apiUrl.href, apiUrl.protocol, apiUrl.hostname, apiUrl.pathname, apiUrl.search);

  // ? 
  const page = apiUrl.searchParams.get("page");
  const limit = apiUrl.searchParams.get("limit");
  const sort = apiUrl.searchParams.get("sort");
  console.log("Page:", page);
  console.log("Limit:", limit);
  console.log("Sort:", sort);

  apiUrl.searchParams.set("page", "3");
  apiUrl.searchParams.set("limit", "20");
  apiUrl.searchParams.set("sort", "oldest");
  console.log("Updated URL:", apiUrl.href);

}

runUrlDemo();