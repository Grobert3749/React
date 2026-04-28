import n1 from '../assets/n1.svg'
import n2 from '../assets/n2.svg'
import n3 from '../assets/n3.svg'
import n4 from '../assets/n4.svg'
import n5 from '../assets/n5.svg'
import n6 from '../assets/n6.svg'
import n7 from '../assets/n7.svg'


const Clients = () => {
  return (
    <div className='mt-40'>
      <p className='font-semibold text-4xl text-center'>Our clients</p>
       <p className='font-semibold text-[#717171] text-center'>We have been working with some Fortune 500+ clients</p>
       <div className="p-[150px] flex justify-between gap-4 [&>img]:w-[86px] [&>img]:h-[86px]">
        <img src={n1} alt="" />
        <img src={n2} alt="" />
        <img src={n3} alt="" />
        <img src={n4} alt="" />
        <img src={n5} alt="" />
        <img src={n6} alt="" />
        <img src={n7} alt="" />
       </div>
    </div>
  )
}

export default Clients
