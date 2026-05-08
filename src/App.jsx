import { useState } from "react";

function App() {
  const [dataIn, setDataIn] = useState({
    author: "",
    title: "",
    body: "",
    public: false,
  });

  const dataInputHandler = (event) => {
    const thisValue =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;
    const thisName = event.target.name;

    const updatedValue = thisName;


    const thisDataIn = {
      ...dataIn,
      [updatedValue]: (thisValue),
    };
    setDataIn(thisDataIn);

  };

  const submitHandler = (event) => {
    event.preventDefault();
    fetch('https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts', {
      headers: {'Content-Type': 'application/json'},
      method: 'POST',
      body: JSON.stringify(dataIn)})
    .then(response => {
      return response.json();})
    .then(json => {
      console.log(json);})
  };

  return (
    <form onSubmit={submitHandler}>
      <div>
        <label>Author Name</label>
        <input
          type="text"
          value={dataIn.author}
          onChange={dataInputHandler}
          name="author" />
      </div>

      <div>
        <label>Title</label>
        <input
          type="text"
          value={dataIn.title}
          onChange={dataInputHandler}
          name="title" />
      </div>

      <div>
        <label>Post's Body</label>
        <textarea
          rows={10}
          value={dataIn.body}
          onChange={dataInputHandler}
          name="body">
        </textarea>
      </div>

      <div>
        <label htmlFor="public">Public</label>
        <input
          type="checkbox"
          checked={dataIn.public}
          onChange={dataInputHandler}
          name="public"
          id="public" />
      </div>

      <button type="submit">Upload</button>

    </form>

  );
}
export default App;