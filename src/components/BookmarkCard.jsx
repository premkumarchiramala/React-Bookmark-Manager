const BookmarkCard = ({
  bookmark,
  deleteBookmark,
  toggleFavorite,
}) => {
  return (
    <div className="bookmark-card">
      <div className="card-top">
        <h3>{bookmark.title}</h3>

        <button
          className={`favorite-btn ${
            bookmark.favorite ? "active" : ""
          }`}
          onClick={() => toggleFavorite(bookmark.id)}
        >
          ★
        </button>
      </div>

      <p>{bookmark.category}</p>

      <a
        href={bookmark.url}
        target="_blank"
        rel="noreferrer"
      >
        Visit Website
      </a>

      <button
        className="delete-btn"
        onClick={() => deleteBookmark(bookmark.id)}
      >
        Delete
      </button>
    </div>
  );
};

export default BookmarkCard;