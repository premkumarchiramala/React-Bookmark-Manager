import { useEffect, useState } from "react";
import Header from "./components/Header";
import BookmarkForm from "./components/BookmarkForm";
import BookmarkCard from "./components/BookmarkCard";
import SearchBar from "./components/SearchBar";
import initialBookmarks from "./data";

const App = () => {
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem("bookmarks");

    return saved ? JSON.parse(saved) : initialBookmarks;
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "bookmarks",
      JSON.stringify(bookmarks)
    );
  }, [bookmarks]);

  const addBookmark = (bookmark) => {
    setBookmarks([bookmark, ...bookmarks]);
  };

  const deleteBookmark = (id) => {
    setBookmarks(bookmarks.filter((item) => item.id !== id));
  };

  const toggleFavorite = (id) => {
    setBookmarks(
      bookmarks.map((item) =>
        item.id === id
          ? { ...item, favorite: !item.favorite }
          : item
      )
    );
  };

  const filteredBookmarks = bookmarks.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <Header />

      <BookmarkForm addBookmark={addBookmark} />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="bookmark-grid">
        {filteredBookmarks.length > 0 ? (
          filteredBookmarks.map((bookmark) => (
            <BookmarkCard
              key={bookmark.id}
              bookmark={bookmark}
              deleteBookmark={deleteBookmark}
              toggleFavorite={toggleFavorite}
            />
          ))
        ) : (
          <h2>No bookmarks found</h2>
        )}
      </div>
    </div>
  );
};

export default App;