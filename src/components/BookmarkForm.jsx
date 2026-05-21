import { useState } from "react";

const BookmarkForm = ({ addBookmark }) => {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !url || !category) {
      alert("Please fill all fields");
      return;
    }

    const newBookmark = {
      id: Date.now(),
      title,
      url,
      category,
      favorite: false,
    };

    addBookmark(newBookmark);

    setTitle("");
    setUrl("");
    setCategory("");
  };

  return (
    <form className="bookmark-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Website Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="url"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button type="submit">Add Bookmark</button>
    </form>
  );
};

export default BookmarkForm;