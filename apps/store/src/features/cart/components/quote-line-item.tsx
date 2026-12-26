import useProduct from '@/features/products/hooks/use-product'
import { QuoteLine } from '@repo/shared'

export default function QuoteLineItem({ productId, subtotal, quantity }: QuoteLine) {
    const { data, isLoading } = useProduct(productId)
    return (
        <tr className='text-xs text-base-content/70'>
            {data ? <td className='line-clamp-1 whitespace-nowrap'>{data?.data.name}</td> : <td className='whitespace-nowrap'>please waite ...</td>}
            {data ? <td>${data?.data.price.toLocaleString()}</td> : <td className='whitespace-nowrap'>please waite ...</td>}
            <td>{quantity}</td>
            <td>${subtotal.toLocaleString()}</td>
        </tr>
    )
}
