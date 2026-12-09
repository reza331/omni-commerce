import { Product } from "@repo/shared"

const ProductCard = (props: Product) => {

    const { images, price, oldPrice, name } = props

    return (
        <div className="relative size-full bg-base-100 text-text-A rounded-[20px] shadow-sm shadow-black/10 overflow-hidden cursor-pointer transition-transform hover:scale-[1.02]">
            {/* info + image */}
            <div className="p-1">
                <div className="w-full h-25 lg:h-45 p-2 bg-base-200 rounded-2xl">
                    <img className="size-full object-contain" src={`http://127.0.0.1:5050${images[0]}`} alt="" />
                </div>
                <div className="w-full p-2">
                    {/* title */}
                    <h2 className="text-xs lg:text-[1rem] font-semibold line-clamp-2 h-8 lg:h-12">{name}</h2>
                    {/* price */}
                    {
                        // offerPercent &&
                        <div className="flex items-center gap-3 mt-2 text-xs lg:text-[1rem]">
                            <span>${price.toLocaleString()}</span><span className="line-through opacity-50">${oldPrice.toLocaleString()}</span>
                        </div>
                    }
                    {/* rate */}
                    <div className="rating rating-xs my-2">
                        <div className="mask mask-star bg-orange-400" aria-label="1 star"></div>
                        <div className="mask mask-star bg-orange-400" aria-label="2 star"></div>
                        <div className="mask mask-star bg-orange-400" aria-label="3 star" ></div>
                        <div className="mask mask-star bg-orange-400" aria-label="4 star" aria-current="true" ></div>
                        <div className="mask mask-star bg-orange-400" aria-label="5 star"></div>
                    </div>
                </div>
            </div>
            {/* cart button */}
            <button className="w-full text-xs lg:text-[1rem] cursor-pointer flex justify-center bg-sky-800 text-white py-2.5">
                Add To Cart
            </button>
        </div>
    )
}

export default ProductCard