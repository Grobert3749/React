import odam from '../assets/odam.svg'
import Clients from '../components/Clients'
const Main = () => {
    return (
        <div>
            <div className="p-[100px] flex items-center justify-between">
                
                <div>
                    <h1 className="text-[50px]">
                        Lessons and insights <br />
                        <span className="text-[#4CAF4F]">
                            from 8 years
                        </span>
                    </h1>

                    <p>
                        Where to grow your business as a photographer:
                        site or social media?
                    </p>

                    <button className="w-[124px] border-none rounded-xs text-white bg-[#4CAF4F] h-[39px]">
                        Register Now
                    </button>
                </div>

                <div>
                    <img className='min-w-[350px]' src={odam} alt="" />
                </div>

            </div>
        </div>
    )
}

export default Main