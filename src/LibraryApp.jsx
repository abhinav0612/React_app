import React, { useMemo, useState } from "react";
import "./LibraryApp.css";

export default function LibraryApp() {
  const [books, setBooks] = useState([
    { id: 1, title: "Clean Code", author: "Robert C. Martin", year: 2008 },
    { id: 2, title: "Atomic Habits", author: "James Clear", year: 2018 },
    { id: 3, title: "The Pragmatic Programmer", author: "Andy Hunt", year: 1999 },
  ]);

  const [query, setQuery] = useState("");
  const [form, setForm] = useState({ title: "", author: "", year: "" });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return books;
    return books.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        String(b.year).includes(q)
    );
  }, [books, query]);

  function addBook(e) {
    e.preventDefault();

    const title = form.title.trim();
    const author = form.author.trim();
    const yearNum = Number(form.year);

    if (!title || !author || !form.year) return;
    if (!Number.isFinite(yearNum) || yearNum <= 0) return;

    const newBook = {
      id: Date.now(),
      title,
      author,
      year: yearNum,
    };

    setBooks((prev) => [newBook, ...prev]);
    setForm({ title: "", author: "", year: "" });
  }

  function removeBook(id) {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  }

  return (
    <section className="lib">
      <header className="lib__header">
        <h2 className="lib__title">📚 Library Management</h2>

        <input
          className="lib__search"
          placeholder="Search by title / author / year..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </header>

      <form className="lib__form" onSubmit={addBook}>
        <input
          placeholder="Book Title"
          value={form.title}
          onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
        />
        <input
          placeholder="Author"
          value={form.author}
          onChange={(e) => setForm((p) => ({ ...p, author: e.target.value }))}
        />
        <input
          placeholder="Year"
          value={form.year}
          onChange={(e) => setForm((p) => ({ ...p, year: e.target.value }))}
        />

        <button type="submit">Add Book</button>
      </form>

      <div className="lib__grid">
        {filtered.length === 0 ? (
          <p className="lib__empty">No books found.</p>
        ) : (
          filtered.map((b) => (
            <article key={b.id} className="book">
              <div className="book__info">
                <h3 className="book__title">{b.title}</h3>
                <p className="book__meta">
                  <span>✍️ {b.author}</span>
                  <span>📅 {b.year}</span>
                </p>
              </div>

              <button className="book__remove" onClick={() => removeBook(b.id)}>
                Remove
              </button>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
