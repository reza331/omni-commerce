import OrderCardLoadingSkeleton from "./order-card-loading-skeleton"

const cardsArray = new Array(60).fill('')
export default function OrderLoadingSkeleton() {
  return (
    <div className="p-5 container mx-auto overflow-hidden h-[calc(100vh-64px)]">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5">
        {cardsArray.map((_, index) =>
          <OrderCardLoadingSkeleton key={index} />
        )}
      </div>
    </div>
  )
}
