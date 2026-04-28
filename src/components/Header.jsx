import Logo from '../assets/Logo.svg'
const Header = () => {
    return (


        <header className="max-w-[2300px]">
            <div className="flex items-center justify-between p-[100px] pt-[5px]">
                <div>
                    <img className="w-[100px] h-[100px]" src={Logo} alt="" />
                </div>
                <div>
                    <ul className="flex gap-[50px]">
                        <li>Home</li>
                        <li>Features</li>
                        <li>Community</li>
                        <li>Blog</li>
                        <li>Pricing</li>
                        <button className="w-[124px] border-none rounded-xs text-white bg-[#4CAF4F] h-[39px]">Register Now </button>
                    </ul>
                </div>
            </div>
        </header>
    )
}

export default Header

