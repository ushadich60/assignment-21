import './App.css'



import Mycomp1 from "./components____/Mycomp1"



function App() {




  return (
    <>
    <article><h1><center> Team Directory</center></h1>
    <section> 
      <Mycomp1 n1name='Maya Lin' n2role='Frontend Enginner' n3bio=''  />
    </section>
    <br /><br /><br />
    <section>
    <Mycomp1 n1name='Tariq Hassan' n2role='Product Designer' n3bio=''  />

    </section>
    </article>
    </>
  )
}

export default App
