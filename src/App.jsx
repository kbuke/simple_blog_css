import { useState } from 'react'

import "./styles.css"

function App() {


  return (
    <body>
      <header>
        <h1 className='header-text'>Web Dev Simplified Blog</h1>
      </header>
      <main>
        <section>
          <article>
            <h2 className='article-title'>Semantic Versioning Explained</h2>
            <div className='article-date'>March 1st, 2020</div>
            <div className='article-author'>Kyle Cook</div>
            <p>An explanation of what semantic versioning is and why it is important.</p>
            <a href="#">Read More</a>
          </article>
          <article>
            <h2 className='article-title'>The Forgotten React Renderer - React Portal</h2>
            <div className='article-date'>February 23rd, 2020</div>
            <div>Kyle Cook</div>
            <p>React portal lets components be rendered outside their parent component which is incredibly useful in specific scenarios explained in depth in this article.</p>
            <a href="#">Read More</a>
          </article>
        </section>
      </main>
      <footer className='page-footer'>
        All articles are original and written specifically for Web Dev Simplified.
      </footer>
    </body>
  )
}

export default App
