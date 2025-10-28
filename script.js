(function () {
  const example = document.getElementById("example");
  const cw1 = document.getElementById("cw1");
  const cw2 = document.getElementById("cw2");
  const cw3 = document.getElementById("cw3");
  const answer = document.getElementById("answer");

  example.addEventListener("click", function () {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((array) => {
        console.log(array);
        answer.innerHTML = JSON.stringify(array);
      });
  });

  cw1.addEventListener("click", function () {
    answer.textContent = "Loading...";
    setTimeout(
      () =>
        fetch("https://jsonplaceholder.typicode.com/posts")
          .then((response) => response.json())
          .then((array) => {
            const list = array
              .map(
                (post) =>
                  `<li><strong>${post.title}</strong><p>${post.body}</p></li>`,
              )
              .join("");
            answer.innerHTML = `<ul>${list}</ul>`;
          }),
      1000,
    );
  });

  cw2.addEventListener("click", function () {
    answer.textContent = "Loading...";
    setTimeout(
      () =>
        fetch("https://jsonplaceholder.typicode.com/posts/1")
          .then((response) => response.json())
          .then((post) => {
            answer.innerHTML = `<h3>${post.title}</h3><p>${post.body}</p>`;
          }),
      1000,
    );
  });

  cw3.addEventListener("click", function () {
    answer.textContent = "Processing...";
    setTimeout(
      () =>
        fetch("https://jsonplaceholder.typicode.com/posts", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: "Metoda post",
            body: "Metoda post pozwala przekazywać dane",
            userId: 1,
          }),
        })
          .then((response) => response.json())
          .then((data) => {
            answer.innerHTML = `<p>Dodano nowy post o ID = ${data.id}</p><h3>${data.title}</h3><p>${data.body}</p>`;
          }),
      1000,
    );
  });
})();
