import { useEffect, useMemo, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'todo-notes-items'

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

const starterItems = [
  {
    id: createId(),
    title: 'Create my first React app',
    note: 'Use Vite, React state, and a local browser save.',
    done: true,
  },
  {
    id: createId(),
    title: 'Publish it on GitHub Pages',
    note: 'Push the project to GitHub, then deploy the built site.',
    done: false,
  },
]

function loadItems() {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved ? JSON.parse(saved) : starterItems
}

function App() {
  const [items, setItems] = useState(loadItems)
  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const visibleItems = useMemo(() => {
    if (filter === 'open') return items.filter((item) => !item.done)
    if (filter === 'done') return items.filter((item) => item.done)
    return items
  }, [filter, items])

  const openCount = items.filter((item) => !item.done).length
  const doneCount = items.length - openCount

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const trimmedNote = note.trim()
    if (!trimmedTitle && !trimmedNote) return

    setItems((currentItems) => [
      {
        id: createId(),
        title: trimmedTitle || 'Untitled note',
        note: trimmedNote,
        done: false,
      },
      ...currentItems,
    ])
    setTitle('')
    setNote('')
    setFilter('all')
  }

  function toggleDone(id) {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    )
  }

  function deleteItem(id) {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id))
  }

  return (
    <main className="app-shell">
      <section className="intro">
        <p className="eyebrow">Todo Notes</p>
        <h1>Keep small plans moving.</h1>
        <p className="intro-copy">
          Add quick tasks, capture notes, and check things off as you learn
          React, Git, and GitHub Pages.
        </p>
      </section>

      <section className="workspace" aria-label="Todo notes app">
        <form className="composer" onSubmit={handleSubmit}>
          <label htmlFor="title">Task title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Example: Update the homepage"
          />

          <label htmlFor="note">Note</label>
          <textarea
            id="note"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Add details, links, reminders, or next steps."
            rows="4"
          />

          <button type="submit">Add note</button>
        </form>

        <div className="list-panel">
          <div className="toolbar">
            <div>
              <h2>My list</h2>
              <p>
                {openCount} open, {doneCount} done
              </p>
            </div>

            <div className="filters" aria-label="Filter notes">
              {['all', 'open', 'done'].map((option) => (
                <button
                  className={filter === option ? 'active' : ''}
                  key={option}
                  onClick={() => setFilter(option)}
                  type="button"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <ul className="items">
            {visibleItems.map((item) => (
              <li className={item.done ? 'item done' : 'item'} key={item.id}>
                <label>
                  <input
                    checked={item.done}
                    onChange={() => toggleDone(item.id)}
                    type="checkbox"
                  />
                  <span>
                    <strong>{item.title}</strong>
                    {item.note && <small>{item.note}</small>}
                  </span>
                </label>
                <button
                  aria-label={`Delete ${item.title}`}
                  onClick={() => deleteItem(item.id)}
                  type="button"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>

          {visibleItems.length === 0 && (
            <p className="empty">Nothing here yet. Try another filter.</p>
          )}
        </div>
      </section>
    </main>
  )
}

export default App
