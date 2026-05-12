import { useState } from 'react'
import Cards from './components/Cards'
import img1 from './assets/image.svg'
import img2 from './assets/image4.svg'
import img3 from './assets/image 3.svg'
import img4 from './assets/img5.svg'
import img5 from './assets/img55.svg'
import img6 from './assets/img6.svg'
import img7 from './assets/img7.svg'
import './App.css'
import './components/form.css'

function App() {
  const [show, setShow] = useState(false)

  const [books, setBooks] = useState([
    {
      image: img1,
      name: 'Tafsiri Hilol',
      by: 'Shayx Muhammad Sodiq Muhammad Yusuf ',
      about: 'Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan'
    },
    {
      image: img2,
      name: 'Ijtimoiy odoblar',
      by: 'Shayx Muhammad Sodiq Muhammad Yusuf ',
      about: 'Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan'
    },
    {
      image: img3,
      name: 'Ulamolar nazdida vaqtning qadri',
      by: 'Abdulfattox Abu Gudda',
      about: 'Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan'
    },
    {
      image: img4,
      name: 'Oltin Silsila',
      by: 'Shayx Muhammad Sodiq Muhammad Yusuf ',
      about: 'Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan'
    },
    {
      image: img5,
      name: 'Ikki Eshik orasi ',
      by: 'Abdulla Qodiriy',
      about: 'Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan'
    },
    {
      image: img6,
      name: 'O’tkan kunlar',
      by: 'Abdulla Qodiriy',
      about: 'Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan'
    },
    {
      image: img7,
      name: 'O’tkan kunlar',
      by: 'Abdulla Qodiriy',
      about: 'Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan'
    },
    {
      image: img4,
      name: 'O’tkan kunlar',
      by: 'Abdulla Qodiriy',
      about: 'Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan'
    }
  ])

  const handleAddBook = (e) => {
    e.preventDefault()
    const newBook = {
      name: e.target.name.value,
      by: e.target.author.value,
      image: e.target.url.value,
      about: e.target.desc.value
    }
    setBooks([newBook, ...books])
    setShow(false)
  }

  return (
    <div style={{ backgroundColor: '#CFD3E3', minHeight: '100vh', width: '100%', padding: '20px' }}>

      <div style={{ display: 'flex', flexDirection: 'column', paddingLeft: '90px' }}>
        <h1 style={{ fontSize: '48px' }}>MY Books</h1>
        <button onClick={() => setShow(true)}>Add Book</button>
      </div>

      {show && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10
        }}>
          <form onSubmit={handleAddBook} style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h1 onClick={() => setShow(false)} style={{textAlign: 'right' }}>X</h1>
            <input name="name" type="text" placeholder='name' required />
            <input name="author" type="text" placeholder='author' required />
            <input name="url" type="text" placeholder='img url' required />
            <input name="desc" type="text" placeholder='description' required />
            <button type="submit">Save</button>
          </form>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', paddingTop: '50px', justifyContent: 'center', gap: '20px' }}>
        {books.map((book, index) => (
          <Cards
            key={index}
            img={book.image}
            name={book.name}
            by={book.by}
            about={book.about}
          />
        ))}
      </div>
    </div>
  )
}

export default App