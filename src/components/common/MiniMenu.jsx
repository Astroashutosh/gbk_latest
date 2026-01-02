import { Search, X } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"

const MiniMenu = ({ showMiniMenu, setShowMiniMenu }) => {
    return (
        <AnimatePresence>
            {showMiniMenu &&
                <motion.div
                    className='fixed inset-0 z-10 bg-black/80 backdrop-blur-sm'
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                        duration: 0.4,
                        ease: "easeInOut",
                    }}>
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{
                            duration: 0.2,
                            ease: "easeInOut",
                        }}
                        className='absolute z-50 bg-white right-0 w-full max-w-xs shadow-2xl flex flex-col px-5 z-10 py-3 h-full '>
                        <div onClick={() => { setShowMiniMenu(false) }} className="absolute -left-6 cursor-pointer transition ease-in-out duration-300 hover:bg-gray-800 bg-black text-white top-0">
                            <X />
                        </div>
                        <div className='text-xl py-8 border-b border-gray-300 mb-5 flex items-center justify-between'>
                            <div className="bg-gray-200 px-3 py-1 text-lg justify-between rounded flex gap-1 items-center w-full">
                                <input type="text" className="px-3 focus:outline-none" placeholder="Search Our Store" />
                                <Search className="text-gray-400" size={20} />
                            </div>
                        </div>

                    </motion.div>
                </motion.div>}
        </AnimatePresence>
    )
}

export default MiniMenu