import Leftcontent from './Leftcontent'
import Navbar from './Navbar'
import Rightcontent from './Rightcontent'
const App = () => {
  return (
    <>
    <div className=' h-full flex items-between flex-col px-4 py-6'>
      <Navbar />
      <div className='py-5 px-10 items-center flex gap-5 w-full bg-blue-400 my-4'>
      <Leftcontent/>
      <Rightcontent/>
      </div>
    </div>
    </>
  )
}

export default App
