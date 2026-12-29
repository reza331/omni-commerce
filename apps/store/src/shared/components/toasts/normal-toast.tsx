export default function NormalToast({ message }: { message: string }) {
    return (
        <div className='bg-sky-800 text-white alert text-xs cursor-default rounded-2xl w-fit'>{message}</div>
    )
}
