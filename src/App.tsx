import './App.css'



import Mycomp1 from "./components____/Mycomp1"



function App() {




  return (
    <>
    <article style={{display:"block"}}><h1><center> Team Directory</center></h1>
    <section> 
      <Mycomp1 n1name='Maya Lin' n2role='Frontend Enginner' n3bio='Passionate about accessible Ui components , css architecture and teaching react fundamentals'  />
    </section>
    <br /><br /><br />
    <section>
    <Mycomp1 n1name='Tariq Hassan' n2role='Product Designer' n3bio='Html css js react node js node ts node jsx node tsx sql  student'  />

    </section>
    </article>
    </>
  )
}

export default App
