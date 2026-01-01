import React,{ useState }  from 'react'
import Card from './Components/Card.jsx'

const App = () => {
  const [userName, setuserName] = useState('');
  const [email, setemail] = useState('')
  const [URL, setURL] = useState('')
  const [Caption, setCaption] = useState('')
  const [AllUser, setAllUser] = useState([])
  function submitHandler(e){
    e.preventDefault();
    let NewArr = [...AllUser]
    NewArr.push({userName,email,URL,Caption})
    setAllUser(NewArr)
    console.log(AllUser)
    setuserName('');
    setemail('');
    setURL('');
    setCaption('');
  }
  function deleteHandler(idx){
    let newArr = [...AllUser];
    newArr.splice(idx,1);
    setAllUser(newArr);
    console.log('hello');
  }
  return (
    <div>
      <form className='grid grid-cols-2  gap-[30px] bg-gray-500 p-[20px] m-[16px] mt-[170px] ' onSubmit={(e)=>{
        submitHandler(e);
      }
      
      }>
        <input className='text-white p-2 rounded-3xl border-amber-50  bg-black'value={userName} onChange={(e)=>{
          setuserName(e.target.value)
        }} type="text" placeholder='Enter your Name'  />
        <input className='text-white p-2 rounded-3xl border-amber-50  bg-black'value={email} onChange={(e)=>{
          setemail(e.target.value)
        }} type="text" placeholder='Enter your email' />
        
        <input className='text-white p-2 rounded-3xl border-amber-50  bg-black'value={URL} onChange={(e)=>{
          setURL(e.target.value)
        }} type="text" placeholder='Enter your URL' />
        <input className='text-white p-2 rounded-3xl border-amber-50 bg-black' value={Caption} onChange={(e)=>{
          setCaption(e.target.value)
        }} type="text" placeholder='Enter Your Caption' />
        <div className=' flex  mt-4 ml-175'>
          <button className='bg-green-700
  hover:bg-gradient-to-r
  hover:from-green-500
  hover:to-amber-200
  rounded-3xl
  px-6
  py-2
  text-white
  transition-all
  duration-300'>Submit</button>
        </div>
        
      </form>
      <div className='px-2 py-10 flex flex-wrap gap-[20px]'>
       {AllUser.map(function(elem,idx){
        return <div>
          <Card  deleteHandler={deleteHandler} indx ={idx} user={elem.userName} email={elem.email} url={elem.URL} caption={elem.Caption}/>
        </div>
       })
      }
      </div>
    </div>
  )
}

export default App
