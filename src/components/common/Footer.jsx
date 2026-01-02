import { Heart } from 'lucide-react'

const Footer = () => {
    return (
        <div className='bg-[#666666] text-white p-10 flex justify-between gap-5 md:gap-0 flex-col md:flex-row'>
            <div className='flex gap-2 items-center self-center md:self-start'>
                © 2022 Sinp. Made with <Heart className='text-orange-600' size={18} /> by Codecarnival.
            </div>
            <img src="/logo/payment.webp" alt="" />
        </div >
    )
}

export default Footer