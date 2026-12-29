export default function ErrorToast({ message }: { message: string }) {
  return (
    <div className='bg-rose-800 text-white alert text-xs cursor-default rounded-2xl w-fit'>{message}</div>
  )
}
