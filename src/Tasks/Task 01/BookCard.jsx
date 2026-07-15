const BookCard = ({ title, author, isAvailable, categories }) => {
  return (
    <div className="BookCard">
      <h3>{title}</h3>
      <p><strong>الكاتب:</strong> {author}</p>
      <div>
        {categories.map((category, index) => (
          <span key={index}>
            {category}
          </span>
        ))}
      </div>
      <div>
        حالة الكتاب: {' '}
        <span>
          {isAvailable ? 'متاح' : 'غير متاح'}
        </span>
      </div>
    </div>
  );
};

export default BookCard;